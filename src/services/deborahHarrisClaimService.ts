/**
 * deborahHarrisClaimService.ts
 * Nimbus Roofing & General Contractors - Forensic Insurance Claim & Supplement Engine
 * Client implementation of Deborah Harris / Horace Mann Insurance Reconciliation
 */

export interface ClaimLineItem {
  item_id: number;
  category: 'Roofing' | 'Roofing System' | 'Code Requirement' | 'Specialty Trade' | 'Peripherals' | 'Compliance';
  description: string;
  carrier_qty: number;
  carrier_unit: string;
  carrier_rate: number;
  carrier_total: number;
  nimbus_qty: number;
  nimbus_unit: string;
  nimbus_rate: number;
  nimbus_total: number;
  upgrade_code_note: string;
  code_citation?: string;
  trade_partner?: string;
}

export interface ClaimFinancialSummary {
  carrier_base: number;
  nimbus_base: number;
  variance_base: number;

  tax_rate: number;
  carrier_tax: number;
  nimbus_tax: number;
  variance_tax: number;

  overhead_rate: number;
  carrier_overhead: number;
  nimbus_overhead: number;
  variance_overhead: number;

  profit_rate: number;
  carrier_profit: number;
  nimbus_profit: number;
  variance_profit: number;

  carrier_rcv: number;
  nimbus_rcv: number;
  variance_rcv: number;

  depreciation: number;
  carrier_acv: number;
  nimbus_acv: number;
  variance_acv: number;

  deductible: number;
  carrier_net: number;
  nimbus_net: number;
  variance_net: number;
}

export const INITIAL_DEBORAH_HARRIS_ITEMS: ClaimLineItem[] = [
  {
    item_id: 1,
    category: 'Roofing',
    description: 'Tear-Off / Complete Deck Removal of Existing Shingles',
    carrier_qty: 34.71,
    carrier_unit: 'SQ',
    carrier_rate: 68.23,
    carrier_total: 2368.26,
    nimbus_qty: 34.71,
    nimbus_unit: 'SQ',
    nimbus_rate: 78.50,
    nimbus_total: 2724.74,
    upgrade_code_note: 'Market rate adjustment for 10-man tactical team deck tear-off and multi-point substrate inspection.',
    code_citation: 'OSHA 1926.501 Fall Protection / IRC Deck Audit',
    trade_partner: 'Nimbus Internal Tactical Crew'
  },
  {
    item_id: 2,
    category: 'Roofing System',
    description: 'Owens Corning Duration Flex Class 3 Impact-Resistant Shingle Upgrade',
    carrier_qty: 34.71,
    carrier_unit: 'SQ',
    carrier_rate: 285.17,
    carrier_total: 9898.25,
    nimbus_qty: 39.92,
    nimbus_unit: 'SQ',
    nimbus_rate: 325.00,
    nimbus_total: 12974.00,
    upgrade_code_note: 'Product upgrade to Owens Corning Class 3 Impact-Resistant shingles with 15% complex roof geometry waste factor.',
    code_citation: 'UL 2218 Class 3 / ASTM D3462 / EagleView 39.92 SQ Cadastre',
    trade_partner: 'ABC Supply Co. (PO #OC-DFLEX-39SQ)'
  },
  {
    item_id: 3,
    category: 'Code Requirement',
    description: 'IRC R905.2.8.2 Self-Adhering Ice & Water Shield Barrier (Valleys & Eaves)',
    carrier_qty: 0.00,
    carrier_unit: 'LF',
    carrier_rate: 0.00,
    carrier_total: 0.00,
    nimbus_qty: 254.00,
    nimbus_unit: 'LF',
    nimbus_rate: 4.87,
    nimbus_total: 1236.98,
    upgrade_code_note: 'Mandatory Texas Building Code (IRC R905.2.8.2) ice & water barrier installation across eaves, valleys, and vulnerable joints.',
    code_citation: 'IRC 2021 R905.2.8.2 / Fannin County Code',
    trade_partner: 'ABC Supply Co. (WeatherLock Mat)'
  },
  {
    item_id: 4,
    category: 'Specialty Trade',
    description: 'Momentum Solar 16-Panel Photovoltaic Array Extraction & Storage',
    carrier_qty: 0.00,
    carrier_unit: 'EA',
    carrier_rate: 0.00,
    carrier_total: 0.00,
    nimbus_qty: 16.00,
    nimbus_unit: 'EA',
    nimbus_rate: 175.00,
    nimbus_total: 2800.00,
    upgrade_code_note: 'Preferred trade decoupling and secure garage staging of 16 solar panels to prevent debris damage during teardown.',
    code_citation: 'NEC Article 690 / Momentum Solar Warranty Protocol',
    trade_partner: 'Momentum Certified Solar Technicians'
  },
  {
    item_id: 5,
    category: 'Peripherals',
    description: 'Seamless Aluminum Gutters & Downspouts (On-Site Extrusion)',
    carrier_qty: 200.00,
    carrier_unit: 'LF',
    carrier_rate: 11.50,
    carrier_total: 2300.00,
    nimbus_qty: 254.00,
    nimbus_unit: 'LF',
    nimbus_rate: 13.75,
    nimbus_total: 3492.50,
    upgrade_code_note: 'Enrique Gutter Co. mobile rig custom on-site extrusion of 254 LF seamless white aluminum gutters post-roof build.',
    code_citation: 'SMACNA Gutter & Downspout Architectural Manual',
    trade_partner: 'Enrique Gutter Co. (Mobile Rig)'
  },
  {
    item_id: 6,
    category: 'Peripherals',
    description: 'Rear Elevation Custom Window Screens & AC Condenser Fin Combing',
    carrier_qty: 2.00,
    carrier_unit: 'EA',
    carrier_rate: 65.00,
    carrier_total: 130.00,
    nimbus_qty: 4.00,
    nimbus_unit: 'EA',
    nimbus_rate: 85.00,
    nimbus_total: 340.00,
    upgrade_code_note: 'Field data sweep correction: added 4 rear elevation window screens and left elevation fan guard calibration.',
    code_citation: 'Forensic Scope Photo Log Item #SC-04',
    trade_partner: 'Metro Screen & HVAC Restoration'
  },
  {
    item_id: 7,
    category: 'Compliance',
    description: 'City of Trenton / Fannin County Building Permits & Final QA Inspection',
    carrier_qty: 0.00,
    carrier_unit: 'EA',
    carrier_rate: 0.00,
    carrier_total: 0.00,
    nimbus_qty: 1.00,
    nimbus_unit: 'EA',
    nimbus_rate: 350.00,
    nimbus_total: 350.00,
    upgrade_code_note: 'Municipal building permit fees and mandatory post-build 20-point property and attic connection audit.',
    code_citation: 'City of Trenton Ordinance §44-B',
    trade_partner: 'City of Trenton Building Inspectorate'
  }
];

export function computeClaimFinancials(
  items: ClaimLineItem[],
  taxRate: number = 0.0825,
  overheadRate: number = 0.20,
  profitRate: number = 0.10,
  depreciation: number = 4250.00,
  deductible: number = 5000.00
): ClaimFinancialSummary {
  const carrier_base = Number(items.reduce((sum, it) => sum + (it.carrier_qty * it.carrier_rate), 0).toFixed(2));
  const nimbus_base = Number(items.reduce((sum, it) => sum + (it.nimbus_qty * it.nimbus_rate), 0).toFixed(2));
  const variance_base = Number((nimbus_base - carrier_base).toFixed(2));

  const carrier_tax = Number((carrier_base * taxRate).toFixed(2));
  const nimbus_tax = Number((nimbus_base * taxRate).toFixed(2));
  const variance_tax = Number((nimbus_tax - carrier_tax).toFixed(2));

  const carrier_overhead = Number((carrier_base * overheadRate).toFixed(2));
  const nimbus_overhead = Number((nimbus_base * overheadRate).toFixed(2));
  const variance_overhead = Number((nimbus_overhead - carrier_overhead).toFixed(2));

  const carrier_profit = Number((carrier_base * profitRate).toFixed(2));
  const nimbus_profit = Number((nimbus_base * profitRate).toFixed(2));
  const variance_profit = Number((nimbus_profit - carrier_profit).toFixed(2));

  const carrier_rcv = Number((carrier_base + carrier_tax + carrier_overhead + carrier_profit).toFixed(2));
  const nimbus_rcv = Number((nimbus_base + nimbus_tax + nimbus_overhead + nimbus_profit).toFixed(2));
  const variance_rcv = Number((nimbus_rcv - carrier_rcv).toFixed(2));

  const carrier_acv = Number((carrier_rcv - depreciation).toFixed(2));
  const nimbus_acv = Number((nimbus_rcv - depreciation).toFixed(2));
  const variance_acv = Number((nimbus_acv - carrier_acv).toFixed(2));

  const carrier_net = Number((carrier_acv - deductible).toFixed(2));
  const nimbus_net = Number((nimbus_acv - deductible).toFixed(2));
  const variance_net = Number((nimbus_net - carrier_net).toFixed(2));

  return {
    carrier_base,
    nimbus_base,
    variance_base,
    tax_rate: taxRate,
    carrier_tax,
    nimbus_tax,
    variance_tax,
    overhead_rate: overheadRate,
    carrier_overhead,
    nimbus_overhead,
    variance_overhead,
    profit_rate: profitRate,
    carrier_profit,
    nimbus_profit,
    variance_profit,
    carrier_rcv,
    nimbus_rcv,
    variance_rcv,
    depreciation,
    carrier_acv,
    nimbus_acv,
    variance_acv,
    deductible,
    carrier_net,
    nimbus_net,
    variance_net
  };
}

export function generateHoraceMannDemandLetter(
  items: ClaimLineItem[],
  financials: ClaimFinancialSummary,
  options: {
    insuredName?: string;
    propertyAddress?: string;
    claimNumber?: string;
    claimRep?: string;
    carrierName?: string;
    priceList?: string;
    contractorName?: string;
    contractorPhone?: string;
    contractorEmail?: string;
  } = {}
): string {
  const {
    insuredName = 'Deborah Harris',
    propertyAddress = '227 Cheyenne Trl, Trenton, TX 75490',
    claimNumber = 'PR02114498',
    claimRep = 'Paul Teager',
    carrierName = 'Horace Mann Insurance Company',
    priceList = 'TXSH8X_APR26',
    contractorName = 'Nimbus General Contractors, LLC',
    contractorPhone = '(214) 612-6696',
    contractorEmail = 'claims@nimbusroofing.com'
  } = options;

  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return `========================================================================================
FORMAL DEMAND FOR SUPPLEMENTAL SETTLEMENT & STATUTORY RECONCILIATION
========================================================================================
DATE: ${dateStr}
TO: ${carrierName} - Claims Department
ATTENTION: ${claimRep}, Senior Field Claim Representative
EMAIL: claims@horacemann.com / pteager@horacemann.com
CLAIM NUMBER: ${claimNumber}
POLICYHOLDER: ${insuredName}
RISK LOCATION: ${propertyAddress}
REGIONAL PRICING DATABASE: ${priceList}
SUBMITTED BY: ${contractorName}
CONTACT: ${contractorPhone} | ${contractorEmail}

Dear ${claimRep} and Horace Mann Claims Review Board,

Nimbus General Contractors, LLC has been retained by the insured, ${insuredName}, to execute full storm restoration and roof replacement at ${propertyAddress} under Claim #${claimNumber}. 

Upon forensic physical examination of the roof deck, eaves, rakes, solar infrastructure, and peripheral elevations, we have identified significant omissions and quantitative deviations in the initial Horace Mann field adjuster scope. These omissions violate both municipal building codes (City of Trenton / Fannin County) and the International Residential Code (IRC 2021) as adopted in the State of Texas.

This formal demand details a net supplemental settlement delta of +$${financials.variance_net.toLocaleString('en-US', { minimumFractionDigits: 2 })} (RCV Variance: +$${financials.variance_rcv.toLocaleString('en-US', { minimumFractionDigits: 2 })}).

----------------------------------------------------------------------------------------
I. MANDATORY CODE, SCOPE, AND SPECIALTY TRADE OMISSIONS
----------------------------------------------------------------------------------------
${items.map(it => {
  const diff = it.nimbus_total - it.carrier_total;
  return `[ITEM #${it.item_id}] ${it.description}
  * Category: ${it.category}
  * Carrier Scope: ${it.carrier_qty} ${it.carrier_unit} @ $${it.carrier_rate.toFixed(2)} = $${it.carrier_total.toFixed(2)}
  * Nimbus Required Scope: ${it.nimbus_qty} ${it.nimbus_unit} @ $${it.nimbus_rate.toFixed(2)} = $${it.nimbus_total.toFixed(2)}
  * Line Variance: +$${diff.toFixed(2)}
  * Forensic Justification: ${it.upgrade_code_note}
  * Regulatory Citation: ${it.code_citation || 'IRC 2021 / Manufacturer Technical Specification'}
  * Assigned Trade Partner: ${it.trade_partner || 'Certified Nimbus Crew'}
`;
}).join('\n')}

----------------------------------------------------------------------------------------
II. GENERAL CONTRACTOR OVERHEAD & PROFIT (10 & 10) JUSTIFICATION
----------------------------------------------------------------------------------------
Per Texas Department of Insurance (TDI) bulletins and established Texas common law, General Contractor Overhead & Profit (GCO&P) is owed whenever the complexity of a project warrants general contractor coordination across multiple specialty trades. 

This loss involves more than three (3) distinct licensed trade operations:
  1. Roofing Substrate & Owens Corning Duration Flex IR Shingle Installation
  2. Momentum Solar 16-Panel Photovoltaic Array Decouple & Staging
  3. Enrique Gutter Co. Mobile On-Site Seamless Aluminum Extrusion
  4. Metro Screen & HVAC Condenser Coil Fin Restoration
  5. Municipal Permitting & Engineering Compliance Inspection

Failure to apply standard 10% Overhead and 10% Profit across all approved trades constitutes an arbitrary scope reduction.

----------------------------------------------------------------------------------------
III. PROGRAMMATIC FINANCIAL RECONCILIATION SUMMARY
----------------------------------------------------------------------------------------
Line Item Description              | Carrier Scope   | Variance        | Nimbus Forensic Scope
----------------------------------------------------------------------------------------
Base Subtotal                      | $${financials.carrier_base.toFixed(2).padStart(13)} | +$${financials.variance_base.toFixed(2).padStart(12)} | $${financials.nimbus_base.toFixed(2).padStart(13)}
Sales Tax (8.25%)                  | $${financials.carrier_tax.toFixed(2).padStart(13)} | +$${financials.variance_tax.toFixed(2).padStart(12)} | $${financials.nimbus_tax.toFixed(2).padStart(13)}
General Contractor Overhead (20%)  | $${financials.carrier_overhead.toFixed(2).padStart(13)} | +$${financials.variance_overhead.toFixed(2).padStart(12)} | $${financials.nimbus_overhead.toFixed(2).padStart(13)}
General Contractor Profit (10%)    | $${financials.carrier_profit.toFixed(2).padStart(13)} | +$${financials.variance_profit.toFixed(2).padStart(12)} | $${financials.nimbus_profit.toFixed(2).padStart(13)}
----------------------------------------------------------------------------------------
Replacement Cost Value (RCV)       | $${financials.carrier_rcv.toFixed(2).padStart(13)} | +$${financials.variance_rcv.toFixed(2).padStart(12)} | $${financials.nimbus_rcv.toFixed(2).padStart(13)}
Less: Non-Recoverable Depreciation | -$${financials.depreciation.toFixed(2).padStart(12)} |  $0.00        | -$${financials.depreciation.toFixed(2).padStart(12)}
Actual Cash Value (ACV)            | $${financials.carrier_acv.toFixed(2).padStart(13)} | +$${financials.variance_acv.toFixed(2).padStart(12)} | $${financials.nimbus_acv.toFixed(2).padStart(13)}
Less: Homeowner Deductible         | -$${financials.deductible.toFixed(2).padStart(12)} |  $0.00        | -$${financials.deductible.toFixed(2).padStart(12)}
========================================================================================
NET CLAIM SETTLEMENT TOTAL         | $${financials.carrier_net.toFixed(2).padStart(13)} | +$${financials.variance_net.toFixed(2).padStart(12)} | $${financials.nimbus_net.toFixed(2).padStart(13)}
========================================================================================

Please issue supplemental payment for the variance amount of $${financials.variance_net.toLocaleString('en-US', { minimumFractionDigits: 2 })} or contact our office within five (5) business days to coordinate a joint forensic reinspection.

Respectfully submitted,

Dustin Moore, Managing Partner
Nimbus General Contractors, LLC
License / Registry: Collin & Fannin County Commercial & Residential General Contractor
`;
}
