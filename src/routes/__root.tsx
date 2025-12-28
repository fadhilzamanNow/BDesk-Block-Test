import { createRootRoute, Outlet } from "@tanstack/react-router";
import { useLoadingStore } from "@/stores/useLoadingStore";
import { Loader2 } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

export const Route = createRootRoute({
  component: () => {
    const isLoading = useLoadingStore((s) => s.isLoading);

    return (
      <>
        {isLoading && (
          <div className="fixed inset-0 bg-black/20 z-50 flex items-center justify-center">
            <Spinner />
          </div>
        )}
        <Outlet />
      </>
    );
  },
});
