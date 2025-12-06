import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PartnershipTab from "@/components/partnership/PartnershipTab";
import RevenueTab from "@/components/partnership/RevenueTab";
import { useState } from "react";

const Partnership = () => {
  const [activeTab, setActiveTab] = useState("partnership");

  return (
    <div className="min-h-screen relative">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      {/* Grid overlay */}
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>
      
      <Header />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-12 text-center text-foreground">
              Partnership <span className="text-primary">&amp; Revenue</span>
            </h1>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                <TabsTrigger value="partnership">Partnerships</TabsTrigger>
                <TabsTrigger value="revenue">Revenue Model</TabsTrigger>
              </TabsList>
              
              <TabsContent value="partnership">
                <PartnershipTab />
              </TabsContent>
              
              <TabsContent value="revenue">
                <RevenueTab />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Partnership;
