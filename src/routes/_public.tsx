import { createFileRoute } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_public")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <nav>Public</nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
