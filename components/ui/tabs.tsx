"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-xl p-1 text-slate-600 dark:text-neutral-400 group-data-horizontal/tabs:h-auto group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none data-[variant=line]:p-0",
  {
    variants: {
      variant: {
        default: "studio-track",
        line: "gap-5 border-b border-slate-200 dark:border-white/10 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-600 dark:text-neutral-400 transition-all duration-150 cursor-pointer hover:text-slate-900 dark:hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 disabled:pointer-events-none disabled:opacity-40",
        "group-data-[variant=default]/tabs-list:aria-selected:studio-thumb group-data-[variant=default]/tabs-list:data-[active]:studio-thumb group-data-[variant=default]/tabs-list:aria-selected:text-slate-900 dark:group-data-[variant=default]/tabs-list:aria-selected:text-neutral-100 group-data-[variant=default]/tabs-list:data-[active]:text-slate-900 dark:group-data-[variant=default]/tabs-list:data-[active]:text-neutral-100 group-data-[variant=default]/tabs-list:aria-selected:font-semibold",
        "group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:px-0 group-data-[variant=line]/tabs-list:py-2 group-data-[variant=line]/tabs-list:aria-selected:text-slate-900 dark:group-data-[variant=line]/tabs-list:aria-selected:text-neutral-100 group-data-[variant=line]/tabs-list:data-[active]:text-slate-900 dark:group-data-[variant=line]/tabs-list:data-[active]:text-neutral-100 group-data-[variant=line]/tabs-list:aria-selected:font-semibold",
        "after:absolute after:inset-x-0 after:bottom-[-1px] after:h-0.5 after:bg-brand-600 dark:after:bg-brand-500 after:opacity-0 after:transition-opacity group-data-[variant=line]/tabs-list:aria-selected:after:opacity-100 group-data-[variant=line]/tabs-list:data-[active]:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
