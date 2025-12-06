import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AmbientConnectTab from "@/components/products/AmbientConnectTab";
import AmbientChargeTab from "@/components/products/AmbientChargeTab";
import RegulatoryStatusTab from "@/components/products/RegulatoryStatusTab";
import { useSearchParams } from "react-router-dom";

const Products = () => {
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(
    tabParam === 'ambientcharge' ? 'ambientcharge' : 
    tabParam === 'regulatory' ? 'regulatory' : 'ambientconnect'
  );

  useEffect(() => {
    if (tabParam === 'ambientcharge') {
      setActiveTab('ambientcharge');
    } else if (tabParam === 'regulatory') {
      setActiveTab('regulatory');
    }
  }, [tabParam]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Products - Ambient Energy AI</title>
        <meta name="description" content="Explore our integrated ecosystem of secure wireless power products." />
      </Helmet>

      {/* Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background pointer-events-none" />
      <div className="fixed inset-0 bg-grid-white/[0.02] pointer-events-none" />

      <Header />

      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Product Portfolio
              </h1>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
                Our integrated ecosystem delivers secure wireless power across diverse applications—from consumer edge devices to industrial infrastructure.
              </p>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab Navigation */}
              <div className="mb-12 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10 rounded-3xl blur-2xl"></div>
                <TabsList className="relative grid w-full max-w-5xl mx-auto grid-cols-3 bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl h-auto p-2 rounded-2xl border border-slate-700/50 shadow-2xl">
                  <TabsTrigger 
                    value="ambientconnect"
                    className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-500/40 data-[state=active]:to-blue-600/40 data-[state=active]:text-blue-200 data-[state=active]:shadow-[0_0_25px_rgba(59,130,246,0.6)] py-4 px-4 rounded-xl font-semibold transition-all duration-300 hover:bg-blue-500/10 hover:scale-105 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] data-[state=active]:border-2 data-[state=active]:border-blue-400/60 group"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-blue-400 group-data-[state=active]:animate-pulse"></span>
                      AmbientConnect X1
                    </span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="ambientcharge"
                    className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-500/40 data-[state=active]:to-purple-600/40 data-[state=active]:text-purple-200 data-[state=active]:shadow-[0_0_25px_rgba(168,85,247,0.6)] py-4 px-4 rounded-xl font-semibold transition-all duration-300 hover:bg-purple-500/10 hover:scale-105 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] data-[state=active]:border-2 data-[state=active]:border-purple-400/60 group"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-purple-400 group-data-[state=active]:animate-pulse"></span>
                      AmbientCharge™ X1
                    </span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="regulatory"
                    className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500/40 data-[state=active]:to-emerald-600/40 data-[state=active]:text-emerald-200 data-[state=active]:shadow-[0_0_25px_rgba(16,185,129,0.6)] py-4 px-4 rounded-xl font-semibold transition-all duration-300 hover:bg-emerald-500/10 hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] data-[state=active]:border-2 data-[state=active]:border-emerald-400/60 group"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 group-data-[state=active]:animate-pulse"></span>
                      Regulatory Status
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
              <TabsContent value="regulatory" className="mt-0 animate-fade-in">
                <RegulatoryStatusTab />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
