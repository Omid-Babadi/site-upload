import Link from "next/link"
import { Github, Twitter, Linkedin, Youtube, Heart } from "lucide-react"

const footerLinks = {
  Roadmaps: [
    { name: "فرانت‌اند", href: "#" },
    { name: "بک‌اند", href: "#" },
    { name: "دِوآپس", href: "#" },
    { name: "فول‌استک", href: "#" },
    { name: "هوش مصنوعی / یادگیری ماشین", href: "#" },
  ],
  Resources: [
    { name: "راهنماها", href: "#" },
    { name: "ویدیوها", href: "#" },
    { name: "پادکست", href: "#" },
    { name: "بلاگ", href: "#" },
    { name: "خبرنامه", href: "#" },
  ],
  Company: [
    { name: "درباره ما", href: "#" },
    { name: "فرصت‌های شغلی", href: "#" },
    { name: "رسانه", href: "#" },
    { name: "تماس با ما", href: "#" },
    { name: "همکاری‌ها", href: "#" },
  ],
  Legal: [
    { name: "حریم خصوصی", href: "#" },
    { name: "قوانین و مقررات", href: "#" },
    { name: "کوکی‌ها", href: "#" },
  ],
}

const socialLinks = [
  { name: "GitHub", icon: Github, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <img
                src="/images/6ff8ffec-78cb-4190-bb23-14802b86a0ff-fotor-20251205164146.png"
                alt="Dezera Academy"
                className="h-15 w-15 object-contain invert"
              />
              <span className="text-xl font-bold">آکادمی Dezera</span>
            </Link>
            <p className="text-background/60 text-sm mb-6">
              نقشه‌راه‌ها، راهنماها و منابع حرفه‌ای؛ ساخته شده با تکیه بر جامعه توسعه‌دهندگان برای رشد آینده شما.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-background/60 hover:text-background transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-background/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/60 text-sm">
              © {new Date().getFullYear()} آکادمی Dezera. تمامی حقوق محفوظ است.
            </p>
            <p className="text-background/60 text-sm flex items-center gap-1">
              ساخته‌شده با <Heart className="h-4 w-4 text-red-500 fill-red-500" /> برای جامعه توسعه‌دهندگان
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
