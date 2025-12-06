import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JoinTestingGroup from "@/components/JoinTestingGroup";
import { Helmet } from "react-helmet";

const Waitlist = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>Join Waitlist - Ambient Energy AI</title>
        <meta name="description" content="Join the waitlist for early access to Ambient Energy AI's revolutionary wireless power technology. Be among the first to experience the future of energy." />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-20">
        <JoinTestingGroup />
      </main>
      <Footer />
    </div>
  );
};

export default Waitlist;
