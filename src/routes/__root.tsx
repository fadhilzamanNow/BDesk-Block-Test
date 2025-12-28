import { createRootRoute, Outlet } from "@tanstack/react-router";
import { useLoadingStore } from "@/stores/useLoadingStore";
import { Spinner } from "@/components/ui/spinner";
import { Toaster } from "sonner";

export const Route = createRootRoute({
  component: () => {
    const isLoading = useLoadingStore((s) => s.isLoading);

    return (
      <>
        {isLoading && (
          <div className="fixed inset-0 bg-black/20 z-52 flex items-center justify-center">
            <Spinner />
          </div>
        )}
        <Outlet />
        <Toaster position="top-right" />
      </>
    );
  },
});
