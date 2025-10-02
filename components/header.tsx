"use client"

import Link from "next/link"
import { CartSheet } from "@/components/cart-sheet"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-primary">Spice Haven</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#products"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Products
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Contact
          </Link>
        </nav>

        <CartSheet />
      </div>
    </header>
  )
}
