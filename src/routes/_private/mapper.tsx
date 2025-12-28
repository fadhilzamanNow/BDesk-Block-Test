import { createFileRoute } from "@tanstack/react-router";
import { Construction } from "lucide-react";

export const Route = createFileRoute("/_private/mapper")({
  component: () => (
    <div className="flex flex-col items-center justify-center h-full text-gray-400">
      <Construction className="h-16 w-16 mb-4" />
      <h2 className="text-xl font-semibold">Mapper</h2>
      <p>Coming soon...</p>
    </div>
  ),
});
