import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RequestDeveloperAccessForm from "@/components/RequestDeveloperAccessForm";
import { Helmet } from "react-helmet";

const RequestDeveloperAccess = () => {
  return (
    <div className="min-h-screen relative">
      <Helmet>
        <title>Request API Access - AmbientSense Developer Portal</title>
        <meta name="description" content="Request access to AmbientSense AI APIs. Get your API key and start building with our wireless power data platform." />
      </Helmet>

      {/* Background */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>

      <Header />

      <main className="pt-40 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                Request <span className="text-primary">API Access</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Get started with AmbientSense AI APIs. Fill out the form below and we'll provision your API key within 24 hours.
              </p>
            </div>

            <RequestDeveloperAccessForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RequestDeveloperAccess;