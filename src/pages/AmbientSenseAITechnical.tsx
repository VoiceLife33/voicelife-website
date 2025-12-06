import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { 
  Cpu, Radio, Cloud, Database, Zap, Shield, 
  Wifi, Activity, Server, ArrowRight, ChevronDown,
  BarChart3, Clock, HardDrive, Network
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const AmbientSenseAITechnical = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Helmet>
        <title>AmbientSense AI - Technical Documentation | Ambient Energy AI</title>
        <meta name="description" content="Technical documentation for AmbientSense AI Operating System - device integration, telemetry, APIs, and deployment architecture." />
      </Helmet>
      
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-primary font-semibold text-sm tracking-wide">TECHNICAL DOCUMENTATION</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            AmbientSense AI
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            Enterprise-Grade Energy Orchestration Operating System
          </p>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Device Integration • Telemetry Architecture • Deployment Specifications
          </p>
        </motion.div>

        {/* Architecture Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">System Architecture Overview</h2>
          
          <div className="relative bg-slate-900/50 border border-slate-800 rounded-2xl p-8 md:p-12">
            {/* Three Layer Architecture */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Edge Layer */}
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/10 border-2 border-blue-500/30 mb-3">
                    <Cpu className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-blue-400">Edge Devices</h3>
                  <p className="text-xs text-slate-400 mt-2">Physical Hardware Layer</p>
                </div>
                
                <Card className="bg-slate-800/50 border-slate-700 p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Zap className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">AmbientCharge X1</h4>
                      <p className="text-xs text-slate-400">Wireless power harvesting</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 text-slate-500 pl-8">
                    <div>• 50W peak output</div>
                    <div>• 100ms telemetry interval</div>
                    <div>• 2.4/5GHz RF bands</div>
                  </div>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700 p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Radio className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">AmbientConnect X1</h4>
                      <p className="text-xs text-slate-400">Satellite connectivity</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 text-slate-500 pl-8">
                    <div>• Multi-band (S/L/Ka)</div>
                    <div>• 250ms telemetry interval</div>
                    <div>• LEO constellation</div>
                  </div>
                </Card>

                <div className="flex justify-center mt-4">
                  <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 md:rotate-0" />
                </div>
              </div>

              {/* AmbientSense AI Core */}
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 mb-3">
                    <Activity className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">AmbientSense AI</h3>
                  <p className="text-xs text-slate-400 mt-2">Orchestration Layer</p>
                </div>

                <Card className="bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/30 p-4">
                  <h4 className="font-bold text-sm mb-3 text-center">Core Functions</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-slate-300">Real-time telemetry aggregation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-slate-300">AI-powered optimization</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-slate-300">Security & authentication</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Network className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-slate-300">Device orchestration</span>
                    </div>
                  </div>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700 p-4">
                  <h4 className="font-semibold text-sm mb-2">Latency Performance</h4>
                  <div className="space-y-2 text-xs text-slate-400">
                    <div className="flex justify-between">
                      <span>Device → Edge:</span>
                      <span className="text-green-400 font-semibold">&lt;10ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Edge → Cloud:</span>
                      <span className="text-green-400 font-semibold">&lt;50ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span>AI Response:</span>
                      <span className="text-green-400 font-semibold">&lt;100ms</span>
                    </div>
                  </div>
                </Card>

                <div className="flex justify-center mt-4">
                  <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 md:rotate-0" />
                </div>
              </div>

              {/* Cloud Layer */}
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/10 border-2 border-purple-500/30 mb-3">
                    <Cloud className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-purple-400">Cloud Intelligence</h3>
                  <p className="text-xs text-slate-400 mt-2">Enterprise Backend</p>
                </div>

                <Card className="bg-slate-800/50 border-slate-700 p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Database className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Data Platform</h4>
                      <p className="text-xs text-slate-400">Google Cloud Infrastructure</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 text-slate-500 pl-8">
                    <div>• Time-series database</div>
                    <div>• 99.99% uptime SLA</div>
                    <div>• Global CDN</div>
                  </div>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700 p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Server className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">AI Training</h4>
                      <p className="text-xs text-slate-400">Model optimization</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 text-slate-500 pl-8">
                    <div>• NVIDIA GPU clusters</div>
                    <div>• Continuous learning</div>
                    <div>• A/B testing</div>
                  </div>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700 p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Shield className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">API Gateway</h4>
                      <p className="text-xs text-slate-400">RESTful & GraphQL</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 text-slate-500 pl-8">
                    <div>• OAuth 2.0 / JWT</div>
                    <div>• Rate limiting</div>
                    <div>• ISO 20022 compliant</div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Telemetry Data Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Device Telemetry Specifications</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-xl font-bold">AmbientCharge X1 Telemetry</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Reporting Interval</h4>
                  <p className="text-slate-400 text-sm">100ms (10Hz) during active harvesting</p>
                  <p className="text-slate-400 text-sm">1000ms (1Hz) during idle state</p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Data Payload (~450 bytes)</h4>
                  <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400">
                    <div className="space-y-1">
                      <div>device_id: UUID</div>
                      <div>timestamp: ISO8601</div>
                      <div>power_output_mw: int32</div>
                      <div>rf_band_ghz: float32</div>
                      <div>conversion_efficiency: float32</div>
                      <div>temperature_celsius: float32</div>
                      <div>voltage_v: float32</div>
                      <div>current_ma: float32</div>
                      <div>battery_state: enum</div>
                      <div>error_flags: bitfield</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Network Requirements</h4>
                  <p className="text-slate-400 text-sm">Min bandwidth: 4.5 KB/s (active)</p>
                  <p className="text-slate-400 text-sm">Protocols: MQTT, CoAP, HTTP/2</p>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Radio className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-xl font-bold">AmbientConnect X1 Telemetry</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Reporting Interval</h4>
                  <p className="text-slate-400 text-sm">250ms (4Hz) during active connection</p>
                  <p className="text-slate-400 text-sm">5000ms (0.2Hz) during standby</p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Data Payload (~620 bytes)</h4>
                  <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400">
                    <div className="space-y-1">
                      <div>device_id: UUID</div>
                      <div>timestamp: ISO8601</div>
                      <div>satellite_id: string</div>
                      <div>signal_strength_dbm: int16</div>
                      <div>frequency_band: enum</div>
                      <div>data_rate_mbps: float32</div>
                      <div>latency_ms: uint16</div>
                      <div>packet_loss_percent: float32</div>
                      <div>antenna_position: [x,y,z]</div>
                      <div>connection_state: enum</div>
                      <div>error_flags: bitfield</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Network Requirements</h4>
                  <p className="text-slate-400 text-sm">Min bandwidth: 2.5 KB/s (active)</p>
                  <p className="text-slate-400 text-sm">Protocols: Custom/LEO, MQTT</p>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* API Integration Examples */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">OEM Integration APIs</h2>
          
          <div className="space-y-6">
            {/* REST API Example */}
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <button 
                onClick={() => toggleSection('rest-api')}
                className="w-full flex items-center justify-between mb-4"
              >
                <h3 className="text-xl font-bold">RESTful API - Device Registration</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedSection === 'rest-api' ? 'rotate-180' : ''}`} />
              </button>
              
              {expandedSection === 'rest-api' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Endpoint</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-green-400">
                      POST https://api.ambientsense.ai/v1/devices/register
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Request Headers</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400">
                      <div>Authorization: Bearer &lt;OEM_API_KEY&gt;</div>
                      <div>Content-Type: application/json</div>
                      <div>X-Device-Type: ambientcharge-x1 | ambientconnect-x1</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Request Body</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400 overflow-x-auto">
                      <pre>{`{
  "device_id": "d8f3c2a1-4b5e-6789-a1b2-c3d4e5f67890",
  "device_type": "ambientcharge-x1",
  "firmware_version": "2.3.1",
  "hardware_revision": "X1-HW-v3",
  "oem_metadata": {
    "manufacturer": "YourCompany",
    "model": "YC-AC-001",
    "serial_number": "AC2024-001234"
  },
  "capabilities": {
    "max_power_output_mw": 50000,
    "rf_bands": ["2.4GHz", "5.0GHz"],
    "protocols": ["mqtt", "coap"]
  }
}`}</pre>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Response (201 Created)</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400 overflow-x-auto">
                      <pre>{`{
  "status": "success",
  "device_id": "d8f3c2a1-4b5e-6789-a1b2-c3d4e5f67890",
  "registration_token": "eyJhbGc...",
  "mqtt_endpoint": "mqtt.ambientsense.ai:8883",
  "mqtt_topic": "devices/d8f3c2a1/telemetry",
  "expires_at": "2026-12-31T23:59:59Z"
}`}</pre>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* MQTT Example */}
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <button 
                onClick={() => toggleSection('mqtt')}
                className="w-full flex items-center justify-between mb-4"
              >
                <h3 className="text-xl font-bold">MQTT - Telemetry Publishing</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedSection === 'mqtt' ? 'rotate-180' : ''}`} />
              </button>
              
              {expandedSection === 'mqtt' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Connection Details</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400">
                      <div>Broker: mqtt.ambientsense.ai:8883</div>
                      <div>Protocol: MQTT v5.0 over TLS 1.3</div>
                      <div>Client ID: device_&lt;device_id&gt;</div>
                      <div>Username: &lt;device_id&gt;</div>
                      <div>Password: &lt;registration_token&gt;</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Publish Topic Pattern</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-green-400">
                      devices/&#123;device_id&#125;/telemetry
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Message Payload (JSON)</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400 overflow-x-auto">
                      <pre>{`{
  "timestamp": "2025-11-21T14:32:45.123Z",
  "metrics": {
    "power_output_mw": 42750,
    "conversion_efficiency": 0.87,
    "temperature_celsius": 38.2,
    "voltage_v": 5.1,
    "current_ma": 8431
  },
  "status": "harvesting",
  "battery_level": 0.92
}`}</pre>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Subscribe to Commands</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-blue-400">
                      devices/&#123;device_id&#125;/commands
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* GraphQL Example */}
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <button 
                onClick={() => toggleSection('graphql')}
                className="w-full flex items-center justify-between mb-4"
              >
                <h3 className="text-xl font-bold">GraphQL - Device Query</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedSection === 'graphql' ? 'rotate-180' : ''}`} />
              </button>
              
              {expandedSection === 'graphql' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Endpoint</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-purple-400">
                      POST https://api.ambientsense.ai/graphql
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-slate-300 mb-2">Query Example</h4>
                    <div className="bg-slate-950/50 rounded-lg p-3 font-mono text-xs text-slate-400 overflow-x-auto">
                      <pre>{`query GetDeviceMetrics($deviceId: ID!, $timeRange: TimeRange!) {
  device(id: $deviceId) {
    id
    type
    status
    lastSeen
    telemetry(timeRange: $timeRange) {
      timestamp
      powerOutput
      efficiency
      temperature
    }
    analytics {
      avgPowerOutput
      peakPowerOutput
      totalEnergyHarvested
      uptimePercentage
    }
  }
}`}</pre>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </motion.div>

        {/* Hardware Compatibility Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Hardware Compatibility & Requirements</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <HardDrive className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">Minimum Device Requirements</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Processor</span>
                  <span className="text-slate-200 font-semibold">ARM Cortex-M4+ / 120MHz</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">RAM</span>
                  <span className="text-slate-200 font-semibold">256 KB minimum</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Flash Storage</span>
                  <span className="text-slate-200 font-semibold">2 MB minimum</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Network</span>
                  <span className="text-slate-200 font-semibold">WiFi/Ethernet/Cellular</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Power Consumption</span>
                  <span className="text-slate-200 font-semibold">&lt;500mW avg</span>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Wifi className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">Network Requirements</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Min Bandwidth</span>
                  <span className="text-slate-200 font-semibold">10 Kbps uplink</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Latency Target</span>
                  <span className="text-slate-200 font-semibold">&lt;200ms RTT</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Packet Loss</span>
                  <span className="text-slate-200 font-semibold">&lt;2% acceptable</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">TLS Version</span>
                  <span className="text-slate-200 font-semibold">TLS 1.3 required</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Failover</span>
                  <span className="text-slate-200 font-semibold">10s max reconnect</span>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Deployment & Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Deployment & Field Operations</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">Typical Deployment Timeline</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <h4 className="font-semibold text-sm">Week 1-2: Planning & Design</h4>
                  </div>
                  <p className="text-xs text-slate-400 ml-4">Site assessment, network planning, device selection</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <h4 className="font-semibold text-sm">Week 3-4: Pilot Deployment</h4>
                  </div>
                  <p className="text-xs text-slate-400 ml-4">5-10 devices, telemetry validation, API integration testing</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <h4 className="font-semibold text-sm">Week 5-8: Staged Rollout</h4>
                  </div>
                  <p className="text-xs text-slate-400 ml-4">Scale to 100+ devices, monitor performance, optimize</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                    <h4 className="font-semibold text-sm">Week 9+: Full Production</h4>
                  </div>
                  <p className="text-xs text-slate-400 ml-4">Complete deployment, 24/7 monitoring, continuous optimization</p>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Server className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">OTA Updates & Maintenance</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Firmware Updates</h4>
                  <ul className="text-xs text-slate-400 space-y-1 ml-4">
                    <li>• Delta updates (30-200KB typical)</li>
                    <li>• Staged rollout (5% → 25% → 100%)</li>
                    <li>• Automatic rollback on failure</li>
                    <li>• Zero-downtime during update</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Configuration Updates</h4>
                  <ul className="text-xs text-slate-400 space-y-1 ml-4">
                    <li>• Real-time config push</li>
                    <li>• A/B testing support</li>
                    <li>• Instant activation</li>
                    <li>• Version control</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-slate-300 mb-2">Health Monitoring</h4>
                  <ul className="text-xs text-slate-400 space-y-1 ml-4">
                    <li>• Predictive failure detection</li>
                    <li>• Auto-remediation for common issues</li>
                    <li>• Alert escalation (device → edge → cloud)</li>
                    <li>• Historical trend analysis</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Compliance & Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Compliance & Certifications</h2>
          
          <Card className="bg-slate-900/50 border-slate-800 p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold mb-4 text-primary">Industry Standards</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>ISO 20022 (Financial Messaging)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>IEC 62368-1 (Safety)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>IEEE 802.11 (Wireless)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>MQTT v5.0 / CoAP RFC 7252</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-4 text-primary">Security & Privacy</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>SOC 2 Type II</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>GDPR Compliant</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>NIST Cybersecurity Framework</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>End-to-end encryption (TLS 1.3)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-4 text-primary">Regulatory</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>FCC Part 15 (RF Emissions)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>CE Mark (Europe)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>RoHS / REACH</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span>UL Certification (in progress)</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/30 p-12">
            <h2 className="text-3xl font-bold mb-4">Ready to Integrate AmbientSense AI?</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Get started with our OEM partnership program and access our full SDK, documentation, and technical support.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Request OEM Partnership Kit
              </Button>
              <Button size="lg" variant="outline">
                Schedule Technical Review
              </Button>
            </div>
          </Card>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default AmbientSenseAITechnical;
