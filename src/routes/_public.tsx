import { createFileRoute, redirect } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import { useAuthStore } from "@/stores/useAuthStore";
import { PublicNavbar } from "@/components/PublicNavbar";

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
  return (
    <div>
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
