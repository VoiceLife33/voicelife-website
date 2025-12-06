import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import ambientLogo from "@/assets/ambient-logo.jpg";
import { CartDrawer } from "@/components/CartDrawer";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isMobileCompanyOpen, setIsMobileCompanyOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const companyDropdownRef = useRef<HTMLDivElement>(null);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navigateToPage = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
    setIsCompanyOpen(false);
    setIsMobileCompanyOpen(false);
    setIsSolutionsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (companyDropdownRef.current && !companyDropdownRef.current.contains(event.target as Node)) {
        setIsCompanyOpen(false);
      }
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isCompanyActive = ['/about', '/partnership', '/news', '/blog'].includes(location.pathname) || location.pathname === '/blog/announcements';

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-b border-primary/20 shadow-lg shadow-primary/5">
      <div className="container mx-auto px-3 sm:px-4 py-2 sm:py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer group transition-all duration-300 hover:scale-125" onClick={() => navigateToPage("/")}>
              <img 
                src={ambientLogo} 
                alt="Ambient Energy AI" 
                className="h-16 sm:h-20 w-auto object-contain transition-all duration-500"
                style={{
                  filter: 'drop-shadow(0 0 40px rgba(14, 165, 233, 0.8)) drop-shadow(0 0 60px rgba(14, 165, 233, 0.6))',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 0 50px rgba(14, 165, 233, 1)) drop-shadow(0 0 80px rgba(14, 165, 233, 0.9)) drop-shadow(0 0 100px rgba(14, 165, 233, 0.7))';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 0 40px rgba(14, 165, 233, 0.8)) drop-shadow(0 0 60px rgba(14, 165, 233, 0.6))';
                }}
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2 ml-4 xl:ml-16 bg-gradient-to-r from-card/60 via-card/50 to-card/60 backdrop-blur-md rounded-full px-3 xl:px-4 py-2 border border-primary/20 shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 transition-all duration-500">
            <button
              onClick={() => navigateToPage("/")}
              className={`relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-300 group overflow-hidden ${
                location.pathname === '/'
                  ? 'text-primary-foreground bg-gradient-to-r from-primary via-primary to-primary/90 shadow-lg shadow-primary/40 scale-105' 
                  : 'text-foreground hover:text-primary hover:bg-primary/10 hover:scale-105 hover:shadow-md hover:shadow-primary/20'
              }`}
            >
              <span className="relative z-10">Home</span>
              {location.pathname !== '/' && (
                <>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-primary -translate-x-1/2 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
                </>
              )}
            </button>

            {/* Services Mega Menu Dropdown */}
            <div className="relative" ref={servicesDropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-300 group overflow-hidden flex items-center gap-1 ${
                  'text-foreground hover:text-primary hover:bg-primary/10 hover:scale-105 hover:shadow-md hover:shadow-primary/20'
                }`}
              >
                <span className="relative z-10">SuperAGI Services</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-primary -translate-x-1/2 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] bg-[#0a1628] rounded-xl border border-primary/30 shadow-2xl shadow-black/50 p-6 z-[100] animate-fade-in">
                  <div className="grid grid-cols-3 gap-8">
                    {/* Advanced SuperAGI Tech Column - FIRST */}
                    <div>
                      <h3 className="font-bold text-white mb-3 text-sm border-b border-primary/20 pb-2">Advanced SuperAGI Tech</h3>
                      <div className="space-y-2">
                        <button onClick={() => navigateToPage("/services/artificial-intelligence")} className="block w-full text-left text-sm text-gray-300 hover:text-primary py-1">Artificial Intelligence (AI)</button>
                        <button onClick={() => navigateToPage("/services/robotic-process-automation")} className="block w-full text-left text-sm text-gray-300 hover:text-primary py-1">Robotic Process Automation (RPA)</button>
                        <button onClick={() => navigateToPage("/services/internet-of-things")} className="block w-full text-left text-sm text-gray-300 hover:text-primary py-1">Internet of Things (IoT)</button>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Data Analysis & Visualization</span>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Data Engineering</span>
                        <button onClick={() => navigateToPage("/services/blockchain")} className="block w-full text-left text-sm text-gray-300 hover:text-primary py-1">Blockchain</button>
                      </div>
                    </div>
                    
                    {/* Software Development Column */}
                    <div>
                      <h3 className="font-bold text-white mb-3 text-sm border-b border-primary/20 pb-2">AI Software Development</h3>
                      <div className="space-y-2">
                        <button onClick={() => navigateToPage("/services/custom-software-development")} className="block w-full text-left text-sm text-gray-300 hover:text-primary transition-colors duration-200 py-1">Custom AI Software Development</button>
                        <button onClick={() => navigateToPage("/services/software-development")} className="block w-full text-left text-sm text-gray-300 hover:text-primary transition-colors duration-200 py-1">AI Software Development</button>
                        <button onClick={() => navigateToPage("/services/mobile-application-development")} className="block w-full text-left text-sm text-gray-300 hover:text-primary transition-colors duration-200 py-1">AI Mobile Application Development</button>
                        <button onClick={() => navigateToPage("/services/cloud-application-development")} className="block w-full text-left text-sm text-gray-300 hover:text-primary transition-colors duration-200 py-1">AI Cloud Application Development</button>
                      </div>
                      
                      <h3 className="font-bold text-white mb-3 mt-6 text-sm border-b border-primary/20 pb-2">Advisory</h3>
                      <div className="space-y-2">
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Digital Transformation Services</span>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Digital Roadmap Consulting</span>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Business Technology Consulting</span>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Data Wrangling Services</span>
                      </div>
                    </div>
                    
                    {/* Infrastructure Column */}
                    <div>
                      <h3 className="font-bold text-white mb-3 text-sm border-b border-primary/20 pb-2">Infrastructure</h3>
                      <div className="space-y-2">
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Cloud Infrastructure</span>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Hybrid Infrastructure</span>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">DevOps</span>
                        <span className="block w-full text-left text-sm text-gray-500 py-1 cursor-not-allowed">Integration</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                navigate('/tech');
                setTimeout(() => {
                  document.getElementById('core-technology')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className={`relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-300 group overflow-hidden ${
                location.pathname === '/tech' 
                  ? 'text-primary-foreground bg-gradient-to-r from-primary via-primary to-primary/90 shadow-lg shadow-primary/40 scale-105' 
                  : 'text-foreground hover:text-primary hover:bg-primary/10 hover:scale-105 hover:shadow-md hover:shadow-primary/20'
              }`}
            >
              <span className="relative z-10">Technology</span>
              {location.pathname !== '/tech' && (
                <>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-primary -translate-x-1/2 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
                </>
              )}
            </button>

            <button
              onClick={() => navigateToPage("/products")}
              className={`relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-300 group overflow-hidden ${
                location.pathname === '/products'
                  ? 'text-primary-foreground bg-gradient-to-r from-primary via-primary to-primary/90 shadow-lg shadow-primary/40 scale-105' 
                  : 'text-foreground hover:text-primary hover:bg-primary/10 hover:scale-105 hover:shadow-md hover:shadow-primary/20'
              }`}
            >
              <span className="relative z-10">Products</span>
              {location.pathname !== '/products' && (
                <>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-primary -translate-x-1/2 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
                </>
              )}
            </button>

            <button
              onClick={() => navigateToPage("/developers")}
              className={`relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-300 group overflow-hidden ${
                location.pathname === '/developers'
                  ? 'text-primary-foreground bg-gradient-to-r from-primary via-primary to-primary/90 shadow-lg shadow-primary/40 scale-105' 
                  : 'text-foreground hover:text-primary hover:bg-primary/10 hover:scale-105 hover:shadow-md hover:shadow-primary/20'
              }`}
            >
              <span className="relative z-10">Developers</span>
              {location.pathname !== '/developers' && (
                <>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-primary -translate-x-1/2 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
                </>
              )}
            </button>

            {/* Company Dropdown */}
            <div className="relative" ref={companyDropdownRef}>
              <button
                onClick={() => setIsCompanyOpen(!isCompanyOpen)}
                className={`relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-300 group overflow-hidden flex items-center gap-1 ${
                  isCompanyActive
                    ? 'text-primary-foreground bg-gradient-to-r from-primary via-primary to-primary/90 shadow-lg shadow-primary/40 scale-105' 
                    : 'text-foreground hover:text-primary hover:bg-primary/10 hover:scale-105 hover:shadow-md hover:shadow-primary/20'
                }`}
              >
                <span className="relative z-10">Company</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isCompanyOpen ? 'rotate-180' : ''}`} />
                {!isCompanyActive && (
                  <>
                    <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                    <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-primary -translate-x-1/2 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
                  </>
                )}
              </button>
              
              {isCompanyOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-card/95 backdrop-blur-xl rounded-xl border border-primary/20 shadow-xl shadow-primary/10 py-2 z-50 animate-fade-in">
                  <button
                    onClick={() => navigateToPage("/about")}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-primary/10 hover:text-primary transition-all duration-200 ${
                      location.pathname === '/about' ? 'text-primary bg-primary/10' : 'text-foreground'
                    }`}
                  >
                    About Us
                  </button>
                  <button
                    onClick={() => navigateToPage("/partnership")}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-primary/10 hover:text-primary transition-all duration-200 ${
                      location.pathname === '/partnership' ? 'text-primary bg-primary/10' : 'text-foreground'
                    }`}
                  >
                    Partnerships
                  </button>
                  <div className="h-px bg-primary/10 my-1 mx-3"></div>
                  <button
                    onClick={() => navigateToPage("/news")}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-primary/10 hover:text-primary transition-all duration-200 ${
                      location.pathname === '/news' ? 'text-primary bg-primary/10' : 'text-foreground'
                    }`}
                  >
                    News & Press
                  </button>
                  <button
                    onClick={() => navigateToPage("/blog")}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-primary/10 hover:text-primary transition-all duration-200 ${
                      location.pathname === '/blog' || location.pathname === '/blog/announcements' ? 'text-primary bg-primary/10' : 'text-foreground'
                    }`}
                  >
                    Blog & Insights
                  </button>
                </div>
              )}
            </div>

            {/* Live Demo CTA Button */}
            <button
              onClick={() => navigateToPage("/live-demo")}
              className="relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300 group overflow-hidden ml-1"
            >
              <span className="relative z-10">Live Demo</span>
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></span>
            </button>

            {/* Investors CTA Button */}
            <button
              onClick={() => navigateToPage("/investor")}
              className="relative px-3 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm font-semibold bg-gradient-to-r from-primary via-primary to-primary/80 text-primary-foreground hover:shadow-2xl hover:shadow-primary/50 hover:scale-110 hover:-translate-y-0.5 transition-all duration-300 group overflow-hidden animate-pulse-subtle"
            >
              <span className="relative z-10 font-bold">INVESTORS</span>
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></span>
              <span className="absolute inset-0 rounded-full bg-primary/20 blur-xl group-hover:blur-2xl transition-all duration-300"></span>
            </button>

            <div className="ml-2">
              <CartDrawer />
            </div>
            
            {/* System Status Indicator */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 ml-2 cursor-pointer transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] hover:border-cyan-500/60 hover:bg-cyan-500/10 group">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse group-hover:bg-cyan-400"></div>
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-green-500 animate-ping group-hover:bg-cyan-400"></div>
              </div>
              <span className="text-xs font-medium text-green-500 group-hover:text-cyan-400 transition-colors duration-300">System Status: Operational</span>
            </div>
          </nav>

          {/* Mobile Menu Button and Cart */}
          <div className="flex items-center gap-2 lg:hidden">
            <CartDrawer />
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110 rounded-full min-h-[48px] min-w-[48px]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 flex flex-col gap-3 pb-4 animate-fade-in bg-card/95 backdrop-blur-lg rounded-2xl p-5 border border-primary/20 shadow-xl z-[100] max-h-[calc(100vh-120px)] overflow-y-auto">
            <button
              onClick={() => navigateToPage("/")}
              className={`text-left font-semibold text-base px-5 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] min-h-[52px] ${
                location.pathname === '/'
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                  : 'hover:bg-primary/10 hover:text-primary hover:translate-x-1'
              }`}
            >
              Home
            </button>

            {/* Mobile Services Expandable */}
            <div className="space-y-2">
              <button
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="w-full text-left font-semibold text-base px-5 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-between min-h-[52px] hover:bg-primary/10 hover:text-primary hover:translate-x-1"
              >
                SuperAGI Services
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileServicesOpen && (
                <div className="mt-2 ml-3 space-y-3 bg-background/50 rounded-lg p-3">
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-2">Advanced SuperAGI Tech</h4>
                    <div className="space-y-1.5 ml-2">
                      <button onClick={() => navigateToPage("/services/artificial-intelligence")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">Artificial Intelligence (AI)</button>
                      <button onClick={() => navigateToPage("/services/robotic-process-automation")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">Robotic Process Automation (RPA)</button>
                      <button onClick={() => navigateToPage("/services/internet-of-things")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">Internet of Things (IoT)</button>
                      <span className="block w-full text-left text-sm text-muted-foreground/50 py-1.5 cursor-not-allowed">Data Analysis & Visualization</span>
                      <span className="block w-full text-left text-sm text-muted-foreground/50 py-1.5 cursor-not-allowed">Data Engineering</span>
                      <button onClick={() => navigateToPage("/services/blockchain")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">Blockchain</button>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-2">AI Software Development</h4>
                    <div className="space-y-1.5 ml-2">
                      <button onClick={() => navigateToPage("/services/custom-software-development")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">Custom AI Software Development</button>
                      <button onClick={() => navigateToPage("/services/software-development")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">AI Software Development</button>
                      <button onClick={() => navigateToPage("/services/mobile-application-development")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">AI Mobile Application Development</button>
                      <button onClick={() => navigateToPage("/services/cloud-application-development")} className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-1.5">AI Cloud Application Development</button>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-2">Infrastructure</h4>
                    <div className="space-y-1.5 ml-2">
                      <span className="block w-full text-left text-sm text-muted-foreground/50 py-1.5 cursor-not-allowed">Cloud Infrastructure</span>
                      <span className="block w-full text-left text-sm text-muted-foreground/50 py-1.5 cursor-not-allowed">DevOps</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                navigate('/tech');
                setTimeout(() => {
                  document.getElementById('core-technology')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
                setIsMenuOpen(false);
              }}
              className={`text-left font-semibold text-base px-5 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] min-h-[52px] ${
                location.pathname === '/tech'
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                  : 'hover:bg-primary/10 hover:text-primary hover:translate-x-1'
              }`}
            >
              Technology
            </button>
            
            {/* Products Expandable */}
            <div className="space-y-2">
              <button
                onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                className={`w-full text-left font-semibold text-base px-5 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-between min-h-[52px] ${
                  location.pathname === '/products' || location.pathname === '/ambientconnect-x1' || location.pathname === '/ambientcharge-x1'
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                    : 'hover:bg-primary/10 hover:text-primary hover:translate-x-1'
                }`}
              >
                Products
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isSolutionsOpen ? 'rotate-180' : ''}`} />
              </button>
              {isSolutionsOpen && (
                <div className="mt-2 ml-3 space-y-1.5 bg-background/50 rounded-lg p-3">
                  <button
                    onClick={() => navigateToPage("/products")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    Product Portfolio
                  </button>
                  <button
                    onClick={() => navigateToPage("/ambientcharge-x1")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    AmbientCharge X1
                  </button>
                  <button
                    onClick={() => navigateToPage("/ambientconnect-x1")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    AmbientConnect X1
                  </button>
                  <button
                    onClick={() => navigateToPage("/ambientsense-ai")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    AmbientSense AI
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => navigateToPage("/developers")}
              className={`text-left font-semibold text-base px-5 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] min-h-[52px] ${
                location.pathname === '/developers'
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                  : 'hover:bg-primary/10 hover:text-primary hover:translate-x-1'
              }`}
            >
              Developers
            </button>

            {/* Company Expandable */}
            <div className="space-y-2">
              <button
                onClick={() => setIsMobileCompanyOpen(!isMobileCompanyOpen)}
                className={`w-full text-left font-semibold text-base px-5 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-between min-h-[52px] ${
                  isCompanyActive
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                    : 'hover:bg-primary/10 hover:text-primary hover:translate-x-1'
                }`}
              >
                Company
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMobileCompanyOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileCompanyOpen && (
                <div className="mt-2 ml-3 space-y-1.5 bg-background/50 rounded-lg p-3">
                  <button
                    onClick={() => navigateToPage("/about")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    About Us
                  </button>
                  <button
                    onClick={() => navigateToPage("/partnership")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    Partnerships
                  </button>
                  <button
                    onClick={() => navigateToPage("/news")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    News & Press
                  </button>
                  <button
                    onClick={() => navigateToPage("/blog")}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:translate-x-1 text-sm min-h-[44px]"
                  >
                    Blog & Insights
                  </button>
                </div>
              )}
            </div>

            {/* Live Demo CTA */}
            <button
              onClick={() => navigateToPage("/live-demo")}
              className="text-left font-bold text-base px-5 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-[1.02] transition-all duration-300 mt-2 min-h-[52px]"
            >
              Live Demo
            </button>
            
            <button
              onClick={() => navigateToPage("/investor")}
              className="text-left font-bold text-base px-5 py-4 rounded-xl bg-gradient-to-r from-primary via-primary to-primary/80 text-primary-foreground hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300 min-h-[52px] animate-pulse-subtle"
            >
              INVESTORS
            </button>

            {/* Mobile System Status Indicator */}
            <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30 mt-3">
              <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></div>
              </div>
              <span className="text-sm font-medium text-green-500">System Operational</span>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
