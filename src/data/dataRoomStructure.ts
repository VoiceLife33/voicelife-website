export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  lastModified: string;
  accessLevel: "public" | "investor" | "full";
  url?: string;
  password?: string;
}

export interface FolderData {
  id: string;
  title: string;
  description: string;
  documents: Document[];
  subfolders?: FolderData[];
}

export const dataRoomStructure: FolderData[] = [
  {
    id: "00_vortex",
    title: "00 - Vortex Capital",
    description: "Vortex Capital due diligence documentation and investor materials",
    documents: [
      { id: "vortex_diligence", name: "AEAI Diligence Answers 1Pager.pdf", type: "pdf", size: "1.2 MB", lastModified: "Jan 20, 2025", accessLevel: "full", url: "/documents/AEAI_Diligence_Answers_1Pager.pdf" },
    ],
    subfolders: [
      {
        id: "00_vortex_01_market",
        title: "01 Market Opportunity — TAM, trends, problem statement (3rd-party cites)",
        description: "Total addressable market analysis, market trends, problem definition, and third-party citations",
        documents: [
          { id: "vortex_pitch_deck", name: "Slide Presentation.pdf", type: "pdf", size: "12.4 MB", lastModified: "Jan 14, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Vortex%20Capital/Ambient-Energy-AI_Deck_with_AppendixA1.pdf" },
          { id: "market_tam", name: "Market Analysis & TAM-SAM-SOM Reports.pdf", type: "pdf", size: "7.2 MB", lastModified: "Jan 8, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Market%20Analysis%20%26%20TAM-SAM-SOM%20Reports/Market%20Analysis%20%26%20TAM-SAM-SOM%20Reports.pdf" },
          { id: "market_landscape", name: "Market Analysis & Competitive Landscape.pdf", type: "pdf", size: "4.8 MB", lastModified: "Dec 20, 2024", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/IPO/Market%20Analysis%20%26%20Competitive%20Landscape/Market%20Analysis%20%26%20Competitive%20Landscape.pdf" },
        ]
      },
      {
        id: "00_vortex_02_business",
        title: "02 Business Model & Value Proposition — revenue model, pricing, key customers/types",
        description: "Revenue model details, pricing strategy, and key customer segments",
        documents: [
          { id: "vortex_business_model", name: "Vortex Business Model Report.pdf", type: "pdf", size: "2.4 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Vortex%20Capital/Vortex_Business_Model_Report.pdf" },
          { id: "executive_summary_vortex", name: "Executive Summary.pdf", type: "pdf", size: "2.1 MB", lastModified: "Jan 14, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Executive%20Summary/Executive%20Summary_%20Ambient%20Energy%20AI%20-%20The%20Platform%20for%20Continuous%2C%20Verifiable%20Power.pdf" },
          { id: "one_pager_vortex", name: "One-Page Investment Summary (Key Metrics, IP Assets).pdf", type: "pdf", size: "1.2 MB", lastModified: "Jan 12, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/One-Page%20Investment%20Summary%20(Key%20Metrics%2C%20IP%20Assets)/Ambient%20Energy%20AI%20Inc._%20One-Page%20Investment%20Summary%20(Key%20Metrics%2C%20IP%20Assets).pdf" },
          { id: "revenue_breakdown_vortex", name: "Revenue Recognition Policy & Breakdown by Segment.pdf", type: "pdf", size: "1.8 MB", lastModified: "Jan 8, 2025", accessLevel: "full", url: "https://storage.googleapis.com/ambient-energy/IPO/Revenue%20Recognition%20Policy%20%26%20Breakdown%20by%20Segment/Revenue%20Recognition%20Policy%20%26%20Breakdown%20by%20Segment.pdf" },
        ]
      },
      {
        id: "00_vortex_03_tech",
        title: "03 Technology & Intellectual Property — proprietary tech overview, patent list, chain-of-title",
        description: "Proprietary technology overview, patent portfolio, and IP chain of title",
        documents: [],
        subfolders: [
          {
            id: "00_vortex_03_ip_confirmation",
            title: "Intellectual Property Ambient Energy Owned",
            description: "Patent portfolio confirmations and IP verification documents",
            documents: [
              { id: "patent_confirmation_vortex", name: "Patent Portfolio Summary (Three Granted Patents) Confirmation", type: "pdf", size: "1.8 MB", lastModified: "Jan 10, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Patents/Confirmation/Chain%20of%20Title%20Confirmation%20Letter%202025-10-28%20(1).pdf" },
              { id: "patent_preview_vortex", name: "Preview Patents Request Password email roberts@ambient-energy.ai", type: "pdf", size: "N/A", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://ip-portfolio.ambient-energy.ai/" },
            ]
          },
          {
            id: "00_vortex_03_tech_architecture",
            title: "Product Architecture Diagram",
            description: "Product architecture diagrams and system design documentation",
            documents: [
              { id: "architecture_overview_vortex", name: "Product Architecture Diagram.pdf", type: "pdf", size: "3.2 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Product%20Architecture%20Diagram/Product%20Architecture%20Diagram_%20AmbientSense%20AI%20Platform%20and%20Product%20Line.pdf" },
              { id: "software_stack_vortex", name: "Software Stack Overview (ATLAS AI, Quantum API).pdf", type: "pdf", size: "3.6 MB", lastModified: "Jan 10, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Product/Software%20Stack%20Overview%3A%20AmbientSense%20AI%20and%20Platform%20Architecture/Software%20Stack%20Overview_%20AmbientSense%20AI%20and%20Platform%20Architecture%20(1).pdf" },
            ],
            subfolders: [
              {
                id: "00_vortex_03_tech_ambientsense",
                title: "AmbientSense AI (Trade Secret)",
                description: "AmbientSense AI documentation and specifications",
                documents: [
                  { id: "architecture_overview_sense", name: "Product Architecture Diagram.pdf", type: "pdf", size: "3.2 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Product%20Architecture%20Diagram/Product%20Architecture%20Diagram_%20AmbientSense%20AI%20Platform%20and%20Product%20Line.pdf" },
                  { id: "software_stack_sense", name: "Software Stack Overview (ATLAS AI, Quantum API).pdf", type: "pdf", size: "3.6 MB", lastModified: "Jan 10, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Product/Software%20Stack%20Overview%3A%20AmbientSense%20AI%20and%20Platform%20Architecture/Software%20Stack%20Overview_%20AmbientSense%20AI%20and%20Platform%20Architecture%20(1).pdf" },
                  { id: "test_reports_sense", name: "Prototype Test Reports (Generation IV System).pdf", type: "pdf", size: "6.2 MB", lastModified: "Jan 8, 2025", accessLevel: "investor", url: "https://storage.googleapis.com/ambient-energy/Product/Prototype%20Test%20Reports%20(Generation%20IV%20System)/Prototype%20Test%20Reports%20(Generation%20IV%20System)%20(1).pdf" },
                  { id: "ui_mockups_sense", name: "UI-UX Mockups (Consumer & Investor Dashboards).pdf", type: "pdf", size: "15.2 MB", lastModified: "Dec 22, 2024", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Product/UI-UX%20Mockups%20(Consumer%20%26%20Investor%20Dashboards)/Software%20Stack%20Overview_%20AmbientSense%20AI%20and%20Platform%20Architecture.pdf" },
                  { id: "ai_model_sense", name: "AI-ML Model Overview (Energy Harvesting Optimization).pdf", type: "pdf", size: "4.1 MB", lastModified: "Jan 3, 2025", accessLevel: "investor" },
                ]
              },
              {
                id: "00_vortex_03_tech_architecture_charge",
                title: "AmbientCharge X1",
                description: "AmbientCharge X1 architecture documentation",
                documents: [
                  { id: "architecture_charge", name: "Product Architecture Diagram (AmbietCharge X1).pdf", type: "pdf", size: "2.8 MB", lastModified: "Dec 28, 2024", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Product/Product%20Architecture%20Diagram%20(AmbietCharge%20X1).pdf/Product%20Architecture%20Diagram_%20AmbientCharge%20X1%20-%20Multi-Source%20Intelligence%20Module%20(1).pdf" },
                ],
                subfolders: [
                  {
                    id: "00_vortex_03_tech_architecture_charge_whitepaper",
                    title: "White Paper",
                    description: "AmbientCharge X1 white paper documentation",
                    documents: [
                      { id: "whitepaper_charge", name: "Technical White Paper (AmbientCharge X1 v3.2).pdf", type: "pdf", size: "8.4 MB", lastModified: "Jan 12, 2025", accessLevel: "investor" },
                    ]
                  }
                ]
              },
              {
                id: "00_vortex_03_tech_architecture_connect",
                title: "AmbientConnect X1",
                description: "AmbientConnect X1 architecture documentation",
                documents: [
                  { id: "architecture_connect", name: "Product Architecture Diagram (AmbietConnect X1).pdf", type: "pdf", size: "2.8 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://storage.googleapis.com/ambient-energy/Product/Product%20Architecture%20Diagram%20(AmbietConnect%20X1)./Product%20Architecture%20Diagram_%20AmbientConnect%20X1%20-%20Enterprise%20Communication%20Sleeve.pdf" },
                ],
                subfolders: [
                  {
                    id: "00_vortex_03_tech_architecture_connect_whitepaper",
                    title: "White Paper",
                    description: "AmbientConnect X1 white paper documentation",
                    documents: [
                      { id: "whitepaper_connect", name: "Technical White Paper (AmbientConnect X1 v3.2).pdf", type: "pdf", size: "8.4 MB", lastModified: "Jan 12, 2025", accessLevel: "investor" },
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: "00_vortex_03_tech_scientific",
            title: "Peer Reviewed Research Studies",
            description: "Scientific research papers, technical publications, and academic validation",
            documents: [],
            subfolders: [
              {
                id: "00_vortex_03_tech_scientific_sanad",
                title: "Dr. Mohamed (Mohamad) Sanad - Antenna & RF Engineering",
                description: "Peer-reviewed publications by Dr. Mohamed Sanad covering antenna design, MIMO systems, and wireless communications",
                documents: [
                  { id: "sanad_leo_satellites_vortex", name: "A review - Performance of multibeam dual parabolic cylindrical reflector antennas in LEO satellites (2024).pdf", type: "pdf", size: "2.4 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://www.itu.int/pub/S-JNL-VOL5.ISSUE2-2024-A16" },
                  { id: "sanad_mimo_lte_vortex", name: "Novel wideband MIMO antennas that can cover the whole LTE spectrum in handsets and portable computers (2014).pdf", type: "pdf", size: "3.1 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3914584/" },
                  { id: "sanad_dual_resonant_vortex", name: "Low-Interference Dual Resonant Antenna Configurations for Multistandard Multifunction Handsets (2012).pdf", type: "pdf", size: "2.8 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://onlinelibrary.wiley.com/doi/10.1155/2012/407973" },
                  { id: "sanad_ebg_antenna_vortex", name: "A Novel Internal Dual-Polarized EBG Antenna for Indoor Reception of UHF Digital TV Broadcasting (2012).pdf", type: "pdf", size: "2.6 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://onlinelibrary.wiley.com/doi/10.1155/2012/873126" },
                  { id: "sanad_uhf_antenna_vortex", name: "A 470 to 960 MHz Resonant Antenna - Covering UHF Mobile TV and CDMA-GSM without Tuning Circuits (2010).pdf", type: "pdf", size: "1.9 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://www.empire-egypt.com/am/library/pdfs/mwj201011-c0306306ad.pdf" },
                  { id: "sanad_orthogonal_antenna_vortex", name: "A Single Port Orthogonally Polarized Antenna for Handsets, IoT Terminals and Vehicles (2020).pdf", type: "pdf", size: "2.2 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://www.researchgate.net/publication/342793807_A_Single_Port_Orthogonally_Polarized_Antenna_for_Handsets_IoT_Terminals_and_Vehicles" },
                  { id: "sanad_multibeam_repeater_vortex", name: "A Multibeam Passive Repeater Using Dual Parabolic Cylindrical Reflector Antennas (2025).pdf", type: "pdf", size: "2.5 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://2025.apsursi.org/view_paper.php?PaperNum=2456" },
                  { id: "sanad_foldable_antenna_vortex", name: "A Novel Foldable-Deployable Base Station Antenna for All Generations of Wireless Applications (2012).pdf", type: "pdf", size: "3.4 MB", lastModified: "Jan 15, 2025", accessLevel: "public", url: "https://www.academia.edu/124523751/A_Novel_Foldable_Deployable_Base_Station_Antenna_for_All_Generations_of_Wireless_Applications_including_the_Whole_LTE_Spectrum" },
                ]
              },
              {
                id: "00_vortex_03_tech_scientific_energy_harvesting",
                title: "Energy Harvesting & Wireless Power Transfer",
                description: "Academic research on RF energy harvesting, rectenna systems, and wireless power transmission",
                documents: [
                  { id: "energy_harvest_survey", name: "Radio Frequency Energy Harvesting Technologies - IEEE Survey (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "rectenna_efficiency", name: "High-Efficiency Rectenna Design - IEEE Research (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "wpt_applications", name: "Wireless Power Transfer Technologies - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "multiband_harvesting", name: "Multiband RF Energy Harvesting - MDPI Sensors (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "metamaterial_harvesters", name: "Metamaterial-Enhanced Harvesters - Nature (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                ]
              },
              {
                id: "00_vortex_03_tech_scientific_ai_optimization",
                title: "AI/ML for Energy Systems Optimization",
                description: "Research on machine learning, neural networks, and AI for energy management",
                documents: [
                  { id: "ai_energy_management", name: "Machine Learning for Energy Management - ScienceDirect (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "neural_power_prediction", name: "Deep Neural Networks for Load Forecasting - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "reinforcement_energy", name: "Reinforcement Learning for Energy Optimization - arXiv (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "federated_learning_iot", name: "Federated Learning for IoT Networks - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "ai_battery_management", name: "AI-Driven Battery Management - ScienceDirect (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                ]
              },
              {
                id: "00_vortex_03_tech_scientific_5g_6g",
                title: "5G/6G Communications & Next-Gen Networks",
                description: "Research on 5G/6G technology, massive MIMO, beamforming, and next-generation wireless systems",
                documents: [
                  { id: "6g_vision", name: "6G Wireless Communications Vision - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "massive_mimo", name: "Massive MIMO for 5G and Beyond - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "beamforming_ml", name: "ML-Based Beamforming for 5G/6G - arXiv (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "thz_communications", name: "Terahertz Communications for 6G - Nature (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "reconfigurable_surfaces", name: "Intelligent Reconfigurable Surfaces - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                ]
              },
              {
                id: "00_vortex_03_tech_scientific_quantum_security",
                title: "Quantum Cryptography & Post-Quantum Security",
                description: "Research on quantum key distribution, post-quantum cryptography, and quantum-safe communications",
                documents: [
                  { id: "qkd_networks", name: "Quantum Key Distribution Networks - Nature (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "post_quantum_crypto", name: "Post-Quantum Cryptography Standards - NIST (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "quantum_blockchain", name: "Quantum-Resistant Blockchain - arXiv (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "lattice_cryptography", name: "Lattice-Based Cryptography - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "quantum_random", name: "Quantum Random Number Generation - Nature (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                ]
              },
              {
                id: "00_vortex_03_tech_scientific_iot_edge",
                title: "IoT & Edge Computing",
                description: "Research on Internet of Things, edge computing, and distributed energy management",
                documents: [
                  { id: "edge_ai", name: "Edge AI for Real-Time IoT - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "iot_energy_efficient", name: "Energy-Efficient IoT Protocol Design - MDPI (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "fog_computing", name: "Fog Computing for Energy Systems - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "low_power_design", name: "Ultra-Low Power Circuit Design - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "battery_free_iot", name: "Battery-Free IoT Devices - Nature (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                ]
              },
              {
                id: "00_vortex_03_tech_scientific_satellite",
                title: "Satellite Communications & Space Technology",
                description: "Research on LEO/MEO satellite systems, space-based communications, and orbital energy systems",
                documents: [
                  { id: "leo_constellation", name: "LEO Satellite Constellations - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "space_solar", name: "Space-Based Solar Power - ScienceDirect (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "satellite_iot", name: "Satellite IoT for Energy Monitoring - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "inter_satellite", name: "Inter-Satellite Optical Communications - Nature (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "orbital_debris", name: "Space Debris Mitigation - ScienceDirect (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                ]
              },
              {
                id: "00_vortex_03_tech_scientific_blockchain",
                title: "Blockchain & Distributed Ledger for Energy",
                description: "Research on blockchain applications in energy trading, smart contracts, and decentralized systems",
                documents: [
                  { id: "energy_blockchain", name: "Blockchain for P2P Energy Trading - ScienceDirect (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "smart_contracts_energy", name: "Smart Contracts for Energy Transactions - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "dag_energy", name: "DAG for Energy Networks - arXiv (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "carbon_credits", name: "Blockchain Carbon Credit Trading - MDPI (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                  { id: "consensus_energy", name: "Energy-Efficient Consensus Mechanisms - IEEE (Contact for Access)", type: "pdf", size: "TBD", lastModified: "Jan 15, 2025", accessLevel: "public" },
                ]
              }
            ]
          }
        ]
      },
      {
        id: "01_market",
        title: "01 Market",
        description: "Market related documents and analysis",
        documents: [],
        subfolders: []
      },
      {
        id: "02_financials",
        title: "02 Financials",
        description: "Financial reports and projections",
        documents: [],
        subfolders: []
      },
      {
        id: "04_governance",
        title: "04 Governance",
        description: "Governance and compliance documents",
        documents: [],
        subfolders: []
      },
      {
        id: "05_partnerships",
        title: "05 Partnerships",
        description: "Partnership agreements and related documents",
        documents: [],
        subfolders: []
      },
      {
        id: "06_regulatory",
        title: "06 Regulatory",
        description: "Regulatory filings and correspondence",
        documents: [],
        subfolders: []
      },
      {
        id: "07_ip",
        title: "07 Intellectual Property",
        description: "Additional IP documents",
        documents: [],
        subfolders: []
      },
      {
        id: "08_technology",
        title: "08 Technology",
        description: "Technology whitepapers and technical documentation",
        documents: [],
        subfolders: []
      },
      {
        id: "09_operations",
        title: "09 Operations",
        description: "Operational documents and reports",
        documents: [],
        subfolders: []
      },
      {
        id: "10_hr",
        title: "10 Human Resources",
        description: "HR policies and employee documents",
        documents: [],
        subfolders: []
      },
      {
        id: "11_legal",
        title: "11 Legal",
        description: "Legal agreements and contracts",
        documents: [],
        subfolders: []
      }
    ]
  },
  {
    id: "01_other",
    title: "01 - Other Top Level Folder",
    description: "Other top-level folders and documents",
    documents: [],
    subfolders: []
  }
];
