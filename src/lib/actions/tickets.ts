"use server";

import { db } from "@/db";
import { tickets, ticketHistory, ticketNotes } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const ticketSchema = z.object({
  title: z.string().min(5, "Judul minimal 5 karakter"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  category: z.string(),
  location: z.string(),
  priority: z.enum(["Rendah", "Sedang", "Tinggi", "Darurat"]),
  reporterId: z.number(),
});

export async function createTicket(data: z.infer<typeof ticketSchema>) {
  try {
    const validated = ticketSchema.parse(data);
    const spkNumber = `SPK-${new Date().getFullYear()}${(new Date().getMonth() + 1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;

    const [newTicket] = await db.insert(tickets).values({
      spkNumber,
      title: validated.title,
      description: validated.description,
      category: validated.category,
      location: validated.location,
      priority: validated.priority,
      reporterId: validated.reporterId,
      status: "Menunggu",
    }).returning();

    await db.insert(ticketHistory).values({
      ticketId: newTicket.id,
      action: "Menunggu",
      userId: validated.reporterId,
      note: "Tiket dibuat",
    });

    revalidatePath("/dashboard");
    revalidatePath("/tickets");
    return { success: true, ticket: newTicket };
  } catch (error) {
    console.error("Create ticket error:", error);
    return { success: false, error: "Gagal membuat tiket" };
  }
}

export async function updateTicketStatus(
  ticketId: number,
  status: string,
  userId: number,
  note?: string,
  technicianId?: number
) {
  try {
    const updateData: any = { status, updatedAt: new Date() };
    if (technicianId) updateData.technicianId = technicianId;

    await db.update(tickets)
      .set(updateData)
      .where(eq(tickets.id, ticketId));

    await db.insert(ticketHistory).values({
      ticketId,
      action: status,
      userId,
      note: note || `Status diubah menjadi ${status}`,
    });

    revalidatePath("/dashboard");
    revalidatePath("/tickets");
    revalidatePath(`/tickets/${ticketId}`);
    return { success: true };
  } catch (error) {
    console.error("Update ticket error:", error);
    return { success: false, error: "Gagal memperbarui tiket" };
  }
}

export async function getTickets(filters?: { status?: string; reporterId?: number; technicianId?: number }) {
  const allTickets = await db.select().from(tickets).orderBy(desc(tickets.createdAt));

  return allTickets.filter(t => {
    if (filters?.status && t.status !== filters.status) return false;
    if (filters?.reporterId && t.reporterId !== filters.reporterId) return false;
    if (filters?.technicianId && t.technicianId !== filters.technicianId) return false;
    return true;
  });
}

export async function getTicketById(id: string) {
  const [ticket] = await db.select().from(tickets).where(eq(tickets.id, parseInt(id)));
  if (!ticket) return null;

  const history = await db.select().from(ticketHistory)
    .where(eq(ticketHistory.ticketId, ticket.id))
    .orderBy(desc(ticketHistory.createdAt));

  const notes = await db.select().from(ticketNotes)
    .where(eq(ticketNotes.ticketId, ticket.id))
    .orderBy(desc(ticketNotes.createdAt));

  return { ...ticket, history, notes };
}
