/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface HeadlineVariant {
  id: 'A' | 'B' | 'C';
  badge: string;
  headline: string;
  subheadline: string;
}

export const HERO_HEADLINE_VARIANTS: Record<'A' | 'B' | 'C', HeadlineVariant> = {
  A: {
    id: 'A',
    badge: '48-HOUR DIAGNOSTIC AUDIT • P1–P4 ENGINE SUITE',
    headline: 'Dead-stock and aging audits for manufacturing plants.',
    subheadline: 'Isolate dormant SKUs (>180 days), quantify 22% annual carrying-cost burn, and generate factory-floor clearing targets within 48 hours.',
  },
  B: {
    id: 'B',
    badge: 'WORKING CAPITAL RECOVERY • ZERO ERP INTEGRATION',
    headline: 'Dead-stock and aging audits for manufacturing plants.',
    subheadline: 'Turn raw stock register exports into an itemized working-capital release plan across active, slow, and non-moving inventories.',
  },
  C: {
    id: 'C',
    badge: 'CONTROL-TOWER VISIBILITY • FLOOR TO BOARDROOM',
    headline: 'Dead-stock and aging audits for manufacturing plants.',
    subheadline: 'Know which inventory needs attention before your next review with deterministic Pareto floor targets.',
  },
};

export const COLOR_TOKENS = {
  background: '#0B0D10',
  surface: '#12161C',
  border: '#1F2630',
  textPrimary: '#F3F4F6',
  textMuted: '#9CA3AF',
  accentAmber: '#D97706',
};

export const TOP_NAVIGATION = [
  { label: 'Live Sandbox', href: '#sandbox' },
  { label: 'Sample Audit', href: '/audit' },
  { label: 'Methodology', href: '#pipeline' },
  { label: 'Data Security', href: '#trust' },
];

export const TOP_NAV_PRIMARY_BUTTON = {
  label: 'Request Pilot Audit',
  href: '#close',
};

export const FOOTER_SECONDARY_LINKS = [
  { label: 'Sample Audit (/audit)', href: '/audit' },
  { label: 'Iceberg Lab', href: '#sandbox' },
  { label: 'Campaigns', href: '#exposure' },
  { label: 'Privacy & Data Governance Policy', href: '#trust' },
];

export const BUTTON_LABELS = {
  primary: 'Request Pilot Audit',
  secondary: 'Open Sample Report',
};

export const RECONCILED_METRICS = {
  totalValuation: '₹4,82,50,000',
  totalSKUs: 12400,
  activeStock: {
    value: '₹4,31,48,000',
    percent: '89.4%',
    skus: 12335,
    days: '<90d',
  },
  slowMoving: {
    value: '₹32,60,000',
    percent: '6.8%',
    skus: 41,
    days: '90–180d',
    annualBurn: '₹7,17,200/yr',
  },
  nonMoving: {
    value: '₹18,42,000',
    percent: '3.8%',
    skus: 24,
    days: '>180d',
    annualBurn: '₹4,05,240/yr',
  },
  paretoTop5: {
    skusCount: 5,
    totalValue: '₹14,00,000',
    percentOfNonMoving: '76%',
    items: [
      {
        partId: 'PRG-4402-SS',
        description: 'CNC Flange Housing (316SS)',
        daysDormant: 312,
        bookValue: '₹7,77,000',
        annualBurn: '₹1,70,940/yr',
      },
      {
        partId: 'HSG-910-ALU',
        description: 'Die-Cast Gearbox Casing',
        daysDormant: 264,
        bookValue: '₹4,18,000',
        annualBurn: '₹91,960/yr',
      },
      {
        partId: 'VLV-208-BRZ',
        description: 'High-Pressure Manifold Block',
        daysDormant: 238,
        bookValue: '₹82,000',
        annualBurn: '₹18,040/yr',
      },
      {
        partId: 'SHF-774-EN24',
        description: 'Hardened Drive Spline Shaft',
        daysDormant: 215,
        bookValue: '₹65,000',
        annualBurn: '₹14,300/yr',
      },
      {
        partId: 'BRG-512-SKF',
        description: 'Spherical Roller Bearing Unit',
        daysDormant: 194,
        bookValue: '₹58,000',
        annualBurn: '₹12,760/yr',
      },
    ],
    sampleNonPriority: {
      partId: 'GSK-104-VTN',
      description: 'Viton Thermal Seal Kit',
      daysDormant: 189,
      bookValue: '₹37,800',
      annualBurn: '₹8,316/yr',
    },
  },
  topDormantCategory: {
    category: 'Machined Castings & Housings',
    value: '₹11,95,000',
  },
  annualCarryingCostRate: '22%',
};

export const AMBATTUR_SAMPLE_SKUS = [
  { partId: 'PRG-4402-SS', description: 'CNC Flange Housing (316SS)', closingQty: 420, unitCostINR: 1850, lastMovementDate: '2025-10-15' },
  { partId: 'HSG-910-ALU', description: 'Die-Cast Gearbox Casing', closingQty: 110, unitCostINR: 3800, lastMovementDate: '2025-12-01' },
  { partId: 'VLV-208-BRZ', description: 'High-Pressure Manifold Block', closingQty: 40, unitCostINR: 2050, lastMovementDate: '2026-01-05' },
  { partId: 'SHF-774-EN24', description: 'Hardened Drive Spline Shaft', closingQty: 50, unitCostINR: 1300, lastMovementDate: '2026-01-28' },
  { partId: 'BRG-512-SKF', description: 'Spherical Roller Bearing Unit', closingQty: 20, unitCostINR: 2900, lastMovementDate: '2026-02-18' },
  { partId: 'GSK-104-VTN', description: 'Viton Thermal Seal Kit', closingQty: 90, unitCostINR: 420, lastMovementDate: '2026-02-23' },
  { partId: 'PMP-301-RAW', description: 'Hydraulic Pump Assembly', closingQty: 15, unitCostINR: 12500, lastMovementDate: '2026-08-10' },
  { partId: 'FLT-881-HYD', description: 'Hydraulic Oil Filter Cartridge', closingQty: 120, unitCostINR: 650, lastMovementDate: '2026-09-02' },
  { partId: 'NUT-M12-SS3', description: 'Hex Nut M12 SS316 (100pk)', closingQty: 500, unitCostINR: 120, lastMovementDate: '2026-10-14' },
  { partId: 'BLT-M16-88G', description: 'High Tensile Bolt M16x80', closingQty: 350, unitCostINR: 85, lastMovementDate: '2026-11-01' },
  { partId: 'ORNG-70-NBR', description: 'Nitrile O-Ring 70 Shore', closingQty: 800, unitCostINR: 35, lastMovementDate: '2026-11-10' },
  { partId: 'CBL-4C-25MM', description: 'Armoured Copper Cable 4C 2.5mm', closingQty: 200, unitCostINR: 450, lastMovementDate: '2026-11-15' },
  { partId: 'VLV-102-BALL', description: 'SS Ball Valve 1 Inch', closingQty: 60, unitCostINR: 1450, lastMovementDate: '2026-11-18' },
  { partId: 'PNT-EPX-RAL7', description: 'Epoxy Primer Industrial Gray', closingQty: 40, unitCostINR: 2200, lastMovementDate: '2026-11-20' },
  { partId: 'THRM-K-TYPE', description: 'Thermocouple Sensor K-Type', closingQty: 25, unitCostINR: 1800, lastMovementDate: '2026-11-22' },
  { partId: 'ROD-WLD-308L', description: 'TIG Welding Rod 308L 2.4mm', closingQty: 150, unitCostINR: 320, lastMovementDate: '2026-11-24' },
  { partId: 'SLNT-RTV-SIL', description: 'High-Temp RTV Silicone 300g', closingQty: 80, unitCostINR: 480, lastMovementDate: '2026-11-25' },
  { partId: 'GKT-FLG-ANSI', description: 'Spiral Wound Gasket ANSI 150', closingQty: 90, unitCostINR: 620, lastMovementDate: '2026-11-26' },
  { partId: 'FUS-16A-DINC', description: 'DIN Rail Ceramic Fuse 16A', closingQty: 300, unitCostINR: 75, lastMovementDate: '2026-11-28' },
  { partId: 'LUB-ISO-VG68', description: 'Hydraulic Oil ISO VG68 20L', closingQty: 18, unitCostINR: 4800, lastMovementDate: '2026-11-29' },
];
