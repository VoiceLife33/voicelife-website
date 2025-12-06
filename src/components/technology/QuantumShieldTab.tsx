const QuantumShieldTab = () => {
  return (
    <section className="min-h-screen text-slate-100 py-8">
      {/* Hero */}
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
              QuantumShield Network
            </h1>
            <p className="mt-4 text-lg text-slate-300">
              QuantumShield is Ambient Energy AI's secure energy and data fabric — a
              patent-backed, AI-orchestrated network that protects every watt, packet,
              and IP asset moving across our wireless power ecosystem.
            </p>
            <p className="mt-5 text-slate-300">
              Built on our terahertz wireless power and satellite-linked energy delivery
              patents, combined with an AI-driven IP protection stack and blockchain
              enforcement layer, QuantumShield turns each rooftop, node, and device
              into part of a self-defending, audit-ready network.
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              At a Glance
            </h2>
            <ul className="space-y-3 text-sm text-slate-200">
              <li>• Terahertz + solar energy nodes with embedded sensing and compute</li>
              <li>• Immutable blockchain ledger for power, data, and IP events</li>
              <li>• AI threat detection monitoring global patents & publications 24/7</li>
              <li>• Smart contracts that automate access control, billing, and licensing</li>
              <li>• Designed for quantum-era security and regulatory-grade auditability</li>
            </ul>
          </div>
        </div>
      </div>

      {/* How it Works */}
      <div className="border-y border-slate-800 bg-slate-950/80">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            How the QuantumShield Network Works
          </h2>
          <p className="mt-3 max-w-3xl text-slate-300">
            QuantumShield spans from physical energy nodes all the way to AI and
            smart-contract enforcement in the cloud. It is implemented as three
            tightly-integrated layers.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* Layer 1 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <h3 className="text-sm font-semibold text-emerald-300 uppercase tracking-[0.18em]">
                Layer 1 – Energy & Sensing
              </h3>
              <p className="mt-3 text-sm text-slate-200">
                Rooftop and infrastructure nodes combine terahertz antennas, wave-
                conversion elements, and photovoltaic surfaces to harvest ambient RF
                and solar energy, while embedded sensors and local compute measure
                power flows, device identity, and environmental context.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Each node is built on our patented architecture, enabling safe wireless
                power delivery from ground infrastructure and satellites to registered
                receivers and mobile devices.
              </p>
            </div>

            {/* Layer 2 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <h3 className="text-sm font-semibold text-sky-300 uppercase tracking-[0.18em]">
                Layer 2 – QuantumShield Ledger
              </h3>
              <p className="mt-3 text-sm text-slate-200">
                All energy transactions, device events, and IP-relevant actions are
                written to a permissioned blockchain — creating immutable, time-stamped
                records of ownership, usage, and policy enforcement.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Smart contracts automatically govern who can draw power, under what
                tariff, and with which rights, while also handling licensing, revenue
                share, and node trust status across the network.
              </p>
            </div>

            {/* Layer 3 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <h3 className="text-sm font-semibold text-fuchsia-300 uppercase tracking-[0.18em]">
                Layer 3 – Atlas AI Defense
              </h3>
              <p className="mt-3 text-sm text-slate-200">
                Our Atlas AI engine continuously monitors global patent databases,
                network telemetry, and contract activity to detect
                anomalies, potential IP theft, and abusive behavior before it causes
                damage.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                When threats are detected, Atlas AI auto-generates evidence packages,
                triggers contract-based responses, and can initiate cease-and-desist
                workflows or node isolation in real time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities & Use Cases */}
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Capabilities */}
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Core Capabilities
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-200">
              <li>
                <span className="font-semibold text-emerald-300">Immutable energy & IP ledger.</span>
                {" "}Every energy transfer, device handshake, and IP-relevant event is
                cryptographically recorded, creating a permanent audit trail for
                regulators, partners, and courts.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Automated IP protection.</span>
                {" "}AI-driven watermarking, specification fingerprinting, and global
                publication monitoring detect copied designs, renamed antenna
                topologies, or derivative works — even when they are subtly modified.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Smart-contract enforcement.</span>
                {" "}Licensing terms, SLAs, revenue-share, and access controls are encoded
                as smart contracts, ensuring consistent enforcement without manual
                chasing or renegotiation.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Node trust & attestation.</span>
                {" "}Each power node is cryptographically identified and scored based on
                behavior, sensor inputs, and blockchain history, enabling the network to
                quarantine untrusted hardware or spoofed devices.
              </li>
              <li>
                <span className="font-semibold text-emerald-300">Quantum-era ready.</span>
                {" "}The architecture is designed to integrate post-quantum cryptography and
                satellite-based key distribution as those standards finalize, ensuring
                that QuantumShield can defend the network against next-generation
                attacks.
              </li>
            </ul>
          </div>

          {/* Use cases */}
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Designed for Real-World Deployment
            </h2>
            <p className="mt-4 text-slate-300">
              QuantumShield is not a lab concept. It is engineered to sit on top of the
              same hardware stack that powers our AmbientConnect™ and AmbientCharge™
              platforms.
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-200">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                <h3 className="text-sm font-semibold text-sky-300">
                  Rooftop & Smart-City Grids
                </h3>
                <p className="mt-2">
                  Securely orchestrate terahertz and solar energy delivery across
                  rooftops, street furniture, logistics yards, and EV infrastructure,
                  with provable records of who used what energy, where, and when.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                <h3 className="text-sm font-semibold text-sky-300">
                  Satellite-Enhanced Coverage
                </h3>
                <p className="mt-2">
                  Extend the network through satellite-linked terahertz gateways that
                  deliver both data and wireless power to remote receivers, all tracked
                  and enforced on the QuantumShield ledger.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                <h3 className="text-sm font-semibold text-sky-300">
                  High-Value IP & Strategic Sites
                </h3>
                <p className="mt-2">
                  Protect critical antenna designs, network topologies, and operating
                  data at defense, telecom, and industrial sites with AI-driven
                  monitoring and automated legal enforcement hooks.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Closing */}
        <div className="mt-12 rounded-2xl border border-emerald-500/40 bg-emerald-500/5 px-6 py-6">
          <h2 className="text-lg font-semibold text-emerald-300">
            A secure nervous system for ambient power.
          </h2>
          <p className="mt-3 text-sm text-slate-100">
            As Ambient Energy AI scales from single rooftops to city-scale deployments,
            the QuantumShield Network ensures that every watt of energy and every
            line of IP is protected, auditable, and ready for institutional-grade
            partnerships.
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuantumShieldTab;
