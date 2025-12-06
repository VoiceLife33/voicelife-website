import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Zap } from "lucide-react";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showTechPreview, setShowTechPreview] = useState(false);

  const blogPosts = [
    {
      id: 1,
      category: "announcements",
      title: "Ambient Energy AI Announces Corporate Name Change, Key Patent Allowance, and Official Website Launch",
      subtitle: "Ushering in a Battery-Free Era with AI-Powered Innovations and Enhanced Digital Presence",
      excerpt: "Ambient Energy AI Inc., a pioneer in AI-optimized wireless power solutions, announces its official name change from TeraNova Energy Inc., along with a Notice of Allowance from the USPTO for a core patent.",
      author: "Robert Smith, CEO",
      date: "October 17, 2025",
      slug: "name-change-patent-website-launch",
      fullContent: `
        <p><strong>Lewes, DE – October 17, 2025</strong> – Ambient Energy AI Inc., a pioneer in AI-optimized wireless power solutions, today announced its official name change from TeraNova Energy Inc. to Ambient Energy AI Inc., along with a Notice of Allowance from the U.S. Patent and Trademark Office (USPTO) for a core patent. This milestone coincides with the launch of the company's new consumer and investment website at ambient-energy.ai, set to go live next week.</p>

        <p>The site will showcase Ambient Energy AI's dual-product ecosystem: <strong>AmbientCharge X1</strong> (an enterprise-licensed platform for continuous 5W wireless power in critical infrastructure like industrial and medical applications) and <strong>AmbientConnect X1</strong> (a consumer device for off-grid connectivity and battery extension targeting professionals in remote environments).</p>

        <p>The name change, effective immediately and documented in the Certificate of Amendment filed with the Delaware Division of Corporations (File No. 3537042), reflects the company's evolution toward AI-driven ambient energy harvesting.</p>

        <blockquote>"This rebranding and patent progress mark a pivotal moment as we scale our innovative solutions. Our new website will serve as a hub for consumers exploring AmbientConnect X1 and investors interested in AmbientCharge X1's high-margin ARR licensing model, addressing a $100B+ total addressable market."</blockquote>
        <p>— Robert Smith, Founder and CEO of Ambient Energy AI</p>

        <p>The USPTO Notice of Allowance pertains to Application No. 19/227,267, titled "Systems and Methods for AI-Optimized Adaptive Transmission and Coordinated Distribution of Terahertz Energy via Satellite." This strengthens Ambient Energy AI's IP portfolio, enabling verifiable, quantum-secure energy delivery for both products.</p>

        <h3>Key Documents Available:</h3>
        <ul>
          <li>Certificate of Amendment (Name Change)</li>
          <li>USPTO Notice of Allowance</li>
          <li>Chain-of-Title Confirmation Letter</li>
        </ul>

        <p>The website launch next week will feature consumer e-commerce for AmbientConnect X1 (e.g., waitlist and pre-orders post-FCC approval) and an investor portal with due diligence resources for AmbientCharge X1.</p>

        <h3>About Ambient Energy AI</h3>
        <p>Ambient Energy AI develops AI-driven wireless power solutions for a battery-free future. With AmbientCharge X1 and AmbientConnect X1, the company targets consumer and enterprise markets, backed by verified IP and corporate transparency.</p>

        <p>For media inquiries, contact: <a href="mailto:press@ambient-energy.ai">press@ambient-energy.ai</a></p>
      `
    },
    {
      id: 2,
      category: "announcements",
      title: "Ambient Energy AI Partners with NVIDIA for AI-Powered Energy Optimization",
      subtitle: "Leveraging NVIDIA AI Enterprise Platform to Enhance Wireless Power Management",
      excerpt: "Ambient Energy AI announces strategic collaboration with NVIDIA to integrate advanced AI capabilities into the AmbientSense AI platform, enabling real-time energy optimization and predictive power management at scale.",
      author: "Robert Smith, CEO",
      date: "November 1, 2025",
      slug: "nvidia-partnership",
      fullContent: `
        <p><strong>Lewes, DE – November 1, 2025</strong> – Ambient Energy AI Inc. today announced a strategic partnership with NVIDIA to integrate NVIDIA's AI Enterprise platform into the AmbientSense AI orchestration layer, enabling unprecedented real-time optimization of wireless power delivery networks.</p>

        <p>This collaboration will leverage NVIDIA's advanced AI and GPU acceleration technologies to enhance the predictive capabilities of the AmbientSense AI platform, which manages multi-spectrum energy harvesting from RF, 5G, satellite, and solar sources.</p>

        <blockquote>"Partnering with NVIDIA allows us to push the boundaries of what's possible in AI-orchestrated energy management. Their platform enables us to process massive amounts of environmental data in real-time, optimizing power delivery with 10-20% efficiency gains over traditional systems."</blockquote>
        <p>— Robert Smith, Founder and CEO of Ambient Energy AI</p>

        <h3>Key Benefits of the Partnership:</h3>
        <ul>
          <li><strong>Enhanced AI Orchestration:</strong> NVIDIA AI Enterprise powers real-time predictive load balancing and fault recovery</li>
          <li><strong>Scalable Infrastructure:</strong> GPU-accelerated processing enables management of millions of connected devices</li>
          <li><strong>Advanced Analytics:</strong> Deep learning models optimize energy capture patterns across diverse environments</li>
          <li><strong>Edge Computing:</strong> NVIDIA Jetson integration for low-latency decision making at the edge</li>
        </ul>

        <p>The integration will be deployed across both <strong>AmbientCharge X1</strong> enterprise platforms and <strong>AmbientConnect X1</strong> consumer devices, ensuring consistent performance and reliability across the product ecosystem.</p>

        <h3>Technical Implementation:</h3>
        <p>The partnership leverages NVIDIA's AI Enterprise software suite, including TensorRT for optimized inference, NVIDIA Triton Inference Server for scalable deployment, and NVIDIA CUDA for accelerated computing. This technology stack enables the AmbientSense AI platform to process complex energy patterns and make split-second optimization decisions.</p>

        <h3>About NVIDIA:</h3>
        <p>NVIDIA is the world leader in accelerated computing and AI. The company's platforms power breakthrough innovations in artificial intelligence, high performance computing, gaming, creative design, autonomous vehicles, and robotics.</p>

        <h3>About Ambient Energy AI:</h3>
        <p>Ambient Energy AI develops AI-driven wireless power solutions for a battery-free future. With AmbientCharge X1 and AmbientConnect X1, the company targets consumer and enterprise markets, backed by verified IP and corporate transparency.</p>

        <p>For media inquiries, contact: <a href="mailto:press@ambient-energy.ai">press@ambient-energy.ai</a></p>
      `
    },
    {
      id: 3,
      category: "announcements",
      title: "Google Cloud Partnership Announcement",
      excerpt: "We're excited to announce our strategic partnership with Google Cloud to revolutionize wireless power infrastructure.",
      author: "Ambient Energy AI Team",
      date: "October 17, 2025",
      slug: "google-cloud-partnership",
    },
    {
      id: 4,
      category: "announcements",
      title: "AmbientCharge X1 Enterprise Launch",
      excerpt: "Introducing AmbientCharge X1 Enterprise - our licensed platform for critical infrastructure power management.",
      author: "Product Team",
      date: "October 15, 2025",
      slug: "powercoin-x1-launch",
    },
    {
      id: 5,
      category: "announcements",
      title: "AmbientConnect X1 Pre-Orders Now Open",
      excerpt: "Join the revolution in off-grid connectivity and wireless power. Pre-order your AmbientConnect X1 today.",
      author: "Sales Team",
      date: "October 10, 2025",
      slug: "ambientcharge-preorders",
    },
  ];

  const filteredPosts = selectedCategory === "all" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen relative">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      {/* Grid overlay */}
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>
      
      <div className="relative">
        <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Company Blog</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest news, announcements, and insights from Ambient Energy AI
          </p>
        </div>

        {/* Featured Technology Preview Banner */}
        <div className="max-w-7xl mx-auto mb-16 animate-fade-in">
          <div className="bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border-2 border-primary/30 rounded-3xl p-8 md:p-12 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full mb-4">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary uppercase tracking-wider">Featured Technology</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                  End Battery Anxiety Forever
                </h2>
                <p className="text-lg text-slate-300 mb-6">
                  Discover the revolutionary wireless power technology that's changing how we think about energy. See how Ambient Energy AI is building the future of continuous, sustainable power.
                </p>
                <Button 
                  onClick={() => setShowTechPreview(!showTechPreview)}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white group"
                >
                  {showTechPreview ? 'Hide' : 'Click Here to See'} Technology Preview
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div className="w-full md:w-80 lg:w-96">
                <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 shadow-[0_0_40px_rgba(0,191,255,0.3)]">
                  <video 
                    className="w-full h-auto"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                  >
                    <source src="https://storage.googleapis.com/ambient-energy/Blog/New%20AmbientCharge_X1.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>

            {/* Expandable Technology Preview */}
            {showTechPreview && (
              <div className="mt-8 pt-8 border-t border-primary/20 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-primary/20">
                    <h3 className="text-xl font-bold text-white mb-3">How It Works</h3>
                    <p className="text-slate-300 mb-4">
                      Our patented AmbientCharge technology harvests ambient RF energy from the environment and converts it into usable power for your devices. No more cables, no more battery anxiety.
                    </p>
                    <video 
                      className="w-full rounded-lg border border-primary/20"
                      autoPlay
                      loop
                      muted
                      playsInline
                    >
                      <source src="/wireless-power-demo.mp4" type="video/mp4" />
                    </video>
                  </div>
                  <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-primary/20">
                    <h3 className="text-xl font-bold text-white mb-3">Real-World Applications</h3>
                    <p className="text-slate-300 mb-4">
                      From IoT sensors to medical devices, our technology powers the future of connected devices with continuous, sustainable energy.
                    </p>
                    <video 
                      className="w-full rounded-lg border border-primary/20"
                      autoPlay
                      loop
                      muted
                      playsInline
                    >
                      <source src="/ambientcharge-x1-demo.mp4" type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            className="rounded-full"
          >
            All Posts
          </Button>
          <Button
            variant={selectedCategory === "announcements" ? "default" : "outline"}
            onClick={() => setSelectedCategory("announcements")}
            className="rounded-full"
          >
            Announcements
          </Button>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredPosts.map((post, index) => (
            <article
              key={post.id}
              className="bg-card border-2 border-border rounded-2xl overflow-hidden hover:border-primary/60 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-muted-foreground mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                </div>
                
                <Button 
                  variant="ghost" 
                  className="w-full group-hover:bg-primary/10 group-hover:text-primary transition-all"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Announcements Section */}
        <div id="announcements" className="mt-20 max-w-5xl mx-auto">
          <div className="bg-card border-2 border-border rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
              Latest Announcements
            </h2>
            
            <div className="space-y-6">
              {blogPosts
                .filter(post => post.category === "announcements")
                .map((post, index) => (
                  <div
                    key={post.id}
                    className="bg-secondary/30 border-2 border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2 text-foreground">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground mb-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {post.author}
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" className="md:shrink-0">
                        Read Full Article
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>

        <Footer />
      </div>
    </div>
  );
};

export default Blog;