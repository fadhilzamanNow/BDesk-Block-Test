import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import logo from "@/assets/logo.svg";
export const Route = createFileRoute("/_public")({
  component: RouteComponent,
});

function RouteComponent() {
  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Talenta", href: "#" },
    { name: "Klien", href: "#" },
    { name: "Mentor", href: "#" },
    { name: "Kontak", href: "#" },
  ];

  return (
    <div>
      <nav className="w-full bg-white border-b border-gray-100 py-4">
        <div className="container mx-auto flex items-center justify-between px-6 md:px-12">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" />
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              Vortex
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10 ">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-base font-bold text-gray-700 hover:text-gray-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div>
            <Button className="rounded-full  px-8 py-5 text-base font-semibold shadow-none">
              Sign Up
            </Button>
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
