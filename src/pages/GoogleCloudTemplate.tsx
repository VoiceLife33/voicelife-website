import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";

const GoogleCloudTemplate = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const emailTemplate = `Subject: Technical Partnership Discussion - Ambient Energy AI Infrastructure Requirements

Dear Google Cloud Engineering Team,

I hope this email finds you well. I'm reaching out from Ambient Energy AI Inc. (formerly TeraNova Energy, Inc.) to discuss our technical partnership and infrastructure requirements as we scale our wireless power delivery platform.

## About Ambient Energy AI

We are developing revolutionary wireless power technology that enables continuous DC power delivery (3.33 - 4.48W) with 71.3% harvest efficiency. Our platform is built on Google Cloud's Apigee API Management to create a global wireless energy network with enterprise-grade security and scalability.

## Current Team Composition

**Engineering Team:**
- Core engineering team: 8-12 members
- Product development: 4 engineers focused on hardware integration
- Software/API development: 3-4 engineers working with Apigee
- Data science/ML: 2 engineers for power optimization algorithms
- DevOps/Infrastructure: 2 engineers managing cloud deployments

**Technical Leadership:**
- CTO overseeing technical architecture
- Lead Engineers for hardware and software integration
- Product Managers coordinating with engineering teams

## Infrastructure Requirements

**Current Needs:**
1. **API Management (Apigee):**
   - High-availability API gateway for device authentication
   - Real-time power monitoring and telemetry data processing
   - Secure device provisioning at scale (targeting 10,000+ devices initially)
   - Rate limiting and throttling for optimal resource management

2. **Compute Resources:**
   - Auto-scaling compute instances for power optimization algorithms
   - GPU instances for ML model training (power prediction and optimization)
   - Container orchestration (GKE) for microservices architecture

3. **Data Storage & Processing:**
   - Real-time telemetry data ingestion (BigQuery)
   - Time-series database for power delivery metrics
   - Secure storage for cryptographic power logs
   - Data retention policies compliant with enterprise requirements

4. **Security & Compliance:**
   - End-to-end encryption for device communication
   - IAM policies for multi-tenant access control
   - Compliance with SOC 2, ISO 27001 standards
   - Audit logging and monitoring

**Scaling Projections:**
- Year 1: 10,000 devices, 500 API calls/second
- Year 2: 100,000 devices, 5,000 API calls/second
- Year 3: 1M+ devices, 50,000+ API calls/second

## Support Requirements

**Technical Support Needs:**
1. **Architecture Review:**
   - Quarterly review of our cloud architecture with Google Cloud architects
   - Best practices consultation for Apigee API design
   - Performance optimization recommendations

2. **Integration Support:**
   - Technical assistance with advanced Apigee features
   - Support for implementing custom analytics
   - Guidance on multi-region deployment strategy

3. **Ongoing Support:**
   - Priority support tier for production issues
   - Regular performance monitoring and optimization sessions
   - Access to beta features and early access programs

4. **Training & Documentation:**
   - Training sessions for our engineering team on advanced Google Cloud features
   - Custom documentation for our specific use cases
   - Regular webinars on new features relevant to our infrastructure

## Partnership Objectives

We are committed to building a long-term partnership with Google Cloud as we scale our wireless power platform globally. Our goals include:
- Achieving 99.99% uptime for our power delivery network
- Processing millions of power transactions daily with sub-100ms latency
- Establishing Google Cloud as the reference architecture for energy IoT platforms
- Contributing to case studies and joint marketing initiatives

## Next Steps

I would appreciate the opportunity to schedule a technical deep-dive session to discuss:
1. Optimal architecture design for our scaling requirements
2. Pricing and support tier recommendations
3. Partnership opportunities and co-marketing initiatives
4. Timeline for infrastructure buildout phases

Would you be available for a call in the coming weeks? I'm happy to work around your schedule.

Thank you for your continued partnership and support. We're excited about the future we're building together.

Best regards,

[Your Name]
[Your Title]
Ambient Energy AI Inc.
[Your Email]
[Your Phone]

---
Legal Name: Ambient Energy AI Inc.
Former Name: TeraNova Energy, Inc.
Incorporated: Delaware, April 3, 2024 (File #3378793)
Website: [Your Website URL]`;

  const handleCopy = () => {
    navigator.clipboard.writeText(emailTemplate);
    setCopied(true);
    toast.success("Email template copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>Google Cloud Partnership Email Template - Ambient Energy AI</title>
        <meta name="description" content="Professional email template for Google Cloud engineers addressing team size, infrastructure needs, and support requirements." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Google Cloud Partnership
              <span className="block text-primary mt-2">Email Template</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional email template for communicating with Google Cloud engineers about technical partnership, infrastructure requirements, and support needs.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border-2 border-border rounded-xl p-8 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Email Template</h2>
              <Button onClick={handleCopy} variant="outline" className="gap-2">
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Template
                  </>
                )}
              </Button>
            </div>

            <div className="bg-background/50 border border-border rounded-lg p-6 overflow-x-auto">
              <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
                {emailTemplate}
              </pre>
            </div>
          </div>

          <div className="bg-primary/10 border-2 border-primary/30 rounded-xl p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Usage Instructions</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Copy the template using the button above</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Customize the bracketed fields [Your Name], [Your Title], etc.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Adjust team size numbers and infrastructure projections based on current data</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Update scaling projections to reflect your latest forecasts</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Add specific technical questions or requirements as needed</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GoogleCloudTemplate;
