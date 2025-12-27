import { Button } from "@/components/ui/button";
import { createFileRoute, useRouter } from "@tanstack/react-router";

export const Route = createFileRoute("/$")({
  component: NotFound,
});

function NotFound() {
  const router = useRouter();
  return (
    <div className="min-h-screen w-full flex flex-col gap-3 justify-center items-center">
      404 - Halaman yang kamu cari tidak ditemukan
      <Button onClick={() => router.history.back()}>Kembali</Button>
    </div>
  );
}
