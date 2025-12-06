import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Eager load only the home page for immediate display
import Index from "./pages/Index";

// Lazy load all other routes for better performance
const Tech = lazy(() => import("./pages/Tech"));
const Products = lazy(() => import("./pages/Products"));
const About = lazy(() => import("./pages/About"));
const Investor = lazy(() => import("./pages/Investor"));
const InvestorAuth = lazy(() => import("./pages/InvestorAuth"));
const Contact = lazy(() => import("./pages/Contact"));
const PowerCoinSignup = lazy(() => import("./pages/PowerCoinSignup"));
const Partnership = lazy(() => import("./pages/Partnership"));
const AntennaeProject = lazy(() => import("./pages/AntennaeProject"));
const PowerManagement = lazy(() => import("./pages/PowerManagement"));
const Manufacturing = lazy(() => import("./pages/Manufacturing"));
const LiveDemo = lazy(() => import("./pages/LiveDemo"));
const News = lazy(() => import("./pages/News"));
const Blog = lazy(() => import("./pages/Blog"));
const AmbientSenseAI = lazy(() => import("./pages/AmbientSenseAI"));
const AmbientSenseAITechnical = lazy(() => import("./pages/AmbientSenseAITechnical"));
const AmbientConnectX1 = lazy(() => import("./pages/AmbientConnectX1"));
const AmbientChargeX1 = lazy(() => import("./pages/AmbientChargeX1"));
const AmbientConnectX1PreOrder = lazy(() => import("./pages/AmbientConnectX1PreOrder"));
const AmbientSenseQuantumAssurance = lazy(() => import("./pages/AmbientSenseQuantumAssurance"));
const Waitlist = lazy(() => import("./pages/Waitlist"));
const DeveloperPortal = lazy(() => import("./pages/DeveloperPortal"));
const RequestDeveloperAccess = lazy(() => import("./pages/RequestDeveloperAccess"));
const ApiDocs = lazy(() => import("./pages/ApiDocs"));
const BookTechnicalReview = lazy(() => import("./pages/BookTechnicalReview"));
const RequestDemo = lazy(() => import("./pages/RequestDemo"));
const RequestLicensingKit = lazy(() => import("./pages/RequestLicensingKit"));
const RequestInvestorAccess = lazy(() => import("./pages/RequestInvestorAccess"));
const RegulatoryStatus = lazy(() => import("./pages/RegulatoryStatus"));
const TestForms = lazy(() => import("./pages/TestForms"));
const NotFound = lazy(() => import("./pages/NotFound"));
const GoogleCloudTemplate = lazy(() => import("./pages/GoogleCloudTemplate"));
const CustomSoftwareDevelopment = lazy(() => import("./pages/CustomSoftwareDevelopment"));
const SoftwareDevelopment = lazy(() => import("./pages/SoftwareDevelopment"));
const CloudApplicationDevelopment = lazy(() => import("./pages/CloudApplicationDevelopment"));
const MobileApplicationDevelopment = lazy(() => import("./pages/MobileApplicationDevelopment"));
const ArtificialIntelligence = lazy(() => import("./pages/ArtificialIntelligence"));
const RoboticProcessAutomation = lazy(() => import("./pages/RoboticProcessAutomation"));
const InternetOfThings = lazy(() => import("./pages/InternetOfThings"));
const Blockchain = lazy(() => import("./pages/Blockchain"));
// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center space-y-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      <p className="text-muted-foreground">Loading...</p>
    </div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/ambientsense-ai" element={<AmbientSenseAI />} />
            <Route path="/ambientsense-ai-technical" element={<AmbientSenseAITechnical />} />
            <Route path="/ambientconnect-x1" element={<AmbientConnectX1 />} />
            <Route path="/ambientconnect-x1-preorder" element={<AmbientConnectX1PreOrder />} />
            <Route path="/ambientcharge-x1" element={<AmbientChargeX1 />} />
            <Route path="/ambientsense-quantum-assurance" element={<AmbientSenseQuantumAssurance />} />
            <Route path="/tech" element={<Tech />} />
            <Route path="/products" element={<Products />} />
            <Route path="/antennae-project" element={<AntennaeProject />} />
            <Route path="/powercoin-x1" element={<AmbientChargeX1 />} />
            <Route path="/live-demo" element={<LiveDemo />} />
            <Route path="/power-management" element={<PowerManagement />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/powercoin-signup" element={<PowerCoinSignup />} />
            <Route path="/partnership" element={<Partnership />} />
            <Route path="/about" element={<About />} />
            <Route path="/investor" element={<Investor />} />
            <Route path="/investor-auth" element={<InvestorAuth />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/waitlist" element={<Waitlist />} />
            <Route path="/developers" element={<DeveloperPortal />} />
            <Route path="/request-developer-access" element={<RequestDeveloperAccess />} />
            <Route path="/api-docs" element={<ApiDocs />} />
            <Route path="/book-technical-review" element={<BookTechnicalReview />} />
            <Route path="/request-demo" element={<RequestDemo />} />
            <Route path="/request-licensing-kit" element={<RequestLicensingKit />} />
            <Route path="/request-investor-access" element={<RequestInvestorAccess />} />
            <Route path="/regulatory-status" element={<RegulatoryStatus />} />
            <Route path="/test-forms" element={<TestForms />} />
            <Route path="/news" element={<News />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/announcements" element={<Blog />} />
            <Route path="/google-cloud-template" element={<GoogleCloudTemplate />} />
            <Route path="/services/custom-software-development" element={<CustomSoftwareDevelopment />} />
            <Route path="/services/software-development" element={<SoftwareDevelopment />} />
            <Route path="/services/cloud-application-development" element={<CloudApplicationDevelopment />} />
            <Route path="/services/mobile-application-development" element={<MobileApplicationDevelopment />} />
            <Route path="/services/artificial-intelligence" element={<ArtificialIntelligence />} />
            <Route path="/services/robotic-process-automation" element={<RoboticProcessAutomation />} />
            <Route path="/services/internet-of-things" element={<InternetOfThings />} />
            <Route path="/services/blockchain" element={<Blockchain />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
