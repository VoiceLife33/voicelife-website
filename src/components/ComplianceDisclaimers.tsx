import React from "react";
import { AlertTriangle, Info } from "lucide-react";
import { Card } from "@/components/ui/card";

/**
 * Reusable compliance disclaimer components for legal and regulatory notices
 * Used across pages mentioning IPO, financial projections, or product pre-orders
 */

export const ForwardLookingStatementDisclaimer = () => (
  <Card className="p-4 bg-amber-950/20 border-amber-900/30 backdrop-blur-sm">
    <div className="flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-amber-200 text-sm mb-2">Forward-Looking Statements</h3>
        <p className="text-xs text-amber-100/80 leading-relaxed">
          This page contains forward-looking statements regarding potential public market opportunities, revenue targets, 
          product delivery timelines, performance specifications, and future equity opportunities. These statements involve 
          significant risks and uncertainties, including but not limited to: regulatory approval delays, manufacturing challenges, 
          market adoption risks, partnership execution risk, competitive dynamics, macroeconomic conditions, and technology 
          development uncertainties. Actual results may differ materially from those expressed or implied. Historical 
          pilot validation and partner relationships do not guarantee future commercial success or regulatory approval. 
          Any investment opportunities, if offered, will be subject to federal and state securities regulations and may not be 
          available to all participants. <strong>This is not an offer to sell securities.</strong>
        </p>
      </div>
    </div>
  </Card>
);

export const FCCRegulatoryNotice = () => (
  <Card className="p-4 bg-red-950/20 border-red-900/30 backdrop-blur-sm">
    <div className="flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-red-200 text-sm mb-2">FCC/CE Regulatory Notice</h3>
        <p className="text-xs text-red-100/80 leading-relaxed">
          The AmbientConnect X1 device is <strong>pending FCC Part 15 and CE certification</strong> and is 
          <strong> not authorized for commercial sale or delivery</strong> until full regulatory approval is 
          obtained. Estimated certification completion: Q2-Q3 2026. Pre-order acceptance does not constitute 
          a guarantee of regulatory approval, and delivery timelines are subject to change based on certification 
          progress. The device may not be marketed, sold, or delivered in the United States or European Union 
          until authorization is granted by the respective regulatory bodies.
        </p>
      </div>
    </div>
  </Card>
);

export const CorporateTransparencyNotice = () => (
  <Card className="p-4 bg-slate-800/30 border-slate-700 backdrop-blur-sm">
    <div className="flex items-start gap-3">
      <Info className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-white text-sm mb-2">Corporate Transparency</h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Ambient Energy AI Inc. (formerly TeraNova Energy Inc.) completed a corporate name change in Q4 2024 
          to better reflect our AI-orchestrated wireless power platform. All corporate filings, SEC documents, 
          and historical references to TeraNova Energy Inc. refer to the same legal entity now operating as 
          Ambient Energy AI Inc. This information is provided for investor due diligence and transparency.
        </p>
      </div>
    </div>
  </Card>
);

export const PartnerValidationDisclaimer = () => (
  <Card className="p-4 bg-slate-800/30 border-slate-700 backdrop-blur-sm">
    <div className="flex items-start gap-3">
      <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-white text-sm mb-2">Partner Relationships & Claims Verification</h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          References to strategic partnerships, pilot initiatives, and technical collaborations are subject to verification 
          and ongoing due diligence. These relationships do not constitute commercial endorsements, guaranteed integration 
          commitments, or representation that partner companies have validated all product claims or financial projections. 
          Any capital arrangement references are preliminary, non-binding, and subject to final negotiation and execution. 
          Partner mentions do not imply equity investment, formal product endorsement, or guaranteed commercial outcomes.
        </p>
      </div>
    </div>
  </Card>
);

export const NonSecurityNotice = () => (
  <Card className="p-4 bg-slate-800/30 border-slate-700 backdrop-blur-sm">
    <div className="flex items-start gap-3">
      <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-white text-sm mb-2">Not an Offer to Sell Securities</h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          This pre-order is for a consumer product only and does not constitute an offer to sell, or a 
          solicitation of an offer to buy, any securities. "Priority Status for future equity opportunities" 
          and "Future Product Credit" are promotional benefits contingent on future company performance and 
          funding events. Any future equity offering will be conducted in compliance with Regulation D, 
          Regulation A+, or other applicable securities laws, with proper registration or exemption. Pre-order 
          participants are purchasing a product, not an investment.
        </p>
      </div>
    </div>
  </Card>
);

export const IPODisclaimerBanner = () => (
  <div className="bg-gradient-to-r from-amber-900/30 via-amber-800/30 to-amber-900/30 border-y border-amber-700/30 py-2 px-4">
    <p className="text-xs text-center text-amber-200/90 max-w-5xl mx-auto">
      <strong>Important:</strong> References to a planned 2026 IPO are forward-looking statements subject to 
      market conditions, regulatory approval, and SEC review. There is no guarantee an IPO will occur. Past 
      performance and current partnerships do not guarantee future results. See full disclaimers below.
    </p>
  </div>
);
