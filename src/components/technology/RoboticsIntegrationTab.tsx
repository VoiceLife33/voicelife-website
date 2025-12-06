import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Battery, Map, Server, Shield, Factory, Cpu, Radio, Zap, TrendingUp } from "lucide-react";

const RoboticsIntegrationTab = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <Badge variant="outline" className="text-lg px-6 py-2">
          <Bot className="w-5 h-5 mr-2 inline" />
          Robotics Integration
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold">
          AI-Managed Energy + Sensing Layer for Autonomous Robots
        </h1>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
          It can plug in almost everywhere robots touch power, comms, or location—not just as "free trickle charge," 
          but as an AI-managed energy + sensing layer the robots reason about.
        </p>
      </section>

      {/* Section 1: Always-on Micro-Power */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <Battery className="w-8 h-8 text-primary" />
            Always-On Micro-Power for Robots & Their Ecosystem
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4 bg-card border-border hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Extending Robot Uptime</h3>
                <p className="text-muted-foreground mb-4">
                  AGVs, AMRs, drones, and humanoids are slaves to batteries and docking stations. 
                  Ambient energy + AI can continuously top up robots as they move through an area.
                </p>
                <div className="space-y-2">
                  <p className="text-sm font-medium">AI Capabilities:</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Choose routes that pass through "high-energy zones"</li>
                    <li>Schedule tasks so high-power jobs happen after a top-up</li>
                    <li>Decide when robots should pause under a gateway to hit safe buffer</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-medium mb-2">Where We Fit:</p>
              <p className="text-sm text-muted-foreground">
                <strong>Ambient Energy Gateway Antennas</strong> form the power field. 
                Robots have <strong>PowerCoin X1 modules</strong>. Our AI models learn a spatiotemporal 
                "energy map" and integrate it into fleet planning.
              </p>
            </div>
            <Badge variant="secondary" className="w-fit">
              <Cpu className="w-3 h-3 mr-1" />
              Energy-Aware Route Planner API
            </Badge>
          </Card>

          <Card className="p-6 space-y-4 bg-card border-border hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Radio className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Powering the Supporting Sensor Mesh</h3>
                <p className="text-muted-foreground mb-4">
                  Robotics isn't just the robot—it's also RFID/inventory tags, environmental sensors, 
                  and beacons used for localization.
                </p>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Sensor Applications:</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>RFID/inventory tags (batteryless or ultra-long-life)</li>
                    <li>Environmental sensors (temperature, vibration, traffic)</li>
                    <li>Beacons/markers for localization</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-medium mb-2">AI Controller Decides:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Duty cycles per sensor (who sleeps, who samples)</li>
                <li>Compression/sampling rates</li>
                <li>Which sensors feed which robotic workflows</li>
              </ul>
            </div>
            <Badge variant="secondary" className="w-fit">
              Use Case: Ambient-powered warehouse sensor mesh
            </Badge>
          </Card>
        </div>
      </section>

      {/* Section 2: Energy-Aware Planning */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <Cpu className="w-8 h-8 text-primary" />
            Energy-Aware Perception, Planning & Fleet Management
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4 bg-card border-border">
            <h3 className="text-xl font-semibold">Energy as a First-Class Variable</h3>
            <p className="text-muted-foreground">
              Add energy as a real-time constraint in the typical robot stack: 
              Perception → Localization → Planning → Control
            </p>
            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <p className="text-sm font-mono">
                "I have 28% battery, but I'm in a strong ambient field → safe to take a long path and grab an extra task."
              </p>
              <p className="text-sm font-mono">
                "Field is weak in this zone → stick to low-power perception until I cross a gateway hotspot."
              </p>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-medium mb-2">AI Models Estimate:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Instantaneous and predicted harvested power</li>
                <li>Safe power budget for compute & actuation</li>
              </ul>
            </div>
            <Badge variant="secondary" className="w-fit">
              <Zap className="w-3 h-3 mr-1" />
              Energy Budget Oracle API
            </Badge>
          </Card>

          <Card className="p-6 space-y-4 bg-card border-border">
            <h3 className="text-xl font-semibold">Fleet-Level Energy Orchestration</h3>
            <p className="text-muted-foreground">
              For a fleet of robots, prevent congestion and optimize energy allocation across the fleet.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <p className="text-sm">Prevent robots from trying to charge from the same gateway at once</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <p className="text-sm">Stagger high-power tasks across time and space</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <p className="text-sm">Allocate more harvested power to robots doing high-value tasks</p>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-medium mb-2">Fleet Manager AI:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Assigns energy "quotas" per robot</li>
                <li>Reroutes low-priority robots away from congested zones</li>
                <li>Decides which robots offload compute to cloud vs. edge mode</li>
              </ul>
            </div>
            <Badge variant="secondary" className="w-fit">
              Think: Kubernetes for watts + robots
            </Badge>
          </Card>
        </div>
      </section>

      {/* Section 3: Localization & Mapping */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <Map className="w-8 h-8 text-primary" />
            Localization, Mapping & 3D Awareness via Ambient Fields
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            PowerCoin X1 = energy + 3D location. That's gold for robotics in GPS-denied environments.
          </p>
        </div>

        <Card className="p-8 bg-gradient-to-br from-primary/5 to-background border-primary/20">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="p-3 bg-primary/10 rounded-lg w-fit">
                <Map className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Trilateration via Energy Beacons</h3>
              <p className="text-sm text-muted-foreground">
                Robots trilaterate position using multiple ambient energy beacons, especially useful indoors
              </p>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-primary/10 rounded-lg w-fit">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Obstacle Detection</h3>
              <p className="text-sm text-muted-foreground">
                Detect occlusions and obstacles by field disruptions in the energy signature
              </p>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-primary/10 rounded-lg w-fit">
                <Radio className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Enhanced SLAM</h3>
              <p className="text-sm text-muted-foreground">
                Combine with LIDAR/vision/odometry to improve SLAM in metal-dense or GPS-denied environments
              </p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border">
            <Badge variant="secondary" className="mb-3">
              <Cpu className="w-3 h-3 mr-1" />
              Ambient Field Mapping API
            </Badge>
            <p className="text-sm text-muted-foreground">
              Returns a continuously updated 3D field (energy + location + confidence) that robots use 
              as both a localization aid and a planning constraint.
            </p>
          </div>
        </Card>
      </section>

      {/* Section 4: Edge Compute */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <Server className="w-8 h-8 text-primary" />
            Edge Compute + Ambient Energy "Microgrids"
          </h2>
        </div>

        <Card className="p-6 space-y-6 bg-card border-border">
          <p className="text-muted-foreground">
            Robots increasingly run heavy AI models (vision, speech, planning). Place ambient-powered 
            micro-nodes near high-traffic zones where robots offload inference instead of hauling huge GPUs onboard.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Gateway as Dual-Purpose Infrastructure</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="w-4 h-4 text-primary" />
                  <span>Wireless charger for robots</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Server className="w-4 h-4 text-primary" />
                  <span>Edge AI host for compute offloading</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">AI Layer Decides</h3>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                <li>Where to run which model (onboard vs. gateway)</li>
                <li>Which nodes power up/down based on energy supply</li>
                <li>Load balancing vs. energy availability</li>
              </ul>
            </div>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm font-mono">
              "Run heavy vision segmentation at the north gateway; south gateway is in an energy low, keep it in low-power mode."
            </p>
          </div>
        </Card>
      </section>

      {/* Section 5: Safety & Resilience */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            Safety, Resilience & "Graceful Degradation"
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Robots in critical roles (hospitals, defense, infrastructure) should fail gracefully, not just die.
          </p>
        </div>

        <Card className="p-6 space-y-6 bg-card border-border">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Minimal Safety Functions on Ambient Power</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-primary mt-0.5" />
                  <span>Obstacle detection and emergency braking</span>
                </li>
                <li className="flex items-start gap-2">
                  <Radio className="w-4 h-4 text-primary mt-0.5" />
                  <span>Location beaconing ("I'm here and offline but safe")</span>
                </li>
                <li className="flex items-start gap-2">
                  <Battery className="w-4 h-4 text-primary mt-0.5" />
                  <span>Ultra-low-power safe mode operation</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">AI Policy Management</h3>
              <p className="text-sm text-muted-foreground">
                Ambient Energy AI provides the policy for which subsystems survive and for how long on harvested power alone:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Comms vs. sensors vs. motors priority</li>
                <li>Graceful degradation pathways</li>
                <li>Emergency protocols and failsafes</li>
              </ul>
            </div>
          </div>
          <div className="pt-4 border-t border-border">
            <Badge variant="secondary" className="mb-2">
              PowerCoin X1 as "Lifeboat" Power Module
            </Badge>
            <p className="text-sm text-muted-foreground">
              Keeps critical functions alive even when primary battery is exhausted
            </p>
          </div>
        </Card>
      </section>

      {/* Section 6: Concrete Verticals */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <Factory className="w-8 h-8 text-primary" />
            Concrete Verticals & Market Applications
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 space-y-4 bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg">
            <div className="p-3 bg-primary/10 rounded-lg w-fit">
              <Factory className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">AI-Powered Ambient Energy Grid for Warehouses</h3>
            <p className="text-sm text-muted-foreground">
              Ceiling/wall gateways + robot & tag modules for complete warehouse automation
            </p>
            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase">APIs Included:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">Energy-Aware Routing</Badge>
                <Badge variant="outline" className="text-xs">Fleet Energy Orchestrator</Badge>
                <Badge variant="outline" className="text-xs">Ambient Field Map</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4 bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg">
            <div className="p-3 bg-primary/10 rounded-lg w-fit">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Autonomous Agriculture Mesh</h3>
            <p className="text-sm text-muted-foreground">
              Field robots, stationary cameras, soil sensors, drones powered by ambient & solar
            </p>
            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase">Key Features:</p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>Day/night cycle optimization</li>
                <li>Harvest and data collection scheduling</li>
                <li>Energy availability prediction</li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 space-y-4 bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg">
            <div className="p-3 bg-primary/10 rounded-lg w-fit">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Humanoid & Cobots in Factories</h3>
            <p className="text-sm text-muted-foreground">
              Humanoids keep high-power actuators on battery, offload comms, sensing, and localization to ambient
            </p>
            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase">Integration Layer:</p>
              <p className="text-xs text-muted-foreground">
                AI layer sits between factory energy systems and the robot fleet for optimal coordination
              </p>
            </div>
          </Card>
        </div>

        <Card className="p-6 bg-primary/5 border-primary/20">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold">Ready to Explore Your Robotics Use Case?</h3>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Tell us which robotics niche you want to target (warehouses, factories, agriculture, drones, humanoids), 
              and we can provide a detailed product spec for an "Ambient Energy Robotics API suite" with 3-5 endpoints, 
              data schemas, and an investor-friendly story.
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
};

export default RoboticsIntegrationTab;