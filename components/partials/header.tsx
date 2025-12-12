"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button-color"
import { ChevronDown, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { TopAnnouncementBar } from "@/components/partials/top-announcement-bar"

const navItems = [
  { name: "خانه", href: "/" },
  {
    name: "نقشه‌راه‌ها",
    href: "#",
    children: [
      { name: "توسعه‌دهنده فرانت‌اند", href: "#", icon: "🎨" },
      { name: "توسعه‌دهنده بک‌اند", href: "#", icon: "⚙️" },
      { name: "توسعه‌دهنده فول‌استک", href: "#", icon: "🚀" },
      { name: "مهندس DevOps", href: "#", icon: "🔧" },
      { name: "مهندس هوش مصنوعی و ML", href: "#", icon: "🤖" },
      { name: "توسعه‌دهنده موبایل", href: "#", icon: "📱" },
    ],
  },
  { name: "دوره‌ها", href: "#courses" },
  { name: "جامعه", href: "#" },
  { name: "قیمت‌گذاری", href: "#" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <TopAnnouncementBar />
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/images/6ff8ffec-78cb-4190-bb23-14802b86a0ff-fotor-20251205164146.png"
              alt="Dezera Academy"
              className="h-12 w-12 object-contain"
            />
            <span className="text-xl font-bold text-foreground">آکادمی Dezera</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                >
                  {item.name}
                  {item.children && <ChevronDown className="h-4 w-4" />}
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-2xl overflow-hidden"
                    >
                      <div className="p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                          >
                            <span className="text-lg">{child.icon}</span>
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              ورود
            </Button>
          <div className="relative inline-block">
            <Button
              variant="boost"
              glow
              className="rounded-full px-6"
            >
              شروع کنید
            </Button>
          </div>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4"
            >
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <div key={item.name}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between px-4 py-3 text-foreground hover:bg-muted rounded-lg"
                      onClick={() => !item.children && setMobileMenuOpen(false)}
                    >
                      {item.name}
                      {item.children && <ChevronDown className="h-4 w-4" />}
                    </Link>
                    {item.children && (
                      <div className="ml-4 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <span>{child.icon}</span>
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-2">
                <Button variant="outline" className="w-full bg-transparent">
                  ورود
                </Button>
                <Button className="w-full bg-foreground text-background">شروع کنید</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
