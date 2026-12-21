


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Menu", href: "/menu" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="navbar">

      <Link href="/" className="logo">
        Ceesays Bites<span>.</span>
      </Link>

      <div className="nav-links">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={
              pathname === link.href ? "active-link" : ""
            }
          >
            {link.name}
          </Link>
        ))}
      </div>

      <Link href="/menu" className="order-btn">
        Order Now
      </Link>

    </nav>
  );
}
