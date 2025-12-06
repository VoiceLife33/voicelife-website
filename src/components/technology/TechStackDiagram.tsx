import { ArrowDown, ArrowUp } from "lucide-react";

const TechStackDiagram = () => {
  return (
    <div className="max-w-5xl mx-auto my-16">
      <h3 className="text-3xl font-bold text-center mb-8 text-slate-100">
        Technology Stack Architecture
      </h3>
      <p className="text-center text-slate-300 mb-12 max-w-3xl mx-auto">
        Our platform integrates hardware, AI orchestration, and cloud infrastructure to deliver enterprise-grade wireless power and data management.
      </p>

      <div className="relative space-y-8">
        {/* Top Layer - Cloud/API */}
        <div className="relative">
          <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-2 border-purple-400/50 rounded-2xl p-8 backdrop-blur-sm shadow-[0_0_40px_rgba(168,85,247,0.4)]">
            <div className="flex items-center justify-center gap-3 mb-3">
              <img src="/logos/google-cloud.svg" alt="Google Cloud" className="w-8 h-8" />
              <h4 className="text-2xl font-bold text-purple-200">Cloud & API Layer</h4>
            </div>
            <p className="text-center text-slate-300 mb-4">
              <strong>Google Cloud / Apigee Interface</strong>
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/50">
                <p className="font-semibold text-purple-300 mb-2">Enterprise Integration</p>
                <p className="text-slate-400">RESTful APIs, GraphQL endpoints, real-time telemetry via XI ATLAS Nexus</p>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/50">
                <p className="font-semibold text-purple-300 mb-2">Global Scale</p>
                <p className="text-slate-400">Cloud-native deployment, edge computing, distributed analytics</p>
              </div>
            </div>
          </div>
          
          {/* Data flow up arrow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
            <div className="bg-blue-500/20 border-2 border-blue-400 rounded-full p-2">
              <ArrowUp className="w-5 h-5 text-blue-400 animate-bounce" />
            </div>
            <span className="text-xs text-blue-400 mt-1 font-semibold">Data Flow</span>
          </div>
        </div>

        {/* Middle Layer - The OS (Brain) */}
        <div className="relative">
          <div className="bg-gradient-to-br from-cyan-500/30 to-cyan-600/30 border-4 border-cyan-400/70 rounded-2xl p-10 backdrop-blur-sm shadow-[0_0_60px_rgba(34,211,238,0.6)] relative overflow-hidden">
            {/* Highlight effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent animate-pulse"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-cyan-400/30 flex items-center justify-center animate-pulse">
                  <span className="text-3xl">🧠</span>
                </div>
                <h4 className="text-3xl font-bold text-cyan-100">The Brain</h4>
              </div>
              <p className="text-center text-xl text-cyan-200 mb-6 font-semibold">
                <strong>AmbientSense AI Core</strong>
              </p>
              <p className="text-center text-slate-200 mb-6 max-w-2xl mx-auto">
                The foundational operating system that manages Safety, Physics, and intelligent orchestration of ambient energy across the entire platform.
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="bg-slate-900/70 p-4 rounded-xl border border-cyan-400/30">
                  <p className="font-semibold text-cyan-300 mb-2">AI Orchestration</p>
                  <p className="text-slate-300">Real-time power routing, adaptive harvesting, predictive analytics</p>
                </div>
                <div className="bg-slate-900/70 p-4 rounded-xl border border-cyan-400/30">
                  <p className="font-semibold text-cyan-300 mb-2">Safety & Physics</p>
                  <p className="text-slate-300">Thermal management, regulatory compliance, power optimization</p>
                </div>
                <div className="bg-slate-900/70 p-4 rounded-xl border border-cyan-400/30">
                  <p className="font-semibold text-cyan-300 mb-2">Edge Intelligence</p>
                  <p className="text-slate-300">Local processing, low-latency decisions, distributed compute</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Power flow down arrow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
            <div className="bg-emerald-500/20 border-2 border-emerald-400 rounded-full p-2">
              <ArrowDown className="w-5 h-5 text-emerald-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
            </div>
            <span className="text-xs text-emerald-400 mt-1 font-semibold">Power Control</span>
          </div>
        </div>

        {/* Bottom Layer - Hardware */}
        <div className="relative">
          <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border-2 border-emerald-400/50 rounded-2xl p-8 backdrop-blur-sm shadow-[0_0_40px_rgba(16,185,129,0.4)]">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-3xl">⚡</span>
              <h4 className="text-2xl font-bold text-emerald-200">Hardware Foundation</h4>
            </div>
            <p className="text-center text-slate-300 mb-4">
              <strong>QuantumShield Hardware • AmbientConnect X1 • AmbientCharge X1</strong>
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/50">
                <p className="font-semibold text-emerald-300 mb-2">QuantumShield Network</p>
                <p className="text-slate-400">Secure terahertz nodes, distributed energy fabric, blockchain-backed ledger</p>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/50">
                <p className="font-semibold text-emerald-300 mb-2">AmbientConnect X1</p>
                <p className="text-slate-400">Satellite connectivity, dual-band antennas, LEO/MEO integration</p>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/50">
                <p className="font-semibold text-emerald-300 mb-2">AmbientCharge X1</p>
                <p className="text-slate-400">Multi-spectrum harvesting, adaptive RF capture, solar integration</p>
              </div>
            </div>
          </div>
        </div>

        {/* Connecting lines */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 via-cyan-400 to-emerald-400 -translate-x-1/2 -z-10 opacity-30"></div>
      </div>

      {/* Key Insight */}
      <div className="mt-12 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-400/30 rounded-xl p-6 text-center">
        <p className="text-lg text-slate-200">
          <strong className="text-cyan-400">Platform Intelligence:</strong> AmbientSense AI Core orchestrates the entire stack—from hardware power capture to cloud-scale enterprise integration via XI ATLAS Nexus and Google Cloud/Apigee.
        </p>
      </div>
    </div>
  );
};

export default TechStackDiagram;
