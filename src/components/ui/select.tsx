"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Select = ({ children, ...props }: any) => {
  return <div {...props}>{children}</div>
}

const SelectTrigger = React.forwardRef<HTMLDivElement, any>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm", className)} {...props}>
    {children}
  </div>
))
SelectTrigger.displayName = "SelectTrigger"

const SelectValue = ({ placeholder, ...props }: any) => <span {...props}>{placeholder}</span>

const SelectContent = ({ children }: any) => <div className="hidden">{children}</div>

const SelectItem = ({ children, value, ...props }: any) => <div {...props}>{children}</div>

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem }

// Standard HTML Select wrapper for simplicity since Radix UI is hard to implement from scratch here
export function SelectSimple({ name, children, className, required, defaultValue }: any) {
  return (
    <select
      name={name}
      required={required}
      defaultValue={defaultValue}
      className={cn("flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950", className)}
    >
      {children}
    </select>
  )
}
