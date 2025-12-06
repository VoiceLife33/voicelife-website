import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Building2, ShieldCheck, Lock, FileText, BarChart3, Cpu, Layers, ExternalLink, Mail, Globe2, Shield, Landmark, Scale, AlertTriangle, FolderOpen, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ForwardLookingStatementDisclaimer, PartnerValidationDisclaimer } from "@/components/ComplianceDisclaimers";
import { supabase } from "@/integrations/supabase/client";
import { Session, User } from "@supabase/supabase-js";
import { dataRoomStructure } from "@/data/dataRoomStructure";
import RequestResearchAccessForm from "@/components/RequestResearchAccessForm";

/**
 * Ambient Energy AI — Investor Due Diligence Portal
 */

function ThesisCard({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card p-5 border-2 border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-primary/20 hover:scale-[1.02] cursor-pointer">
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-1">{icon}</div>
        <div>
          <h3 className="font-semibold text-foreground">{title}</h3>
          <div className="text-muted-foreground text-sm mt-2 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}

function ResourceRow({ doc, desc, cta }: { doc: string; desc: string; cta: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start py-4 border-b border-border">
      <div className="md:col-span-4 font-medium text-foreground flex items-center gap-2"><FileText className="h-4 w-4"/> {doc}</div>
      <div className="md:col-span-6 text-muted-foreground text-sm leading-relaxed">{desc}</div>
      <div className="md:col-span-2 flex md:justify-end">{cta}</div>
    </div>
  );
}

const Investor = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [researchAccessDialogOpen, setResearchAccessDialogOpen] = useState(false);
  const [selectedResearchCategory, setSelectedResearchCategory] = useState("");

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        // Check investor access when auth state changes
        if (session?.user) {
          setTimeout(() => {
            checkInvestorAccess(session.user.id);
          }, 0);
        } else {
          setHasAccess(false);
          setLoading(false);
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        checkInvestorAccess(session.user.id);
      } else {
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkInvestorAccess = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('investor_access')
        .select('accreditation_verified')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error checking investor access:', error);
        setHasAccess(false);
      } else {
        setHasAccess(data?.accreditation_verified || false);
      }
    } catch (error) {
      console.error('Error:', error);
      setHasAccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/investor-auth");
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const handleRequestResearchAccess = (categoryTitle: string) => {
    setSelectedResearchCategory(categoryTitle);
    setResearchAccessDialogOpen(true);
  };

  return (
    <div className="min-h-screen relative scroll-smooth">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10" style={{background: 'linear-gradient(to bottom, #0A1A2F 0%, #0F2442 50%, #D4EAFE 100%)'}}></div>
      {/* Grid overlay */}
      <div className="fixed inset-0 -z-[9]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }}></div>
      
      <div className="relative">
        <Header />
        
        {/* SECONDARY NAV - INVESTOR PORTAL */}
        <div className="sticky top-16 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-3">
            <nav className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <a href="#thesis" className="hover:text-foreground transition">Investment Thesis</a>
              <a href="#resources" className="hover:text-foreground transition">Due Diligence</a>
              <a href="#access" className="hover:text-foreground transition">Investor Access</a>
            </nav>
          </div>
        </div>

        <main className="pt-32">
          {/* HERO */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_70%_20%,rgba(56,189,248,0.12),transparent_60%),radial-gradient(50%_60%_at_30%_80%,rgba(56,189,248,0.08),transparent_60%)] pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-28">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
                  Investor Due Diligence Portal
                  <ShieldCheck className="h-4 w-4"/>
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Investing in the Core IP: <span className="text-primary">AmbientSense AI</span> Platform
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl">
                  The foundation for battery‑free enterprise autonomy. IP licensing model with verifiable technology performance, exploring future capital markets opportunities.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#resources" className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:bg-primary/90 transition shadow-lg shadow-primary/30">
                    <FileText className="h-4 w-4"/>
                    Preview White Paper
                  </a>
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      console.log("Partner With Us button clicked!");
                      navigate("/partnership");
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-secondary ring-1 ring-border px-5 py-3 text-sm font-semibold hover:bg-secondary/80 transition cursor-pointer"
                  >
                    <Layers className="h-4 w-4"/>
                    Partner With Us
                  </button>
                </div>
                <div className="flex items-center gap-6 pt-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2"><Lock className="h-4 w-4"/> Reg D & Reg S access</div>
                  <div className="flex items-center gap-2"><Building2 className="h-4 w-4"/> Evaluating public markets path</div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-tr from-primary/30 to-accent/30 blur-xl rounded-3xl"/>
                  <div className="relative rounded-3xl border border-border bg-card/60 p-6 shadow-2xl">
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {k:"IP Dominance", v:"3 Core Patents + 50+ Filings"},
                        {k:"TAM", v:"Multi-Billion B2B Opportunity"},
                        {k:"Model", v:"High-Margin IP Licensing"},
                        {k:"Pipeline", v:"Enterprise Partnerships"},
                        {k:"Regulatory", v:"FCC / CE / ITU Guidance"},
                        {k:"Collaborations", v:"Strategic Pilot Initiatives"},
                      ].map((item)=> (
                        <div key={item.k} className="rounded-xl bg-card border-2 border-border p-4 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 hover:scale-105 cursor-pointer">
                          <div className="text-xs text-muted-foreground uppercase tracking-wide">{item.k}</div>
                          <div className="font-semibold mt-1 text-foreground">{item.v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INVESTMENT THESIS */}
        <section id="thesis" className="mx-auto max-w-7xl px-6 py-16 lg:py-20 scroll-mt-32">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold">Investment Thesis: Why Ambient Energy AI is Ready for Scale</h2>
            <p className="text-muted-foreground mt-2 max-w-3xl">Four pillars underpin our scale thesis—IP Dominance & Moat, Regulatory & Ecosystem Focus, Massive TAM, and a High‑Margin Licensing Model.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ThesisCard title="IP Dominance & Moat" icon={<Lock className="h-5 w-5 text-primary"/>}>
              <p><span className="font-semibold">3 core patents & 50+ IP filings</span> (USPTO verified). Technical development supported by pilot initiatives with technology partners (subject to verification and ongoing due diligence). All IP owned by Ambient Energy AI Inc. (USPTO chain of title confirmed).</p>
            </ThesisCard>
            <ThesisCard title="Regulatory & Ecosystem" icon={<Shield className="h-5 w-5 text-primary"/>}>
              <p>Active engagement with <span className="font-semibold">regulatory bodies</span> including FCC/CE/ITU for coordinated power infrastructure. Exploring strategic partnerships with LEO/MEO satellite operators.</p>
            </ThesisCard>
            <ThesisCard title="Addressable Market" icon={<BarChart3 className="h-5 w-5 text-primary"/>}>
              <p>Targeting multi-billion dollar B2B licensing opportunity across Industrial IoT, Medical Devices, and Automotive sectors. Initial focus on <span className="font-semibold">professional communications</span> segment.</p>
            </ThesisCard>
            <ThesisCard title="Scalable Licensing Model" icon={<Cpu className="h-5 w-5 text-primary"/>}>
              <p>IP licensing model with projected high-margin economics and recurring royalty structure. Revenue targets subject to market adoption and partnership execution.</p>
            </ThesisCard>
          </div>
        </section>

        {/* IPO & GOVERNANCE */}
        <section className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-card p-6 border-2 border-border">
              <div className="flex items-center gap-3 mb-3">
                <Landmark className="h-5 w-5 text-primary"/>
                <h3 className="font-semibold">Capital Structure & Future Path</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">Seed funding strategy explores non‑dilutive capital opportunities from strategic partners, subject to negotiation and execution. Company is evaluating public market opportunities, though timing remains subject to market conditions and milestone achievement.</p>
            </div>
            <div className="rounded-2xl bg-card p-6 border-2 border-border">
              <div className="flex items-center gap-3 mb-3">
                <Scale className="h-5 w-5 text-primary"/>
                <h3 className="font-semibold">Governance & Compliance</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">Financial oversight by an executive team with prior experience in late-stage venture financing and public company processes to support potential future public‑market readiness.</p>
            </div>
            <div className="rounded-2xl bg-card p-6 border-2 border-border">
              <div className="flex items-center gap-3 mb-3">
                <Globe2 className="h-5 w-5 text-primary"/>
                <h3 className="font-semibold">Exit Strategy</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">Optionality for strategic acquisition; primary focus remains building the proprietary stack for a durable public company in <span className="font-semibold">Infrastructure / Energy Intelligence</span>.</p>
            </div>
          </div>
        </section>

        {/* RESOURCES */}
        <section id="resources" className="mx-auto max-w-7xl px-6 py-16 lg:py-20 scroll-mt-32">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Due Diligence Resources</h2>
            <p className="text-muted-foreground mt-2 max-w-3xl">Direct, categorized access to the most requested financial and technical documents.</p>
          </div>

          {/* INVESTOR ACCESS */}
          <div id="access" className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Investor Portal Access</h3>
            <p className="text-muted-foreground mb-6">
              {!user ? "Login required to access offering materials" : 
               !hasAccess ? "Your access request is pending review" :
               "Choose the appropriate path for your jurisdiction to view offering materials"}
            </p>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="mt-4 text-muted-foreground">Verifying access...</p>
              </div>
            ) : !user ? (
              <Alert className="bg-slate-900 border-slate-800">
                <Lock className="h-4 w-4" />
                <AlertDescription>
                  <p className="mb-4">Access to investor materials is restricted to verified accredited investors.</p>
                  <Button onClick={() => navigate("/request-investor-access")} className="bg-primary text-primary-foreground">
                    Request Access
                  </Button>
                </AlertDescription>
              </Alert>
            ) : !hasAccess ? (
              <Alert className="bg-amber-950/20 border-amber-900/30">
                <Lock className="h-4 w-4 text-amber-400" />
                <AlertDescription className="text-amber-100/80">
                  <p className="mb-4">Your investor access request is pending review. You'll receive an email once your accreditation is verified.</p>
                  <div className="flex gap-3">
                    <Button onClick={handleLogout} variant="outline" size="sm">
                      Logout
                    </Button>
                    <Button onClick={() => window.location.href = "mailto:info@ambient-energy.ai?subject=Investor%20Access%20Status"} variant="outline" size="sm">
                      Contact Support
                    </Button>
                  </div>
                </AlertDescription>
              </Alert>
            ) : (
              <>
                <div className="mb-4 flex justify-end">
                  <Button onClick={handleLogout} variant="outline" size="sm">
                    Logout
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-card p-6 border-2 border-border transition-all duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xl">🇺🇸</span>
                      <h3 className="font-semibold">US Investors</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">Access <span className="font-semibold">Reg D</span> offering materials and documentation for US‑based investors.</p>
                    <a href="https://regd.ambient-energy.ai/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all group-hover:shadow-xl group-hover:shadow-primary/40">
                      Investment Access Portal <ExternalLink className="h-4 w-4"/>
                    </a>
                  </div>
                  <div className="rounded-2xl bg-card p-6 border-2 border-border transition-all duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xl">🌍</span>
                      <h3 className="font-semibold">International Investors</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">Access <span className="font-semibold">Reg S</span> private placement memorandum for international investors.</p>
                    <a href="https://ppm.ambient-energy.ai/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all group-hover:shadow-xl group-hover:shadow-primary/40">
                      Investment Access Portal <ExternalLink className="h-4 w-4"/>
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="rounded-2xl overflow-hidden border-2 border-border">
            <div className="bg-secondary/30 px-6 py-4 text-sm font-semibold tracking-wide">Financial & Strategy</div>
            <div className="bg-card px-6">
              <ResourceRow
                doc="Investor Deck (Q4 2025)"
                desc="Comprehensive overview of market sizing, financial projections, and exit strategy."
                cta={<Button className="inline-flex items-center gap-2" onClick={() => navigate("/request-investor-access")}>Request Access <ExternalLink className="h-4 w-4"/></Button>}
              />
              <ResourceRow
                doc="Financial Model & Revenue Projections"
                desc="Projected revenue structure based on IP licensing model, including partnership pipeline analysis, royalty framework, and market penetration assumptions. All projections subject to execution risk."
                cta={<Button className="inline-flex items-center gap-2" onClick={() => navigate("/request-investor-access")}>Request Access <Mail className="h-4 w-4"/></Button>}
              />
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border-2 border-border mt-8">
            <div className="bg-secondary/30 px-6 py-4 text-sm font-semibold tracking-wide">Technology & IP</div>
            <div className="bg-card px-6">
              <ResourceRow
                doc="Technical White Paper (Full)"
                desc="Deep dive on AmbientSense AI architecture, conversion metrics, and cryptographic session logs."
                cta={<Button className="inline-flex items-center gap-2" onClick={() => navigate("/request-investor-access")}>Request Access <ExternalLink className="h-4 w-4"/></Button>}
              />
              <ResourceRow
                doc="IP Portfolio & Moat Analysis"
                desc="Abstract of 50+ IP filings (utility & design) highlighting defensive barriers and global coverage for core algorithms."
                cta={<Button className="inline-flex items-center gap-2" onClick={() => navigate("/request-investor-access")}>Request Access <Mail className="h-4 w-4"/></Button>}
              />
            </div>
          </div>

          {/* Peer Reviewed Research Studies */}
          <div className="rounded-2xl overflow-hidden border-2 border-primary/30 mt-8">
            <div className="bg-primary/10 px-6 py-4 flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-semibold tracking-wide">Peer Reviewed Research Studies</h3>
            </div>
            <div className="bg-card px-6 py-4">
              <p className="text-sm text-muted-foreground mb-6">
                Academic validation of our technology stack through published research in energy harvesting, AI optimization, quantum security, and next-generation wireless systems.
              </p>
              
              {/* Research Categories */}
              <div className="space-y-4">
                {dataRoomStructure[0]?.subfolders?.find(f => f.id === "00_vortex_03_tech")?.subfolders
                  ?.find(f => f.id === "00_vortex_03_tech_scientific")?.subfolders?.map((category) => {
                    const isExpanded = expandedCategories.has(category.id);
                    return (
                      <div key={category.id} className="border-l-2 border-primary/30 pl-4 py-2 hover:border-primary transition-colors">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <FolderOpen className="h-4 w-4 text-primary" />
                              <h4 className="font-semibold text-sm">{category.title}</h4>
                              <Badge variant="outline" className="text-xs">
                                {category.documents.length} papers
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">{category.description}</p>
                            
                            {/* Document List */}
                            <div className="space-y-1 ml-6">
                              {(isExpanded ? category.documents : category.documents.slice(0, 3)).map((doc) => (
                                <div key={doc.id} className="flex items-center gap-2 text-xs">
                                  <FileText className="h-3 w-3 text-muted-foreground" />
                                  {doc.url ? (
                                    <a 
                                      href={doc.url} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="hover:text-primary hover:underline transition-colors line-clamp-1 flex-1"
                                    >
                                      {doc.name}
                                    </a>
                                  ) : (
                                    <span className="text-muted-foreground line-clamp-1 flex-1">
                                      {doc.name}
                                    </span>
                                  )}
                                </div>
                              ))}
                              {!isExpanded && category.documents.length > 3 && (
                                <p className="text-xs text-muted-foreground ml-5">
                                  +{category.documents.length - 3} more papers
                                </p>
                              )}
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleRequestResearchAccess(category.title)}
                            className="shrink-0"
                          >
                            Request Access
                          </Button>
                        </div>
                      </div>
                    );
                  })}
              </div>

              <div className="mt-6 p-4 bg-secondary/20 rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Research Validation:</strong> Dr. Mohamed Sanad's 8 peer-reviewed publications are publicly accessible via the links above (click to view). Additional references across energy harvesting, AI/ML optimization, 5G/6G communications, quantum security, IoT/edge computing, satellite systems, and blockchain technologies are listed for reference. Click "Request Access" to request full access to papers in each category.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-7xl px-6 pb-20">
          <div className="rounded-2xl bg-card p-6 border-2 border-border">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Contact for Deal Discussions</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 text-muted-foreground">
                <p><span className="font-semibold text-foreground">Name:</span> Robert Smith</p>
                <p><span className="font-semibold text-foreground">Title:</span> President/CEO & Head of Strategy</p>
                <p className="flex items-center gap-2 mt-1"><Mail className="h-4 w-4"/> <a className="underline hover:no-underline text-primary" href="mailto:roberts@ambient-energy.ai">roberts@ambient-energy.ai</a></p>
                <p className="text-sm mt-3">Availability: upon request</p>
              </div>
              <div className="space-y-3">
                <a href="https://regd.ambient-energy.ai/" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold hover:bg-primary/90 shadow-lg shadow-primary/30 transition">
                  Get Started <ArrowRight className="h-4 w-4"/>
                </a>
                <a href="mailto:info@ambient-energy.ai" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-secondary ring-1 ring-border px-4 py-3 text-sm font-semibold hover:bg-secondary/80">
                  General Inquiries <Mail className="h-4 w-4"/>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-12">
          <div className="rounded-2xl border-4 border-amber-600/50 bg-gradient-to-br from-amber-950/40 to-red-950/40 p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-amber-400" />
              <h2 className="text-2xl md:text-3xl font-bold text-white">Required Legal & Regulatory Disclosures</h2>
            </div>
            <p className="text-amber-200/90 text-sm mb-6 font-semibold">
              All prospective investors must read and understand these disclosures before making any investment decisions.
            </p>
            <div className="space-y-4">
              <ForwardLookingStatementDisclaimer />
              <PartnerValidationDisclaimer />
            </div>
          </div>
        </section>
        </main>

        {/* CRITICAL SECURITIES DISCLAIMER */}
        <div className="bg-gradient-to-r from-red-950/90 via-red-900/90 to-red-950/90 backdrop-blur-md border-y-2 border-red-800/50 shadow-lg">
          <div className="mx-auto max-w-7xl px-6 py-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-red-100 leading-relaxed">
                  <strong className="text-red-200">IMPORTANT LEGAL NOTICE:</strong> This page is not an offer to sell or solicitation to buy securities. 
                  All statements regarding revenue projections, partnership arrangements, and public market opportunities are forward-looking and subject to material risks. 
                  Investment opportunities, if any, will only be made available to verified accredited investors through proper securities registration or exemption. 
                  Past pilot results do not guarantee future commercial success. <strong>See full legal disclaimers below.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Research Access Request Dialog */}
      <RequestResearchAccessForm 
        open={researchAccessDialogOpen}
        onOpenChange={setResearchAccessDialogOpen}
        categoryTitle={selectedResearchCategory}
      />
    </div>
  );
};

export default Investor;
