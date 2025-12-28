import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { toast } from "sonner";
import logo from "@/assets/logo.svg";

const baseNavLinks = [
  { name: "Home", href: "#" },
  { name: "Talenta", href: "#" },
  { name: "Klien", href: "#" },
  { name: "Mentor", href: "#" },
  { name: "Kontak", href: "#" },
];

export function PublicNavbar() {
  const location = useLocation();
  const isIndex = location.pathname === "/";
  const navLinks = isIndex ? [...baseNavLinks, { name: "FaQ", href: "#" }] : baseNavLinks;
  return (
    <nav className="w-full bg-white border-b border-gray-100 py-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 md:px-12">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" />
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            Vortex
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-bold text-gray-700 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <a
            onClick={() => toast.info("Fitur belum tersedia")}
            className="text-base font-bold text-gray-800 hover:text-gray-600 transition-colors hidden sm:block cursor-pointer"
          >
            Daftar
          </a>
          <Button asChild className="rounded-full bg-[#567099] hover:bg-[#455b7d] text-white px-8 py-2 text-base font-semibold shadow-none">
            <Link to="/login">Masuk</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
