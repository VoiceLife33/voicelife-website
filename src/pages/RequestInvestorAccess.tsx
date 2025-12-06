import { useNavigate } from "react-router-dom";
import RequestInvestorAccessForm from "@/components/RequestInvestorAccessForm";

export default function RequestInvestorAccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Request Investor Access</h1>
          <p className="text-slate-400">
            Submit your information to request access to investor materials. Access is restricted to verified accredited investors.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
          <RequestInvestorAccessForm
            onSuccess={() => {
              setTimeout(() => navigate("/investor"), 2000);
            }}
          />
        </div>
      </div>
    </div>
  );
}
