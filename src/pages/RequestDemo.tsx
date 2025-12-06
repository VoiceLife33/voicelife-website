import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RequestDemoForm from "@/components/RequestDemoForm";
import { Helmet } from "react-helmet";

const RequestDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>Request a Demo - Ambient Energy AI</title>
        <meta 
          name="description" 
          content="Schedule a personalized demonstration of our wireless power technology. See AmbientCharge X1 and AmbientConnect X1 in action with our engineering team." 
        />
        <meta 
          name="keywords" 
          content="wireless power demo, ambient energy demo, AmbientCharge demo, request demo, live demonstration" 
        />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-20">
        <RequestDemoForm />
      </main>
      <Footer />
    </div>
  );
};

export default RequestDemo;
