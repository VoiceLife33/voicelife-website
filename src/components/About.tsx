import robertiAvatar from "@/assets/roberti-avatar.jpg";
import shankerAvatar from "@/assets/shanker-avatar.jpg";
import markAvatar from "@/assets/mark-avatar.jpg";
import ridhaAvatar from "@/assets/ridha-avatar.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Website <span className="text-primary">Now Live</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We are pleased to announce that the AEAI website is now available and operational.
            </p>
          </div>

          <div className="bg-secondary/30 rounded-xl p-8 md:p-10 border-2 border-border mb-8">
            <p className="text-foreground mb-6 leading-relaxed">
              While we still have some work to complete, the site is already a valuable resource providing a great deal of information and data. You can currently find:
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-primary text-xl font-bold mt-1 flex-shrink-0">1.</div>
                <div>
                  <p className="text-foreground">
                    <strong>Details on our products</strong>, including AmbientCharge X1 (Power), AmbientConnect X1 (Power and Connectivity), and AmbientSense AI (AI).
                  </p>
                  <p className="text-muted-foreground mt-2 text-sm">
                    It's important to note that our day and night solar panels, EV PowerWrap, etc., are still products in our portfolio.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-primary text-xl font-bold mt-1 flex-shrink-0">2.</div>
                <p className="text-foreground">
                  <strong>Information regarding our showcase and demo programs.</strong>
                </p>
              </div>

              <div className="flex gap-4">
                <div className="text-primary text-xl font-bold mt-1 flex-shrink-0">3.</div>
                <p className="text-foreground">
                  <strong>The Investor area</strong>, which includes our data room, documentation, and other relevant files.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="text-primary text-xl font-bold mt-1 flex-shrink-0">4.</div>
                <p className="text-foreground">
                  <strong>The Pre-Order area</strong> – 200 units of our Founder's edition.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="text-primary text-xl font-bold mt-1 flex-shrink-0">5.</div>
                <p className="text-foreground">
                  <strong>Preliminary guidelines</strong> concerning forecasts, delivery schedules, our "IPO," and related topics. Please remember that Robert is being intentionally conservative ("understate") with deadlines and projections to ensure we follow all legal guidelines.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-muted-foreground italic">
                The website remains a work in progress, and we will be adding more content soon.
              </p>
            </div>
          </div>

          <div className="bg-primary/10 rounded-xl p-8 border-2 border-primary">
            <h3 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-3">
              <span className="text-primary">📢</span>
              Call to Action
            </h3>
            <p className="text-foreground leading-relaxed">
              <strong>Mark</strong>, please check technical intel (website) {'=>'} it will allow us to move forward on <strong>SOCOM/US Army/DoD/Air Force</strong> {'=>'} since they have requirements on our solutions - as we already discussed (funding, etc) {'=>'} I will call you (but please – check).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
