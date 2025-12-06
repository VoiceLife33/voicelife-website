import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookTechnicalReviewForm from "@/components/BookTechnicalReviewForm";
import { Helmet } from "react-helmet";

const BookTechnicalReview = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>Book Technical Review - Ambient Energy AI</title>
        <meta name="description" content="Schedule a comprehensive technical consultation with our engineering team. Get expert guidance on implementing wireless power solutions for your specific use case." />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-20">
        <BookTechnicalReviewForm />
      </main>
      <Footer />
    </div>
  );
};

export default BookTechnicalReview;
