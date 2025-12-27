import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createFileRoute } from "@tanstack/react-router";
import google from "@/assets/google.svg";

export const Route = createFileRoute("/_public/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className="flex flex-col items-center mt-20 min-h-[calc(100vh-80px)] bg-white px-4">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Selamat Datang
        </h1>
        <p className="text-gray-500 text-sm">
          Silahkan Sign In untuk melanjutkan
        </p>
      </div>

      <div className="w-full max-w-100 p-8 bg-white border border-gray-100 rounded-lg shadow-sm">
        <form className="space-y-5">
          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-bold text-gray-900">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Alamat Email"
              className="h-11 bg-gray-50/50 border-gray-200 focus-visible:ring-[#567099]"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-sm font-bold text-gray-900"
            >
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Password"
              className="h-11 bg-gray-50/50 border-gray-200 focus-visible:ring-[#567099]"
            />
          </div>

          <div className="flex justify-end">
            <a
              href="#"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Forgot Password
            </a>
          </div>

          <Button className="w-full h-11 font-semibold rounded-md">
            Sign In
          </Button>

          <div className="relative flex items-center justify-center py-2">
            <span className="text-xs text-gray-500 bg-white px-2">Or</span>
          </div>

          <Button
            variant="outline"
            className="w-full h-11 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 flex items-center justify-center gap-2"
          >
            <img src={google} />
            Masuk dengan Google
          </Button>
        </form>
      </div>
    </section>
  );
}
