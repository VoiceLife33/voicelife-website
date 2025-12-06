import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RequestLicensingKitForm from "@/components/RequestLicensingKitForm";
import { Helmet } from "react-helmet";

const RequestLicensingKit = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>Request Licensing Kit - Ambient Energy AI</title>
        <meta 
          name="description" 
          content="Access comprehensive licensing documentation, technical specifications, and partnership opportunities for our wireless power technology. OEM partnerships, technology licensing, and distribution rights available." 
        />
        <meta 
          name="keywords" 
          content="wireless power licensing, technology licensing, OEM partnership, distribution rights, ambient energy licensing" 
        />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-20">
        <RequestLicensingKitForm />
      </main>
      <Footer />
    </div>
  );
};

export default RequestLicensingKit;
