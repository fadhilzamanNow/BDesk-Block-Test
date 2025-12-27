import { createFileRoute } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/_private")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <span>Private</span>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
