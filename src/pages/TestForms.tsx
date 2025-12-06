import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Mail, FileText, Calendar, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const TestForms = () => {
  const forms = [
    {
      title: "Waitlist Signup",
      description: "Test the waitlist signup form",
      icon: Users,
      path: "/waitlist",
      recipients: ["roberts@ambient-energy.ai", "cristianoc@ambient-energy.ai"],
    },
    {
      title: "Request Demo",
      description: "Test the demo request form",
      icon: Calendar,
      path: "/request-demo",
      recipients: ["roberts@ambient-energy.ai", "cristianoc@ambient-energy.ai"],
    },
    {
      title: "Book Technical Review",
      description: "Test the technical review booking form",
      icon: FileText,
      path: "/book-technical-review",
      recipients: ["roberts@ambient-energy.ai", "cristianoc@ambient-energy.ai"],
    },
    {
      title: "Request Licensing Kit",
      description: "Test the licensing kit request form",
      icon: Mail,
      path: "/request-licensing-kit",
      recipients: ["roberts@ambient-energy.ai", "cristianoc@ambient-energy.ai"],
    },
    {
      title: "Request Investor Access",
      description: "Test the investor access request form",
      icon: FileText,
      path: "/request-investor-access",
      recipients: ["roberts@ambient-energy.ai", "cristianoc@ambient-energy.ai"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>Test Forms - Ambient Energy AI</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Form Testing Dashboard</h1>
            <p className="text-slate-400">Test all contact forms and their email notifications</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {forms.map((form) => {
              const Icon = form.icon;
              return (
                <Card key={form.path} className="bg-slate-900/50 border-slate-800">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/20 rounded-lg">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl text-white">{form.title}</CardTitle>
                    </div>
                    <CardDescription className="text-slate-400">
                      {form.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-slate-500">
                        <span className="font-medium text-slate-400">Notification emails:</span>
                        <div className="mt-2 space-y-1">
                          {form.recipients.map((recipient) => (
                            <code key={recipient} className="text-xs bg-slate-800 px-2 py-1 rounded block">
                              {recipient}
                            </code>
                          ))}
                        </div>
                      </div>
                      <Link to={form.path}>
                        <Button className="w-full">
                          Test Form
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 p-6 bg-slate-900/50 border border-slate-800 rounded-lg">
            <h2 className="text-lg font-semibold text-white mb-3">Testing Instructions</h2>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>• Click on any form to navigate to its page</li>
              <li>• Fill out the form with test data</li>
              <li>• Submit and check both notification and confirmation emails</li>
              <li>• Verify emails are sent to the correct recipients</li>
              <li>• Check that confirmation emails are sent to the submitter</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TestForms;
