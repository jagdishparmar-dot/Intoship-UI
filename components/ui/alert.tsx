import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-xl border px-4 py-3 text-left text-xs has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.04] text-slate-900 dark:text-neutral-100",
        success:
          "border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/75 dark:bg-emerald-500/10 text-emerald-950 dark:text-emerald-200 *:data-[slot=alert-description]:text-emerald-900/85 dark:*:data-[slot=alert-description]:text-emerald-200/80 *:[svg]:text-emerald-700 dark:*:[svg]:text-emerald-400",
        warning:
          "border-amber-200 dark:border-amber-500/25 bg-amber-50/75 dark:bg-amber-500/10 text-amber-950 dark:text-amber-200 *:data-[slot=alert-description]:text-amber-900/85 dark:*:data-[slot=alert-description]:text-amber-200/80 *:[svg]:text-amber-700 dark:*:[svg]:text-amber-400",
        destructive:
          "border-red-200 dark:border-red-500/25 bg-red-50/75 dark:bg-red-500/10 text-red-950 dark:text-red-200 *:data-[slot=alert-description]:text-red-900/85 dark:*:data-[slot=alert-description]:text-red-200/80 *:[svg]:text-red-700 dark:*:[svg]:text-red-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2 right-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
