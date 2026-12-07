import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all outline-none select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-red-300 dark:aria-invalid:border-red-500/50 aria-invalid:ring-2 aria-invalid:ring-red-600/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "studio-btn-primary text-white",
        outline: "studio-btn-secondary text-slate-800 dark:text-neutral-100 font-medium",
        secondary:
          "bg-slate-900 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-slate-800 dark:hover:bg-neutral-200 font-medium shadow-xs",
        ghost:
          "text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white font-medium aria-expanded:bg-slate-100 dark:aria-expanded:bg-white/10",
        destructive:
          "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-500/25 font-medium focus-visible:ring-red-600",
        link: "text-brand-600 dark:text-brand-400 underline-offset-4 hover:text-brand-700 dark:hover:text-brand-300 hover:underline font-medium",
      },
      size: {
        default: "h-9 gap-2 px-4 py-2 text-sm",
        xs: "h-7 gap-1 px-2.5 text-xs",
        sm: "h-8 gap-1.5 px-3 text-xs",
        lg: "h-10 gap-2 px-5 text-sm",
        icon: "size-9",
        "icon-xs": "size-7",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
