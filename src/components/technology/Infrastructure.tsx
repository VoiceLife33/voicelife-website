import { Server, Network, Cloud, Globe, Layers, Cpu } from "lucide-react";

const Infrastructure = () => {
  return (
    <section className="min-h-screen text-slate-100 py-8">
      {/* Hero */}
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
            Infrastructure & Integration
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            Enterprise-grade deployment architecture designed for scale, reliability, and seamless integration with existing systems.
          </p>
        </div>
      </div>

      {/* Deployment Architecture */}
      <div className="border-y border-slate-800 bg-slate-950/80">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
          <h2 className="text-2xl font-semibold tracking-tight mb-8">
            Deployment Architecture
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <Server className="h-8 w-8 text-blue-400 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Edge Computing Layer</h3>
              <p className="text-sm text-slate-300">
                Distributed compute nodes at each power delivery point running real-time optimization algorithms and local power management logic.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-400">
                <li>• NVIDIA Jetson/IGX hardware validation</li>
                <li>• Sub-10ms latency for critical decisions</li>
                <li>• Offline-capable with sync-on-reconnect</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <Network className="h-8 w-8 text-cyan-400 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Network Orchestration</h3>
              <p className="text-sm text-slate-300">
                Centralized coordination layer managing multi-node power distribution, load balancing, and spectrum allocation across the deployment.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-400">
                <li>• Google Cloud Apigee API management</li>
                <li>• Dynamic routing & failover</li>
                <li>• Real-time telemetry aggregation</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <Cloud className="h-8 w-8 text-purple-400 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Cloud Intelligence</h3>
              <p className="text-sm text-slate-300">
                AI training and inference platform for predictive optimization, anomaly detection, and system-wide efficiency improvements.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-400">
                <li>• Continuous model retraining</li>
                <li>• Predictive maintenance analytics</li>
                <li>• Global deployment insights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Integration Points */}
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
        <h2 className="text-2xl font-semibold tracking-tight mb-8">
          Enterprise Integration Points
        </h2>
        
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-blue-400/20 bg-white/10 backdrop-blur-sm p-6">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-400" />
                API-First Architecture
              </h3>
              <p className="text-sm text-slate-200 mb-4">
                RESTful and GraphQL APIs for complete programmatic control over power delivery, monitoring, and billing systems.
              </p>
              <div className="bg-slate-900/60 rounded-lg p-4 text-xs font-mono text-slate-300">
                <div>POST /api/v1/power/request</div>
                <div className="text-slate-500">{"{"}</div>
                <div className="ml-4">"device_id": "ABC123",</div>
                <div className="ml-4">"power_watts": 5.0,</div>
                <div className="ml-4">"duration_seconds": 3600</div>
                <div className="text-slate-500">{"}"}</div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 backdrop-blur-sm p-6">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Layers className="h-5 w-5 text-emerald-400" />
                Enterprise System Connectors
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">→</span>
                  <span><strong>ERP Integration:</strong> SAP, Oracle for asset tracking and billing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">→</span>
                  <span><strong>IoT Platforms:</strong> AWS IoT, Azure IoT Hub, Google Cloud IoT</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">→</span>
                  <span><strong>SCADA Systems:</strong> Direct integration with industrial control systems</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-cyan-400/20 bg-white/10 backdrop-blur-sm p-6">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Cpu className="h-5 w-5 text-cyan-400" />
                Hardware Compatibility
              </h3>
              <p className="text-sm text-slate-200 mb-4">
                Modular receiver design compatible with a wide range of industrial and consumer devices.
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900/60 rounded p-3">
                  <div className="font-semibold text-white mb-1">Industrial IoT</div>
                  <div className="text-slate-400">Sensors, PLCs, Controllers</div>
                </div>
                <div className="bg-slate-900/60 rounded p-3">
                  <div className="font-semibold text-white mb-1">Medical Devices</div>
                  <div className="text-slate-400">Portable equipment, monitors</div>
                </div>
                <div className="bg-slate-900/60 rounded p-3">
                  <div className="font-semibold text-white mb-1">Robotics</div>
                  <div className="text-slate-400">Drones, AGVs, AMRs</div>
                </div>
                <div className="bg-slate-900/60 rounded p-3">
                  <div className="font-semibold text-white mb-1">EV Charging</div>
                  <div className="text-slate-400">Infrastructure, telemetry</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-purple-400/20 bg-purple-500/10 backdrop-blur-sm p-6">
              <h3 className="text-lg font-semibold text-white mb-3">
                Compliance & Standards
              </h3>
              <ul className="space-y-2 text-sm text-slate-200">
                <li>✓ FCC Part 15 & Part 18 certified transmitters</li>
                <li>✓ IEEE 802.11 spectrum coordination</li>
                <li>✓ ISO 20022 financial messaging</li>
                <li>✓ NIST PQC cryptography ready</li>
                <li>✓ IEC 62368-1 safety compliance</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Deployment Timeline */}
        <div className="mt-12 rounded-2xl border border-blue-500/40 bg-blue-500/5 px-6 py-6">
          <h2 className="text-lg font-semibold text-blue-300 mb-4">
            Typical Enterprise Deployment Timeline
          </h2>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="font-semibold text-white mb-1">Phase 1: Assessment</div>
              <div className="text-slate-300">2-4 weeks</div>
              <div className="text-xs text-slate-400 mt-2">Site survey, power requirements, integration planning</div>
            </div>
            <div>
              <div className="font-semibold text-white mb-1">Phase 2: Pilot</div>
              <div className="text-slate-300">6-8 weeks</div>
              <div className="text-xs text-slate-400 mt-2">Limited deployment, validation, performance tuning</div>
            </div>
            <div>
              <div className="font-semibold text-white mb-1">Phase 3: Rollout</div>
              <div className="text-slate-300">12-16 weeks</div>
              <div className="text-xs text-slate-400 mt-2">Full infrastructure deployment, staff training</div>
            </div>
            <div>
              <div className="font-semibold text-white mb-1">Phase 4: Optimization</div>
              <div className="text-slate-300">Ongoing</div>
              <div className="text-xs text-slate-400 mt-2">Continuous AI improvement, capacity expansion</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Infrastructure;
