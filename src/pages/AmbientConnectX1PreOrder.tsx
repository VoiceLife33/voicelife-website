import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
  Shield, 
  Satellite, 
  Zap, 
  Clock, 
  CheckCircle2, 
  TrendingUp,
  AlertTriangle,
  Loader2
} from "lucide-react";
import { fetchProducts, ShopifyProduct, CartItem } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { 
  ForwardLookingStatementDisclaimer, 
  FCCRegulatoryNotice, 
  NonSecurityNotice,
  PartnerValidationDisclaimer 
} from "@/components/ComplianceDisclaimers";

const AmbientConnectX1PreOrder = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts(10);
      setProducts(data);
      if (data.length > 0 && data[0].node.variants.edges.length > 0) {
        setSelectedVariant(data[0].node.variants.edges[0].node);
      }
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePreOrder = (product: ShopifyProduct) => {
    if (!selectedVariant) {
      toast.error("Please select a variant");
      return;
    }

    const cartItem: CartItem = {
      product,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions || []
    };
    
    addItem(cartItem);
    toast.success("Added to cart!", {
      description: "Proceed to checkout to secure your Founder's Edition",
    });
  };

  const mainProduct = products.length > 0 ? products[0] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>AmbientConnect X1 Pre-Order | Limited Founder's Edition</title>
        <meta name="description" content="Pre-order the AmbientConnect X1 - The Cable-Free Survival Battery. Limited Founder's Edition. Validated by Starlink, powered by Google Cloud & NVIDIA AI." />
      </Helmet>
      
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* Urgency Banner */}
        <div className="mb-8 relative overflow-hidden">
          <div className="bg-gradient-to-r from-red-600/20 via-orange-600/20 to-red-600/20 border border-red-500/30 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
                <div>
                  <h3 className="text-xl font-bold text-white">AmbientConnect X1 Founder's Edition</h3>
                  <p className="text-red-200">Only 160 units left at special pricing - Q3 2026 delivery</p>
                </div>
              </div>
              <Badge className="bg-red-600 text-white text-lg px-4 py-2">
                53 Days Left
              </Badge>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Product Visual */}
          <div className="relative">
            <div className="aspect-square bg-slate-800 rounded-2xl overflow-hidden border border-primary/20">
              <video 
                src="https://storage.googleapis.com/ambient-energy/Product/AmbientConnect%20X1/Video%20/2.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            
            {/* Validation Badges */}
            <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
              <Badge className="bg-slate-900/90 backdrop-blur-sm text-white border-primary/30">
                <Satellite className="w-3 h-3 mr-1" />
                Starlink Validated
              </Badge>
              <Badge className="bg-slate-900/90 backdrop-blur-sm text-white border-primary/30">
                Google Cloud Powered
              </Badge>
              <Badge className="bg-slate-900/90 backdrop-blur-sm text-white border-primary/30">
                NVIDIA AI Optimized
              </Badge>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <Badge className="bg-primary/20 text-primary border-primary/30 mb-2">
                Survival Gear
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {mainProduct ? mainProduct.node.title : 'AmbientConnect X1'}
              </h1>
              <p className="text-xl text-slate-300 mb-6">
                The Cable-Free Survival Battery
              </p>
            </div>

            {/* Pricing */}
            <div className="mb-8 p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-primary/20">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-5xl font-bold text-white">
                  ${mainProduct ? parseFloat(mainProduct.node.priceRange.minVariantPrice.amount).toFixed(0) : '250'}
                </span>
                <span className="text-xl text-slate-400 line-through">$350</span>
                <Badge className="bg-green-600 text-white">Save $100</Badge>
              </div>
              <p className="text-slate-400">Founder's Edition Pre-Order Price</p>
              <p className="text-sm text-slate-500 mt-2">Expected delivery: Q3 2026</p>
            </div>

            {/* Key Value Props */}
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold">Guaranteed Connectivity</p>
                  <p className="text-sm text-slate-400">30% battery extension via satellite power harvesting</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold">AmbientSense AI Core</p>
                  <p className="text-sm text-slate-400">Predictive power management that never lets you down</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold">Tier 1 Validated Technology</p>
                  <p className="text-sm text-slate-400">Same LEO satellite resilience used in critical infrastructure</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              {loading ? (
                <Button size="lg" className="w-full" disabled>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Loading...
                </Button>
              ) : mainProduct ? (
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-primary to-primary/80 hover:shadow-xl hover:shadow-primary/40 text-lg"
                  onClick={() => handlePreOrder(mainProduct)}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Secure Your Pre-Order - ${parseFloat(mainProduct.node.priceRange.minVariantPrice.amount).toFixed(0)}
                </Button>
              ) : (
                <div className="text-center p-8 bg-slate-800/50 rounded-xl border border-primary/20">
                  <p className="text-slate-300 mb-4">Pre-order product coming soon</p>
                  <Button 
                    variant="outline"
                    onClick={() => navigate("/waitlist")}
                  >
                    Join Waitlist
                  </Button>
                </div>
              )}
              
              <p className="text-center text-sm text-slate-400">
                <Shield className="w-4 h-4 inline mr-1" />
                Funds directly accelerate Q3 2026 manufacturing & certification
              </p>
            </div>
          </div>
        </div>

        {/* Why Pre-Order Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Why This Is Your Last Chance</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 bg-slate-800/50 backdrop-blur-sm border-primary/20">
              <Clock className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Limited Production Run</h3>
              <p className="text-slate-300">Only 1,000 total units in Founder's Edition. First 200 units get special $250 pricing.</p>
            </Card>
            
            <Card className="p-6 bg-slate-800/50 backdrop-blur-sm border-primary/20">
              <TrendingUp className="w-10 h-10 text-green-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Price Increases Post-Launch</h3>
              <p className="text-slate-300">Standard retail price will be $350+. Lock in Founder's pricing now.</p>
            </Card>
            
            <Card className="p-6 bg-slate-800/50 backdrop-blur-sm border-primary/20">
              <Shield className="w-10 h-10 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Validated By Industry Leaders</h3>
              <p className="text-slate-300">Technology proven in Starlink pilot. Powered by Google Cloud and NVIDIA AI.</p>
            </Card>
          </div>
        </section>

        {/* Founder's Circle Benefits */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Founder's Circle Exclusive Benefits</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm border-primary/30">
              <TrendingUp className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Priority IPO Access</h3>
              <p className="text-slate-300">Receive Priority Status for future equity opportunities (e.g., 2026 IPO/Reg A+ offering), if and when legally registered.*</p>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-green-600/20 to-green-600/5 backdrop-blur-sm border-green-500/30">
              <Badge className="w-10 h-10 bg-green-600 text-white flex items-center justify-center mb-4 rounded-lg">$</Badge>
              <h3 className="text-xl font-bold text-white mb-2">$250 Founder's Credit</h3>
              <p className="text-slate-300">Guaranteed $250 credit OR 50% discount (whichever is greater) on your next product after Series A funding.</p>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-cyan-600/20 to-cyan-600/5 backdrop-blur-sm border-cyan-500/30">
              <Shield className="w-10 h-10 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Exclusive Data Access</h3>
              <p className="text-slate-300">Join the AmbientSense Core Data Group for anonymized performance insights and technical validation reports.</p>
            </Card>
          </div>
          <p className="text-sm text-slate-400 text-center">
            *Subject to regulatory approval and securities law compliance. Future benefits depend on company performance and funding milestones.
          </p>
        </section>

        {/* Target Audience */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Built For Professionals Who Can't Afford Downtime</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🚑", title: "Emergency Responders", desc: "Stay connected when lives depend on it" },
              { icon: "⛰️", title: "Off-Grid Workers", desc: "Reliable power in remote locations" },
              { icon: "⛵", title: "Maritime Professionals", desc: "Never lose contact at sea" },
              { icon: "🏕️", title: "Outdoor Enthusiasts", desc: "Peace of mind in the wilderness" }
            ].map((audience) => (
              <Card key={audience.title} className="p-6 bg-slate-800/50 backdrop-blur-sm border-slate-700 text-center">
                <div className="text-4xl mb-3">{audience.icon}</div>
                <h3 className="font-bold text-white mb-2">{audience.title}</h3>
                <p className="text-sm text-slate-400">{audience.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join 1,000 Forward-Thinking Professionals
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Your pre-order directly funds Q3 2026 manufacturing and regulatory certification.
          </p>
          {mainProduct && (
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary/80 hover:shadow-xl hover:shadow-primary/40 text-xl px-12 py-6"
              onClick={() => handlePreOrder(mainProduct)}
            >
              Reserve Your Founder's Edition
            </Button>
          )}
          <p className="text-sm text-slate-500 mt-4">
            60-day campaign ends December 31, 2025
          </p>
        </div>

        {/* Compliance & Legal Notices */}
        <section className="mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-white mb-4">Legal & Regulatory Disclosures</h2>
          
          <FCCRegulatoryNotice />
          <ForwardLookingStatementDisclaimer />
          <NonSecurityNotice />
          <PartnerValidationDisclaimer />

          {/* Pre-Order Terms */}
          <Card className="p-6 bg-slate-800/30 backdrop-blur-sm border-slate-700">
            <h3 className="font-bold text-white mb-3">Pre-Order Terms & Conditions</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span><strong>Estimated Delivery:</strong> Q3 2026 (subject to manufacturing and regulatory approval)</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span><strong>Non-Refundable Pledge:</strong> Pre-order funds directly accelerate manufacturing, tooling, and certification costs. This is a product pre-order, not a securities offering.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span><strong>Limited Inventory:</strong> Only 1,000 Founder's Edition units available at this price tier</span>
              </li>
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span><strong>Performance Claims:</strong> 30% battery extension based on Starlink pilot validation under controlled conditions. Actual performance may vary.</span>
              </li>
            </ul>
          </Card>

          {/* External Verification Links */}
          <div className="text-center">
            <p className="text-sm text-slate-400 mb-3">
              Verify our Tier 1 partnerships and technology validation:
            </p>
            <div className="flex justify-center gap-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate("/news")}
                className="border-primary/30 hover:bg-primary/10"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                View News & Press
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate("/partnership")}
                className="border-primary/30 hover:bg-primary/10"
              >
                <Satellite className="w-4 h-4 mr-2" />
                Partnership Details
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AmbientConnectX1PreOrder;
