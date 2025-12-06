import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AmbientConnectTab from "@/components/products/AmbientConnectTab";
import AmbientChargeTab from "@/components/products/AmbientChargeTab";
import QuantumShieldProductTab from "@/components/products/QuantumShieldProductTab";

const ProductPortfolio = () => {
  const [activeTab, setActiveTab] = useState("ambientconnect");

  return (
    <section id="products" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              ⚡ <span className="text-primary">Ambient Energy Ecosystem:</span> Secure Products & Platform
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Our integrated ecosystem delivers secure wireless power across diverse applications—from consumer edge devices to industrial infrastructure—all unified by our foundational <strong>AmbientSense AI platform</strong>.
            </p>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Tab Navigation */}
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10 rounded-3xl blur-2xl"></div>
              <TabsList className="relative grid w-full max-w-4xl mx-auto grid-cols-3 bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl h-auto p-2 rounded-2xl border border-slate-700/50 shadow-2xl">
                <TabsTrigger 
                  value="ambientconnect"
                  className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-500/40 data-[state=active]:to-blue-600/40 data-[state=active]:text-blue-200 data-[state=active]:shadow-[0_0_25px_rgba(59,130,246,0.6)] py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:bg-blue-500/10 hover:scale-105 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] data-[state=active]:border-2 data-[state=active]:border-blue-400/60 group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-400 group-data-[state=active]:animate-pulse"></span>
                    AmbientConnect X1
                  </span>
                </TabsTrigger>
                <TabsTrigger 
                  value="ambientcharge"
                  className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-500/40 data-[state=active]:to-purple-600/40 data-[state=active]:text-purple-200 data-[state=active]:shadow-[0_0_25px_rgba(168,85,247,0.6)] py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:bg-purple-500/10 hover:scale-105 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] data-[state=active]:border-2 data-[state=active]:border-purple-400/60 group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-purple-400 group-data-[state=active]:animate-pulse"></span>
                    AmbientCharge™ X1
                  </span>
                </TabsTrigger>
                <TabsTrigger 
                  value="quantumshield"
                  className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500/40 data-[state=active]:to-emerald-600/40 data-[state=active]:text-emerald-200 data-[state=active]:shadow-[0_0_25px_rgba(16,185,129,0.6)] py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:bg-emerald-500/10 hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] data-[state=active]:border-2 data-[state=active]:border-emerald-400/60 group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 group-data-[state=active]:animate-pulse"></span>
                    QuantumShield Network
                  </span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Tab Content */}
            <TabsContent value="ambientconnect" className="mt-0 animate-fade-in">
              <AmbientConnectTab />
            </TabsContent>
            <TabsContent value="ambientcharge" className="mt-0 animate-fade-in">
              <AmbientChargeTab />
            </TabsContent>
            <TabsContent value="quantumshield" className="mt-0 animate-fade-in">
              <QuantumShieldProductTab />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default ProductPortfolio;
