import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";
import { Code, Lock, Zap, FileText, AlertCircle, Download, Copy } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

const ApiDocs = () => {
  const [showPasswordDialog, setShowPasswordDialog] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authenticated = sessionStorage.getItem("api_docs_authenticated");
    if (authenticated === "true") {
      setIsAuthenticated(true);
      setShowPasswordDialog(false);
    }
  }, []);

  const handlePasswordSubmit = () => {
    if (password === "3333") {
      setIsAuthenticated(true);
      setShowPasswordDialog(false);
      sessionStorage.setItem("api_docs_authenticated", "true");
      toast.success("Access granted!");
    } else {
      setError("Incorrect password");
      setPassword("");
    }
  };
  const openApiSpec = {
    "openapi": "3.0.0",
    "info": {
      "title": "AmbientSense API",
      "description": "The Operating System for Wireless Power. Access real-time energy data, predictive analytics, and spectrum intelligence.",
      "version": "1.0.0",
      "contact": {
        "name": "Ambient Energy AI Support",
        "email": "support@ambient-energy.ai",
        "url": "https://ambient-energy.ai"
      }
    },
    "servers": [
      {
        "url": "https://api.ambient-energy.ai/v1",
        "description": "Production Server"
      },
      {
        "url": "https://mock.ambient-energy.ai/v1",
        "description": "Sandbox/Mock Server"
      }
    ],
    "security": [
      {
        "ApiKeyAuth": []
      }
    ],
    "paths": {
      "/devices/{device_id}/status": {
        "get": {
          "summary": "Get Real-Time Device Status",
          "description": "Retrieves current health, connectivity, and power state of a specific device.",
          "operationId": "getDeviceStatus",
          "parameters": [
            {
              "name": "device_id",
              "in": "path",
              "description": "Unique identifier of the AmbientConnect or AmbientCharge device",
              "required": true,
              "schema": {
                "type": "string",
                "example": "AC-X1-8842"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Successful retrieval of device status",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/DeviceStatus"
                  }
                }
              }
            },
            "401": {
              "description": "Unauthorized - Invalid API Key"
            }
          }
        }
      },
      "/devices/{device_id}/harvesting": {
        "get": {
          "summary": "Get Energy Harvesting Metrics",
          "description": "Returns granular data on energy sources and AI efficiency boosts. (Pro & Enterprise Tier)",
          "operationId": "getHarvestingMetrics",
          "parameters": [
            {
              "name": "device_id",
              "in": "path",
              "required": true,
              "schema": {
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Harvesting metrics retrieved",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/HarvestingMetrics"
                  }
                }
              }
            },
            "403": {
              "description": "Forbidden - Upgrade to Pro Tier required"
            }
          }
        }
      },
      "/analytics/prediction": {
        "get": {
          "summary": "Get Predictive Power Analytics",
          "description": "Forecasts power availability based on weather, satellite, and RF density. (Pro & Enterprise Tier)",
          "operationId": "getPowerPrediction",
          "parameters": [
            {
              "name": "device_id",
              "in": "query",
              "required": true,
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "window",
              "in": "query",
              "description": "Prediction window in hours (e.g., 24h, 48h)",
              "schema": {
                "type": "string",
                "default": "24h"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Prediction data retrieved",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/PredictionData"
                  }
                }
              }
            }
          }
        }
      },
      "/compliance/audit-logs/{device_id}": {
        "get": {
          "summary": "Get ISO 20022 Compliance Logs",
          "description": "Downloads immutable power delivery logs for ESG auditing. (Enterprise Tier Only)",
          "operationId": "getAuditLogs",
          "parameters": [
            {
              "name": "device_id",
              "in": "path",
              "required": true,
              "schema": {
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Audit log retrieved",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/AuditLog"
                  }
                }
              }
            },
            "403": {
              "description": "Forbidden - Enterprise Tier required"
            }
          }
        }
      }
    },
    "components": {
      "securitySchemes": {
        "ApiKeyAuth": {
          "type": "apiKey",
          "in": "header",
          "name": "x-api-key"
        }
      },
      "schemas": {
        "DeviceStatus": {
          "type": "object",
          "properties": {
            "device_id": { "type": "string" },
            "status": { "type": "string", "enum": ["online", "offline", "maintenance"] },
            "last_seen": { "type": "string", "format": "date-time" },
            "power_state": {
              "type": "object",
              "properties": {
                "battery_level": { "type": "integer" },
                "is_charging": { "type": "boolean" },
                "current_source": { "type": "string" }
              }
            },
            "connectivity": {
              "type": "object",
              "properties": {
                "type": { "type": "string" },
                "signal_strength_dbm": { "type": "integer" }
              }
            }
          },
          "example": {
            "device_id": "AC-X1-8842",
            "status": "online",
            "last_seen": "2025-11-20T14:30:00Z",
            "power_state": {
              "battery_level": 87,
              "is_charging": true,
              "current_source": "RF_Hybrid_mix"
            },
            "connectivity": {
              "type": "Satellite_LEO",
              "signal_strength_dbm": -65
            }
          }
        },
        "HarvestingMetrics": {
          "type": "object",
          "properties": {
            "device_id": { "type": "string" },
            "timestamp": { "type": "string", "format": "date-time" },
            "metrics": {
              "type": "object",
              "properties": {
                "total_input_watts": { "type": "number" },
                "sources": {
                  "type": "object",
                  "properties": {
                    "solar_contribution": { "type": "string" },
                    "rf_contribution": { "type": "string" }
                  }
                },
                "ai_efficiency_boost": {
                  "type": "object",
                  "properties": {
                    "value": { "type": "string" },
                    "description": { "type": "string" }
                  }
                }
              }
            }
          },
          "example": {
            "device_id": "AC-X1-8842",
            "timestamp": "2025-11-20T14:35:00Z",
            "metrics": {
              "total_input_watts": 0.015,
              "sources": {
                "solar_contribution": "40%",
                "rf_contribution": "60%"
              },
              "ai_efficiency_boost": {
                "value": "18.5%",
                "description": "Gain over passive harvesting via predictive switching."
              }
            }
          }
        },
        "PredictionData": {
          "type": "object",
          "properties": {
            "prediction_window": { "type": "string" },
            "confidence_score": { "type": "number" },
            "forecast": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "hour": { "type": "integer" },
                  "expected_generation_wh": { "type": "number" },
                  "risk_level": { "type": "string" }
                }
              }
            }
          },
          "example": {
            "prediction_window": "24h",
            "confidence_score": 0.98,
            "forecast": [
              { "hour": 1, "expected_generation_wh": 0.05, "risk_level": "low" },
              { "hour": 12, "expected_generation_wh": 0.08, "risk_level": "low" }
            ]
          }
        },
        "AuditLog": {
          "type": "object",
          "properties": {
            "audit_id": { "type": "string" },
            "standard": { "type": "string" },
            "verification_hash": { "type": "string" },
            "energy_delivered_total": { "type": "string" },
            "carbon_offset_verified": { "type": "boolean" }
          },
          "example": {
            "audit_id": "LOG-99283-ISO",
            "standard": "ISO 20022",
            "verification_hash": "sha256:83748...9928",
            "energy_delivered_total": "12.4 kWh",
            "carbon_offset_verified": true
          }
        }
      }
    }
  };

  const downloadOpenApiSpec = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(openApiSpec, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "ambientsense-openapi-spec.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    toast.success("OpenAPI specification downloaded!");
  };

  const copyOpenApiSpec = () => {
    navigator.clipboard.writeText(JSON.stringify(openApiSpec, null, 2));
    toast.success("OpenAPI specification copied to clipboard!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>API Documentation - AmbientSense Developer Portal</title>
        <meta name="description" content="Complete API reference for AmbientSense AI Operating System" />
      </Helmet>

      <div className="fixed inset-0 bg-gradient-to-br from-background via-background/95 to-primary/5 -z-10" />
      
      <Header />

      {/* Password Protection Dialog */}
      <AlertDialog open={showPasswordDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Protected Documentation
            </AlertDialogTitle>
            <AlertDialogDescription>
              Please enter the password to access the API documentation.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4">
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handlePasswordSubmit();
                }
              }}
              className={error ? "border-destructive" : ""}
            />
            {error && (
              <p className="text-sm text-destructive flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {error}
              </p>
            )}
            <Button onClick={handlePasswordSubmit} className="w-full">
              Access Documentation
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      
      {isAuthenticated && (
      <>
      
      <main className="flex-1 container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent">
            AmbientSense API Documentation
          </h1>
          <p className="text-xl text-muted-foreground mb-6">v1.0</p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              variant="default" 
              className="gap-2"
              onClick={downloadOpenApiSpec}
            >
              <Download className="w-4 h-4" />
              Download OpenAPI Spec
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={copyOpenApiSpec}
            >
              <Copy className="w-4 h-4" />
              Copy to Clipboard
            </Button>
          </div>
        </div>

        {/* OpenAPI Usage Instructions */}
        <Card className="p-6 mb-8 border-primary/20 bg-primary/5">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Code className="w-5 h-5 text-primary" />
            How to use the OpenAPI Specification:
          </h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="font-bold text-primary text-lg">1.</span>
              <span><strong className="text-foreground">In Google Apigee:</strong> Go to <strong>Publish → Specs</strong>, click <strong>+ Spec</strong>, and paste the downloaded JSON. This will instantly create interactive documentation.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold text-primary text-lg">2.</span>
              <span><strong className="text-foreground">In Lovable/Frontend:</strong> Use this schema to ensure dashboard widgets match the real data structure.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold text-primary text-lg">3.</span>
              <span><strong className="text-foreground">In Development Tools:</strong> Import into Postman, Insomnia, or Swagger UI for testing.</span>
            </li>
          </ul>
        </Card>

        {/* Quick Start */}
        <Card className="p-8 mb-8 border-primary/20">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            Quick Start - REST API
          </h2>
          <p className="text-muted-foreground mb-6">
            Get started with the AmbientSense REST API in seconds.
          </p>
          
          <div className="bg-slate-950 rounded-lg p-6 border border-primary/20 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-mono">Python</span>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-green-400">{`# Install: pip install requests
import requests

API_KEY = "YOUR_API_KEY"
DEVICE_ID = "AC-X1-8842"

headers = {
    "x-api-key": API_KEY,
    "Content-Type": "application/json"
}

# Get device status
response = requests.get(
    f"https://api.ambient-energy.ai/v1/devices/{DEVICE_ID}/status",
    headers=headers
)

status = response.json()
print(f"Device: {status['device_id']}")
print(f"Status: {status['status']}")
print(f"Battery: {status['power_state']['battery_level']}%")
print(f"Charging: {status['power_state']['is_charging']}")`}</code>
            </pre>
          </div>

          <div className="bg-slate-950 rounded-lg p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-mono">JavaScript/Node.js</span>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-green-400">{`// Using fetch API
const API_KEY = 'YOUR_API_KEY';
const DEVICE_ID = 'AC-X1-8842';

const response = await fetch(
  \`https://api.ambient-energy.ai/v1/devices/\${DEVICE_ID}/status\`,
  {
    headers: {
      'x-api-key': API_KEY,
      'Content-Type': 'application/json'
    }
  }
);

const status = await response.json();
console.log(\`Device: \${status.device_id}\`);
console.log(\`Battery: \${status.power_state.battery_level}%\`);`}</code>
            </pre>
          </div>
        </Card>

        {/* Overview */}
        <Card className="p-8 mb-8 border-primary/20">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            Overview
          </h2>
          <p className="text-muted-foreground mb-4">
            The AmbientSense API provides programmatic access to the <strong>Ambient Energy AI Operating System</strong>. 
            Developers can retrieve real-time telemetry, predictive energy analytics, and immutable audit logs from 
            AmbientConnect™ and AmbientCharge™ devices.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="font-semibold mb-2">Production Server:</p>
              <code className="text-sm text-primary break-all">https://api.ambient-energy.ai/v1</code>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="font-semibold mb-2">Sandbox Server:</p>
              <code className="text-sm text-primary break-all">https://mock.ambient-energy.ai/v1</code>
            </div>
          </div>
        </Card>

        {/* Authentication */}
        <Card className="p-8 mb-8 border-primary/20">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Lock className="w-6 h-6 text-primary" />
            Authentication
          </h2>
          <p className="text-muted-foreground mb-4">
            All API requests require an API Key. You can generate your key in the Developer Dashboard.
          </p>
          <p className="text-muted-foreground mb-4">Pass your key in the HTTP header:</p>
          <div className="bg-muted/50 p-4 rounded-lg font-mono text-sm">
            x-api-key: YOUR_API_KEY
          </div>
        </Card>

        {/* Endpoints */}
        <Card className="p-8 mb-8 border-primary/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Code className="w-6 h-6 text-primary" />
            Endpoints
          </h2>

          {/* Endpoint 1 */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-xl font-bold mb-2">1. Real-Time Device Status</h3>
            <p className="text-sm text-muted-foreground mb-4">Available on: Sandbox, Pro, Enterprise</p>
            <p className="text-muted-foreground mb-4">Get the current health, connectivity, and power state of a specific device.</p>
            
            <div className="bg-muted/50 p-4 rounded-lg mb-4">
              <span className="text-green-500 font-bold">GET</span>
              <span className="font-mono ml-2">/devices/{"{device_id}"}/status</span>
            </div>

            <p className="text-sm font-semibold mb-2">Response (200 OK):</p>
            <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
{`{
  "device_id": "AC-X1-8842",
  "status": "online",
  "last_seen": "2025-11-20T14:30:00Z",
  "power_state": {
    "battery_level": 87,
    "is_charging": true,
    "current_source": "RF_Hybrid_mix"
  },
  "connectivity": {
    "type": "Satellite_LEO",
    "signal_strength_dbm": -65
  }
}`}
            </pre>
          </div>

          {/* Endpoint 2 */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-xl font-bold mb-2">2. Energy Harvesting Metrics (The AI Layer)</h3>
            <p className="text-sm text-muted-foreground mb-4">Available on: Pro & Enterprise Only</p>
            <p className="text-muted-foreground mb-4">
              Retrieve granular data on how much energy the AmbientSense AI is harvesting from the environment. 
              This endpoint exposes the "AI Boost" metrics.
            </p>
            
            <div className="bg-muted/50 p-4 rounded-lg mb-4">
              <span className="text-green-500 font-bold">GET</span>
              <span className="font-mono ml-2">/devices/{"{device_id}"}/harvesting</span>
            </div>

            <p className="text-sm font-semibold mb-2">Response (200 OK):</p>
            <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
{`{
  "device_id": "AC-X1-8842",
  "timestamp": "2025-11-20T14:35:00Z",
  "metrics": {
    "total_input_watts": 0.015,
    "sources": {
      "solar_contribution": "40%",
      "rf_contribution": "60%"
    },
    "ai_efficiency_boost": {
      "value": "18.5%",
      "description": "Gain over passive harvesting via predictive switching."
    }
  }
}`}
            </pre>
          </div>

          {/* Endpoint 3 */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-xl font-bold mb-2">3. Predictive Power Analytics</h3>
            <p className="text-sm text-muted-foreground mb-4">Available on: Pro & Enterprise Only</p>
            <p className="text-muted-foreground mb-4">
              Use our predictive model to forecast power availability for the next 24 hours based on weather, 
              satellite positioning, and RF density maps.
            </p>
            
            <div className="bg-muted/50 p-4 rounded-lg mb-4">
              <span className="text-green-500 font-bold">GET</span>
              <span className="font-mono ml-2">/analytics/prediction?device_id={"{device_id}"}&window=24h</span>
            </div>

            <p className="text-sm font-semibold mb-2">Response (200 OK):</p>
            <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
{`{
  "prediction_window": "24h",
  "confidence_score": 0.98,
  "forecast": [
    {
      "hour": 1,
      "expected_generation_wh": 0.05,
      "risk_level": "low"
    },
    {
      "hour": 12,
      "expected_generation_wh": 0.08,
      "risk_level": "low"
    }
  ]
}`}
            </pre>
          </div>

          {/* Endpoint 4 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2">4. ISO 20022 Compliance Logs</h3>
            <p className="text-sm text-muted-foreground mb-4">Available on: Enterprise Only</p>
            <p className="text-muted-foreground mb-4">
              Download immutable power delivery logs for ESG auditing and carbon credit verification.
            </p>
            
            <div className="bg-muted/50 p-4 rounded-lg mb-4">
              <span className="text-green-500 font-bold">GET</span>
              <span className="font-mono ml-2">/compliance/audit-logs/{"{device_id}"}</span>
            </div>

            <p className="text-sm font-semibold mb-2">Response (200 OK):</p>
            <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
{`{
  "audit_id": "LOG-99283-ISO",
  "standard": "ISO 20022",
  "verification_hash": "sha256:83748...9928",
  "energy_delivered_total": "12.4 kWh",
  "carbon_offset_verified": true
}`}
            </pre>
          </div>
        </Card>

        {/* MQTT Integration */}
        <Card className="p-8 mb-8 border-primary/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            MQTT Integration for Real-Time Telemetry
          </h2>
          <p className="text-muted-foreground mb-4">
            For low-latency device telemetry, connect directly to our MQTT broker. 
            Ideal for real-time dashboards and IoT fleet management.
          </p>

          <div className="bg-muted/50 p-4 rounded-lg mb-4">
            <p className="font-semibold mb-2">Broker Details:</p>
            <code className="text-sm text-primary block mb-1">Host: mqtt.ambient-energy.ai</code>
            <code className="text-sm text-primary block mb-1">Port: 8883 (TLS)</code>
            <code className="text-sm text-primary block">Protocol: MQTT v5.0</code>
          </div>

          <div className="bg-slate-950 rounded-lg p-6 border border-primary/20 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-mono">Python (paho-mqtt)</span>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-green-400">{`# Install: pip install paho-mqtt
import paho.mqtt.client as mqtt

API_KEY = "YOUR_API_KEY"
DEVICE_ID = "AC-X1-8842"

# Callback when connection is established
def on_connect(client, userdata, flags, rc):
    print(f"Connected with result code {rc}")
    # Subscribe to device telemetry
    client.subscribe(f"devices/{DEVICE_ID}/telemetry")

# Callback when a message is received
def on_message(client, userdata, msg):
    print(f"Topic: {msg.topic}")
    print(f"Payload: {msg.payload.decode()}")

client = mqtt.Client()
client.username_pw_set("api-key", API_KEY)
client.on_connect = on_connect
client.on_message = on_message

# Connect with TLS
client.tls_set()
client.connect("mqtt.ambient-energy.ai", 8883, 60)

# Start listening
client.loop_forever()`}</code>
            </pre>
          </div>

          <div className="bg-slate-950 rounded-lg p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-mono">Node.js (MQTT.js)</span>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-green-400">{`// Install: npm install mqtt
const mqtt = require('mqtt');

const API_KEY = 'YOUR_API_KEY';
const DEVICE_ID = 'AC-X1-8842';

const client = mqtt.connect('mqtts://mqtt.ambient-energy.ai:8883', {
  username: 'api-key',
  password: API_KEY
});

client.on('connect', () => {
  console.log('Connected to MQTT broker');
  client.subscribe(\`devices/\${DEVICE_ID}/telemetry\`, (err) => {
    if (!err) console.log('Subscribed to telemetry');
  });
});

client.on('message', (topic, message) => {
  console.log('Received:', message.toString());
  const data = JSON.parse(message.toString());
  console.log(\`Battery: \${data.battery_level}%\`);
});`}</code>
            </pre>
          </div>

          <div className="bg-primary/5 p-4 rounded-lg border border-primary/20 mt-4">
            <p className="text-sm font-semibold mb-2">Available Topics:</p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li><code className="text-primary">devices/{"{device_id}"}/telemetry</code> - Real-time power metrics</li>
              <li><code className="text-primary">devices/{"{device_id}"}/alerts</code> - System alerts and warnings</li>
              <li><code className="text-primary">fleet/status</code> - Fleet-wide status updates (Enterprise)</li>
            </ul>
          </div>
        </Card>

        {/* GraphQL API */}
        <Card className="p-8 mb-8 border-primary/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Code className="w-6 h-6 text-primary" />
            GraphQL API (Beta)
          </h2>
          <p className="text-muted-foreground mb-4">
            Query exactly the data you need with our GraphQL endpoint. 
            Reduce over-fetching and combine multiple data sources in a single request.
          </p>

          <div className="bg-muted/50 p-4 rounded-lg mb-4">
            <p className="font-semibold mb-2">GraphQL Endpoint:</p>
            <code className="text-sm text-primary">POST https://api.ambient-energy.ai/graphql</code>
          </div>

          <div className="bg-slate-950 rounded-lg p-6 border border-primary/20 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-mono">GraphQL Query Example</span>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-green-400">{`query GetDeviceDetails {
  device(id: "AC-X1-8842") {
    id
    status
    powerState {
      batteryLevel
      isCharging
      currentSource
    }
    harvestingMetrics {
      totalInputWatts
      sources {
        solarContribution
        rfContribution
      }
      aiEfficiencyBoost {
        value
        description
      }
    }
    connectivity {
      type
      signalStrength
    }
  }
}`}</code>
            </pre>
          </div>

          <div className="bg-slate-950 rounded-lg p-6 border border-primary/20 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-mono">JavaScript with Fetch</span>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-green-400">{`const API_KEY = 'YOUR_API_KEY';

const query = \`
  query GetDeviceDetails {
    device(id: "AC-X1-8842") {
      id
      status
      powerState {
        batteryLevel
        isCharging
      }
    }
  }
\`;

const response = await fetch('https://api.ambient-energy.ai/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({ query })
});

const data = await response.json();
console.log(data.data.device);`}</code>
            </pre>
          </div>

          <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
            <p className="text-sm font-semibold mb-2">GraphQL Benefits:</p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Request only the fields you need</li>
              <li>• Combine multiple REST calls into one query</li>
              <li>• Strongly typed schema with auto-completion</li>
              <li>• Perfect for dashboard builders and data aggregators</li>
            </ul>
          </div>
        </Card>

        {/* Errors & Rate Limits */}
        <Card className="p-8 mb-8 border-primary/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-primary" />
            Errors & Rate Limits
          </h2>
          <p className="text-muted-foreground mb-4">
            The API uses standard HTTP response codes to indicate the success or failure of an API request.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4">Code</th>
                  <th className="text-left py-3 px-4">Meaning</th>
                  <th className="text-left py-3 px-4">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-green-500">200</td>
                  <td className="py-3 px-4">OK</td>
                  <td className="py-3 px-4 text-muted-foreground">Request succeeded.</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-yellow-500">401</td>
                  <td className="py-3 px-4">Unauthorized</td>
                  <td className="py-3 px-4 text-muted-foreground">Invalid API Key.</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-orange-500">403</td>
                  <td className="py-3 px-4">Forbidden</td>
                  <td className="py-3 px-4 text-muted-foreground">You do not have access to this tier.</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-red-500">429</td>
                  <td className="py-3 px-4">Too Many Requests</td>
                  <td className="py-3 px-4 text-muted-foreground">You have exceeded your plan's quota.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Quotas
          </h3>
          <ul className="space-y-2 text-muted-foreground">
            <li><strong>Sandbox:</strong> 1,000 calls/month</li>
            <li><strong>Pro:</strong> 10 Million calls/month</li>
            <li><strong>Enterprise:</strong> 500 Million+ calls/year</li>
          </ul>
        </Card>
      </main>

      <Footer />
      </>
      )}
    </div>
  );
};

export default ApiDocs;
