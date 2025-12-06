import { useState } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CoreTechnology from "@/components/technology/CoreTechnology";
import QuantumShieldTab from "@/components/technology/QuantumShieldTab";
import Infrastructure from "@/components/technology/Infrastructure";
import AmbientSenseAITab from "@/components/technology/AmbientSenseAITab";
import RoboticsIntegrationTab from "@/components/technology/RoboticsIntegrationTab";

const Tech = () => {
  const [activeTab, setActiveTab] = useState("ambientsense");

  return (
    <>
      <Helmet>
        <title>Technology - Ambient Energy AI</title>
        <meta name="description" content="Explore our core technology: AmbientSense AI, QuantumShield Network, and enterprise infrastructure for wireless power transmission." />
      </Helmet>

      <div className="min-h-screen relative">
        {/* Background gradient */}
        <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #0F2442 100%)'}}></div>
        {/* Grid overlay */}
        <div className="fixed inset-0 -z-[9]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}></div>
        
        <div className="relative text-slate-100">
          <Header />

          <main className="relative pt-24 pb-16">
            <div className="container mx-auto px-4">
              <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-in">
                  <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    Technology Platform
                  </h1>
                  <p className="text-xl text-slate-300 max-w-4xl mx-auto">
                    Explore our core technology: AmbientSense AI, QuantumShield Network, and enterprise infrastructure for wireless power transmission.
                  </p>
                </div>

                {/* Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  {/* Tab Navigation */}
                  <div className="mb-12 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-purple-500/10 rounded-3xl blur-2xl"></div>
                    <div className="overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0">
                      <TabsList className="relative inline-flex lg:grid w-auto lg:w-full max-w-6xl mx-auto lg:grid-cols-5 bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl h-auto p-2 rounded-2xl border border-slate-700/50 shadow-2xl gap-2">
                        <TabsTrigger 
                          value="ambientsense"
                          className="relative whitespace-nowrap data-[state=active]:bg-gradient-to-br data-[state=active]:from-cyan-500/40 data-[state=active]:to-cyan-600/40 data-[state=active]:text-cyan-200 data-[state=active]:shadow-[0_0_25px_rgba(34,211,238,0.6)] py-4 px-4 lg:px-6 rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] data-[state=active]:border-2 data-[state=active]:border-cyan-400/60 group"
                        >
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 group-data-[state=active]:animate-pulse"></span>
                            <span className="hidden sm:inline">Core Technology</span> AmbientSense AI
                          </span>
                        </TabsTrigger>
                      <TabsTrigger 
                        value="robotics"
                        className="relative whitespace-nowrap data-[state=active]:bg-gradient-to-br data-[state=active]:from-orange-500/40 data-[state=active]:to-orange-600/40 data-[state=active]:text-orange-200 data-[state-active]:shadow-[0_0_25px_rgba(249,115,22,0.6)] py-4 px-4 lg:px-6 rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-orange-500/10 hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] data-[state=active]:border-2 data-[state=active]:border-orange-400/60 group"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-orange-400 group-data-[state=active]:animate-pulse"></span>
                          Robotics Integration
                        </span>
                      </TabsTrigger>
                      <TabsTrigger 
                        value="core"
                        className="relative whitespace-nowrap data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-500/40 data-[state=active]:to-cyan-600/40 data-[state=active]:text-blue-200 data-[state=active]:shadow-[0_0_25px_rgba(59,130,246,0.6)] py-4 px-4 lg:px-6 rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-blue-500/10 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] data-[state=active]:border-2 data-[state=active]:border-blue-400/60 group"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-blue-400 group-data-[state=active]:animate-pulse"></span>
                          <span className="hidden sm:inline">Advanced</span> Antenna Tech
                        </span>
                      </TabsTrigger>
                      <TabsTrigger 
                        value="quantumshield"
                        className="relative whitespace-nowrap data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500/40 data-[state=active]:to-emerald-600/40 data-[state=active]:text-emerald-200 data-[state=active]:shadow-[0_0_25px_rgba(16,185,129,0.6)] py-4 px-4 lg:px-6 rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-emerald-500/10 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] data-[state=active]:border-2 data-[state=active]:border-emerald-400/60 group"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 group-data-[state=active]:animate-pulse"></span>
                          QuantumShield Network
                        </span>
                      </TabsTrigger>
                      <TabsTrigger 
                        value="infrastructure"
                        className="relative whitespace-nowrap data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-500/40 data-[state=active]:to-purple-600/40 data-[state=active]:text-purple-200 data-[state=active]:shadow-[0_0_25px_rgba(168,85,247,0.6)] py-4 px-4 lg:px-6 rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-purple-500/10 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] data-[state=active]:border-2 data-[state=active]:border-purple-400/60 group"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-purple-400 group-data-[state=active]:animate-pulse"></span>
                          <span className="hidden sm:inline">Wireless Power</span> Infrastructure
                        </span>
                      </TabsTrigger>
                    </TabsList>
                    </div>
                  </div>

                  {/* Tab Content */}
                  <TabsContent value="ambientsense" className="mt-0 animate-fade-in">
                    <AmbientSenseAITab />
                  </TabsContent>
                  <TabsContent value="core" className="mt-0 animate-fade-in">
                    <CoreTechnology />
                  </TabsContent>
                  <TabsContent value="quantumshield" className="mt-0 animate-fade-in">
                    <QuantumShieldTab />
                  </TabsContent>
                  <TabsContent value="infrastructure" className="mt-0 animate-fade-in">
                    <Infrastructure />
                  </TabsContent>
                  <TabsContent value="robotics" className="mt-0 animate-fade-in">
                    <RoboticsIntegrationTab />
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Tech;
