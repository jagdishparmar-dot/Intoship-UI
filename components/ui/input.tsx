import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-neutral-900 px-3 py-1.5 text-sm text-slate-900 dark:text-neutral-100 transition-colors outline-none placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus-visible:border-brand-600 focus-visible:ring-2 focus-visible:ring-brand-600 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-slate-50 dark:disabled:bg-neutral-800/60 disabled:text-slate-400 dark:disabled:text-neutral-500 aria-invalid:border-red-300 dark:aria-invalid:border-red-500/50 aria-invalid:ring-2 aria-invalid:ring-red-600/20",
        className
      )}
      {...props}
    />
  )
}

export { Input }
