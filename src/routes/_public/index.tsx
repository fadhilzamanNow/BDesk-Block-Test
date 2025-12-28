import { createFileRoute } from "@tanstack/react-router";
import { Building2, FileSpreadsheet, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import dashboardHero from "@/assets/dashboardHero.svg";

export const Route = createFileRoute("/_public/")({
  component: LandingPage,
});

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-start">
    <div className="p-3 rounded-lg bg-blue-50 text-[#567099] mb-4">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
  </div>
);

function LandingPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "hsla(216, 32%, 49%, 0.04)" }}>
      <div className="container mx-auto px-6 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
            <span className="text-[#567099]">Vortex</span> <br />
            Center <span className="text-[#567099]">(Welcome)</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
            We provide the professional services you need to start & run a company in Malaysia and we've build a platform to make it as simple as 1-2-3
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => toast.info("Fitur belum tersedia")} className="bg-[#567099] hover:bg-[#455b7d] text-white rounded-full px-8 py-6 text-base font-semibold">
              Daftar Sekarang
            </Button>
            <Button asChild variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 rounded-full px-8 py-6 text-base font-semibold">
              <Link to="/post">Switch to Our Apps</Link>
            </Button>
          </div>
        </div>

        <div className="w-full h-[400px] lg:h-[500px] flex items-center justify-center">
          <img src={dashboardHero} alt="Dashboard Hero" className="w-full h-full object-contain scale-125" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[80%] mx-auto md:mx-0">
        <FeatureCard 
          icon={Building2}
          title="Online Registration"
          description="Start your company with our online incorporation service and maintain compliance with our secretarial services."
        />
        <FeatureCard 
          icon={FileSpreadsheet}
          title="Data Verification"
          description="We make bookkeeping easy through our accounting solution and give you access to an accountant for questions at any time."
        />
        <FeatureCard 
          icon={Wallet}
          title="Learn and Training"
          description="We will be there to support you with your audit & tax filing every year and ensure you never miss a deadline with our reminders."
        />
      </div>
      </div>
    </main>
  );
}
