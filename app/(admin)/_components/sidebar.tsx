"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, MessageSquare, Trophy, UserPlus, ShoppingCart, Activity } from "lucide-react";

const navLinks = [
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/comments", label: "Comments", icon: MessageSquare },
  { href: "/admin/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/admin/affiliates", label: "Affiliates", icon: UserPlus },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/logs", label: "Activity Logs", icon: Activity },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <div className="text-2xl font-bold mb-8">Admin Panel</div>
      <nav>
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`flex items-center p-2 rounded-md hover:bg-gray-700 ${pathname === link.href ? "bg-gray-900" : ""}`}>
                <link.icon className="w-5 h-5 mr-3" />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}