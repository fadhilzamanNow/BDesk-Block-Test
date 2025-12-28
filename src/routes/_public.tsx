import { Button } from "@/components/ui/button";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import logo from "@/assets/logo.svg";
import { useAuthStore } from "@/stores/useAuthStore";

export const Route = createFileRoute("/_public")({
  beforeLoad: () => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) {
      throw redirect({ to: "/dashboard" });
    }
  },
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

          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="text-base font-bold text-gray-800 hover:text-gray-600 transition-colors hidden sm:block"
            >
              Daftar
            </a>
            <Button 
              className="rounded-full bg-[#567099] hover:bg-[#455b7d] text-white px-8 py-2 text-base font-semibold shadow-none"
            >
              Masuk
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
