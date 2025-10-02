'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

interface AdminNavProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    href: string
    title: string
    disabled?: boolean
  }[]
}

export function AdminNav({ className, items, ...props }: AdminNavProps) {
  const pathname = usePathname()

  return (
    <nav
      className={cn(
        "flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1",
        className
      )}
      {...props}
    >
      <div className="w-full overflow-x-auto">
        <div className="flex items-center gap-x-4 border-b pb-1">
            {items.map((item) => (
                <Link
                key={item.href}
                href={item.disabled ? '#' : item.href}
                className={cn(
                    "whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                    item.disabled ? "pointer-events-none opacity-50" : ""
                )}
                >
                {item.title}
                </Link>
            ))}
        </div>
      </div>
    </nav>
  )
}
