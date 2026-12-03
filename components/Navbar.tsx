"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
const links = ["About", "Experience", "Projects", "Skills", "Resume", "Contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const path = usePathname();
  useEffect(() => {
    setActive("");
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, [path]);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div aria-hidden className="progress absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-accent" />
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <Link href="/" className="font-semibold tracking-tight">Samarth Shetty</Link>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <ul id="menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-14 flex-col gap-1 border-b border-line bg-bg p-4 md:static md:flex md:flex-row md:gap-6 md:border-0 md:bg-transparent md:p-0`}>
          {links.map((l) => (
            <li key={l}><Link aria-current={active === l.toLowerCase() ? "location" : undefined} className="block py-2 text-sm text-muted transition-colors hover:text-ink aria-[current]:text-accent md:py-0" href={`/#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
