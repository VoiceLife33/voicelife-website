import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CoreTechnology = () => {
  return (
    <div className="min-h-screen text-slate-100">
      {/* Hero Section */}
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              Adaptive Antenna & AI Frequency Control
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Ambient Energy AI's patented antenna platform turns existing satellite
              and cellular infrastructure into a wireless power source. Our
              Ku/Ka-band phased arrays and reflector antennas harvest ambient RF
              energy from LEO satellites and tower infrastructure while maintaining
              high-performance connectivity.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              What makes this system unique is the AI that controls <span className="font-semibold">when</span>{" "}
              and <span className="font-semibold">how</span> each antenna uses the spectrum. Embedded controllers
              and timing devices continuously decide which frequencies to listen to,
              when to harvest energy, and when to prioritize data — all in real
              time and all within regulatory constraints.
            </p>
            <p className="mt-4 text-slate-400 text-sm">
              This architecture is protected by a granted Ambient Energy AI patent
              that covers timing-controlled terahertz/RF antennas, rectifiers, and
              processing logic for intelligent wireless power transfer.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-200">
              <span className="rounded-full border border-emerald-500/50 bg-emerald-500/10 px-3 py-1">
                AI-orchestrated frequency control
              </span>
              <span className="rounded-full border border-emerald-500/50 bg-emerald-500/10 px-3 py-1">
                Ku/Ka multi-band phased arrays
              </span>
              <span className="rounded-full border border-sky-500/50 bg-sky-500/10 px-3 py-1">
                Passive RF energy harvesting
              </span>
              <span className="rounded-full border border-fuchsia-500/50 bg-fuchsia-500/10 px-3 py-1">
                FCC Part 15/18 receive-only
              </span>
            </div>
          </div>

          <Card className="space-y-4 bg-slate-900/60 backdrop-blur-sm border-slate-700/50 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Antenna Stack at a Glance
            </h2>
            <ul className="space-y-3 text-sm text-slate-100">
              <li>• High-gain Ku/Ka-band arrays steer beams to passing LEO satellites.</li>
              <li>• AI timing control decides when each band is used for data vs. power.</li>
              <li>• Dual parabolic cylindrical reflectors create multiple satellite beams without moving parts.</li>
              <li>• Integrated rectenna front-ends convert RF into supplemental DC power.</li>
              <li>• Passive repeater options extend coverage into vehicles and blocked areas.</li>
            </ul>
          </Card>
        </div>
      </div>

      {/* How it Works Section */}
      <div className="border-y border-slate-700/50 bg-slate-900/30 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            How the AmbientCharge™ Antennas & AI Work Together
          </h2>
          <p className="mt-3 max-w-3xl text-slate-300">
            AmbientCharge™ X1 combines three subsystems — handset-grade phased arrays,
            dual reflector modules, and AI-controlled RF harvesters — into a unified
            architecture. The antennas capture satellite and cellular RF energy, while
            the AI decides which frequencies to use, how long to listen, and when to
            hand off between data and power.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* Handset Phased Arrays */}
            <Card className="bg-slate-900/60 backdrop-blur-sm border-slate-700/50 p-5">
              <h3 className="text-sm font-semibold text-emerald-300 uppercase tracking-[0.18em]">
                1. Handset Phased-Array Rails
              </h3>
              <p className="mt-3 text-sm text-slate-200">
                Slim phased-array antennas in the device rails steer directional
                Ku/Ka beams toward LEO satellites. The array reshapes its pattern
                in real time to track moving satellites and place nulls on
                interference, preserving link quality while capturing more RF energy.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                A reinforcement-learning controller adjusts beam direction and gain
                based on live telemetry, maximizing both connectivity and harvested
                power per session.
              </p>
            </Card>

            {/* Dual Reflectors */}
            <Card className="bg-slate-900/60 backdrop-blur-sm border-slate-700/50 p-5">
              <h3 className="text-sm font-semibold text-sky-300 uppercase tracking-[0.18em]">
                2. Dual Parabolic Reflector Modules
              </h3>
              <p className="mt-3 text-sm text-slate-200">
                For higher-performance use cases, dual parabolic cylindrical
                reflectors concentrate RF energy into multiple beams at once,
                achieving effective gains above 30 dBi. Horizontal and vertical
                sectorization doubles capacity and boosts resilience in complex
                propagation environments.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                The design delivers multi-beam coverage without mechanical gimbals,
                cutting complexity and improving reliability in field deployments.
              </p>
            </Card>

            {/* Rectenna and Harvesting */}
            <Card className="bg-slate-900/60 backdrop-blur-sm border-slate-700/50 p-5">
              <h3 className="text-sm font-semibold text-fuchsia-300 uppercase tracking-[0.18em]">
                3. Rectenna & AI Harvesting Front-End
              </h3>
              <p className="mt-3 text-sm text-slate-200">
                A wide-band rectenna front-end, impedance-matching network, and
                timing device convert incident RF into DC with high efficiency under
                realistic field conditions. The AI chooses optimal windows in the
                satellite and tower schedules to harvest power without degrading
                the communication link.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                The harvested power feeds a dedicated DC path into the device power
                system, adding supplemental milliwatts without impacting core modem
                performance.
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Key Innovations & Specs */}
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Innovations */}
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Key Antenna & AI Innovations
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-200">
              <li>
                <span className="font-semibold text-emerald-300">AI-driven frequency orchestration.</span>{" "}
                A dedicated controller and timing device coordinate when antennas
                transmit or harvest in each band, learning which time slots maximize
                harvested power while staying inside regulatory and handset constraints.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Dual-source harvesting.</span>{" "}
                Captures RF energy from both satellite downlink data streams and
                ubiquitous cellular tower emissions, maximizing availability across
                urban and remote environments.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Ku/Ka multi-band coverage.</span>{" "}
                Supports major LEO constellations with Ku-band (≈10.7–12.7 GHz) and
                Ka-band (≈17.7–22.7 GHz) operation, while maintaining compatibility
                with iPhone-class satellite features.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">High-gain, low-profile design.</span>{" "}
                Compact antennas deliver &gt;30 dBi effective gain in reflector
                configurations, with form factors suitable for mobile accessories
                and rooftop nodes.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Passive, receive-only operation.</span>{" "}
                The system operates as a receive-only ambient harvesting architecture,
                with no dedicated RF power transmission hardware or special beaming
                approvals required.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Passive repeater options.</span>{" "}
                Through-glass and vehicle-mounted repeaters use paired patches and
                reflector modules to pull signals into blocked environments while
                still harvesting RF energy from the satellite link.
              </li>
            </ul>
          </div>

          {/* Real-world Deployment */}
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Patent-Backed, Real-World Ready
            </h2>
            <p className="mt-4 text-slate-300">
              The antenna and timing architecture is designed directly from our
              granted patent for intelligent terahertz/RF energy transfer. It brings
              lab-grade ideas — timing-controlled antennas, rectifiers, and
              processing logic — into accessory-class hardware that can ship at
              scale.
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-200">
              <Card className="bg-slate-900/60 backdrop-blur-sm border-slate-700/50 p-4">
                <h3 className="text-sm font-semibold text-sky-300">
                  Smartphone Satellite Connectivity
                </h3>
                <p className="mt-2">
                  Tuned RF front-ends maintain stable operation across a wide input
                  range typical of satellite-received power levels, delivering a
                  regulated DC output back into the phone while preserving link
                  reliability.
                </p>
              </Card>
              <Card className="bg-slate-900/60 backdrop-blur-sm border-slate-700/50 p-4">
                <h3 className="text-sm font-semibold text-sky-300">
                  Vehicles, Buildings & Blocked Areas
                </h3>
                <p className="mt-2">
                  Passive repeaters bridge signals through glass and structural
                  materials, reducing dead zones in cars, cabins, and dense urban
                  canyons without active RF transmission.
                </p>
              </Card>
              <Card className="bg-slate-900/60 backdrop-blur-sm border-slate-700/50 p-4">
                <h3 className="text-sm font-semibold text-sky-300">
                  Field-Ready Performance
                </h3>
                <p className="mt-2">
                  Simulations and early lab testing indicate 5–15 mW supplemental
                  power and significant battery-life extension when satellite
                  harvesting is combined with cellular ambient RF — all from a
                  ruggedized, accessory-class form factor.
                </p>
              </Card>
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <Card className="mt-12 border-emerald-500/40 bg-emerald-500/5 backdrop-blur-sm px-6 py-6">
          <h2 className="text-lg font-semibold text-emerald-300">
            Antennas that think about frequency — not just power.
          </h2>
          <p className="mt-3 text-sm text-slate-100">
            By unifying phased-array antennas, reflector modules, and AI-controlled
            frequency and timing into a single, patented architecture, Ambient
            Energy AI turns every satellite session into an opportunity to deliver
            both data and power — laying the groundwork for truly autonomous mobile
            devices.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default CoreTechnology;
