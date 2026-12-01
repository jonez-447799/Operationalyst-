import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  FileSpreadsheet,
  Layers,
  CheckCircle2,
  Lock,
  Mail,
  HelpCircle,
  BarChart3,
  Download,
  Upload,
  RefreshCw,
  Building2,
  Cpu,
  Database,
  ExternalLink,
} from 'lucide-react';
import {
  TOP_NAVIGATION,
  TOP_NAV_PRIMARY_BUTTON,
  FOOTER_SECONDARY_LINKS,
  BUTTON_LABELS,
  RECONCILED_METRICS,
  AMBATTUR_SAMPLE_SKUS,
} from './homepageConfig';
import { FactoryAuditModal } from './FactoryAuditModal';

export function CommercialLandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFrameTab, setActiveFrameTab] = useState<'top5' | 'over180' | 'sample'>('top5');
  const [parsedRows, setParsedRows] = useState<typeof AMBATTUR_SAMPLE_SKUS | null>(null);
  const [isSampleLoaded, setIsSampleLoaded] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);

  const handleLoadSample = () => {
    setParsedRows(AMBATTUR_SAMPLE_SKUS);
    setIsSampleLoaded(true);
  };

  const handleDownloadTemplate = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,Part_ID,Part_Description,Closing_Stock_Qty,Unit_Cost_INR,Last_Movement_Date\nPRG-4402-SS,CNC Flange Housing (316SS),420,1850,2025-10-15\nHSG-910-ALU,Die-Cast Gearbox Casing,110,3800,2025-12-01\n';
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Operationalyst_Stock_Export_Template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').slice(1);
      const rows = lines
        .filter((line) => line.trim().length > 0)
        .map((line) => {
          const cols = line.split(',');
          return {
            partId: cols[0]?.trim() || 'UNKNOWN',
            description: cols[1]?.trim() || 'Raw Item',
            closingQty: parseInt(cols[2]?.trim() || '0', 10),
            unitCostINR: parseFloat(cols[3]?.trim() || '0'),
            lastMovementDate: cols[4]?.trim() || '2026-01-01',
          };
        });
      setParsedRows(rows.length > 0 ? rows : AMBATTUR_SAMPLE_SKUS);
      setIsSampleLoaded(true);
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6] font-sans antialiased selection:bg-[#D97706]/30 selection:text-[#F3F4F6]">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#0B0D10]/90 backdrop-blur-md border-b border-[#1F2630]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#D97706] flex items-center justify-center font-bold text-black text-lg">
              O
            </div>
            <span className="font-bold tracking-tight text-lg text-[#F3F4F6]">
              Operationalyst
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#9CA3AF]">
            {TOP_NAVIGATION.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#F3F4F6] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenModal}
              className="bg-[#D97706] hover:bg-[#D97706]/90 text-black font-semibold text-sm px-4 py-2 rounded transition-colors"
            >
              {TOP_NAV_PRIMARY_BUTTON.label}
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO SCREEN (#hero) */}
      <section id="hero" className="py-16 md:py-24 border-b border-[#1F2630]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#12161C] border border-[#1F2630] text-[#D97706] text-xs font-semibold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-[#D97706]"></span>
                Factory Inventory Intelligence
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F3F4F6] tracking-tight leading-tight">
                Dead-stock and aging audits for manufacturing plants.
              </h1>
              <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
                Manufacturing inventory ties up critical liquidity across active stock, slow-moving items, and unmonitored non-moving spares. Operationalyst processes standard 5-column stock exports within 48 hours to pinpoint exact floor clearance targets, calculate carrying cost drag at a strict 22% annual burn rate, and restore working capital to your treasury cleanly.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={handleOpenModal}
                  className="bg-[#D97706] hover:bg-[#D97706]/90 text-black font-bold px-6 py-3 rounded text-sm transition-colors flex items-center gap-2"
                >
                  {BUTTON_LABELS.primary}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/audit"
                  className="bg-[#12161C] hover:bg-[#12161C]/80 text-[#F3F4F6] border border-[#1F2630] font-semibold px-6 py-3 rounded text-sm transition-colors flex items-center gap-2"
                >
                  {BUTTON_LABELS.secondary}
                  <ExternalLink className="w-4 h-4 text-[#9CA3AF]" />
                </a>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs text-[#9CA3AF] border-t border-[#1F2630]/60">
                <ShieldCheck className="w-4 h-4 text-[#D97706]" />
                <span>Reviewed by Snowin Ventures founder directly before report delivery.</span>
              </div>
            </div>

            {/* Right-Side Live HTML app-frame */}
            <div className="lg:col-span-6">
              <div className="bg-[#12161C] border border-[#1F2630] rounded-lg overflow-hidden shadow-2xl">
                {/* Reconciled Header */}
                <div className="bg-[#0B0D10] p-4 border-b border-[#1F2630] grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded bg-[#12161C] border border-[#1F2630]">
                    <div className="text-[#9CA3AF] font-medium">Active (&lt;90d)</div>
                    <div className="text-[#F3F4F6] font-bold text-sm mt-0.5">
                      {RECONCILED_METRICS.activeStock.percent}
                    </div>
                    <div className="text-[10px] text-[#9CA3AF]">
                      {RECONCILED_METRICS.activeStock.value}
                    </div>
                  </div>
                  <div className="p-2 rounded bg-[#12161C] border border-[#1F2630]">
                    <div className="text-[#9CA3AF] font-medium">Slow (90–180d)</div>
                    <div className="text-[#D97706] font-bold text-sm mt-0.5">
                      {RECONCILED_METRICS.slowMoving.percent}
                    </div>
                    <div className="text-[10px] text-[#9CA3AF]">
                      {RECONCILED_METRICS.slowMoving.value}
                    </div>
                  </div>
                  <div className="p-2 rounded bg-[#12161C] border border-[#1F2630]">
                    <div className="text-[#9CA3AF] font-medium">Non-Moving (&gt;180d)</div>
                    <div className="text-red-400 font-bold text-sm mt-0.5">
                      {RECONCILED_METRICS.nonMoving.percent}
                    </div>
                    <div className="text-[10px] text-[#9CA3AF]">
                      {RECONCILED_METRICS.nonMoving.value}
                    </div>
                  </div>
                </div>

                {/* Subviews / Tabs */}
                <div className="flex border-b border-[#1F2630] text-xs font-medium bg-[#0B0D10]/50">
                  <button
                    onClick={() => setActiveFrameTab('top5')}
                    className={`flex-1 py-2.5 px-3 border-b-2 transition-colors ${
                      activeFrameTab === 'top5'
                        ? 'border-[#D97706] text-[#F3F4F6] bg-[#12161C]'
                        : 'border-transparent text-[#9CA3AF] hover:text-[#F3F4F6]'
                    }`}
                  >
                    Priority Top 5 (76%)
                  </button>
                  <button
                    onClick={() => setActiveFrameTab('over180')}
                    className={`flex-1 py-2.5 px-3 border-b-2 transition-colors ${
                      activeFrameTab === 'over180'
                        ? 'border-[#D97706] text-[#F3F4F6] bg-[#12161C]'
                        : 'border-transparent text-[#9CA3AF] hover:text-[#F3F4F6]'
                    }`}
                  >
                    Over 180d Inactive (24)
                  </button>
                  <button
                    onClick={() => setActiveFrameTab('sample')}
                    className={`flex-1 py-2.5 px-3 border-b-2 transition-colors ${
                      activeFrameTab === 'sample'
                        ? 'border-[#D97706] text-[#F3F4F6] bg-[#12161C]'
                        : 'border-transparent text-[#9CA3AF] hover:text-[#F3F4F6]'
                    }`}
                  >
                    Sample Rows (6)
                  </button>
                </div>

                {/* Table View */}
                <div className="p-4 overflow-x-auto min-h-[260px]">
                  {activeFrameTab === 'top5' && (
                    <table className="w-full text-left text-xs text-[#9CA3AF]">
                      <thead className="text-[11px] text-[#F3F4F6] uppercase border-b border-[#1F2630]">
                        <tr>
                          <th className="pb-2">Part ID</th>
                          <th className="pb-2">Description</th>
                          <th className="pb-2 text-right">Age</th>
                          <th className="pb-2 text-right">Book Value</th>
                          <th className="pb-2 text-right">Annual Burn</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1F2630]">
                        {RECONCILED_METRICS.paretoTop5.items.map((item) => (
                          <tr key={item.partId} className="hover:bg-[#0B0D10]/50">
                            <td className="py-2 font-mono text-[#F3F4F6]">{item.partId}</td>
                            <td className="py-2">{item.description}</td>
                            <td className="py-2 text-right font-medium text-amber-400">
                              {item.daysDormant}d
                            </td>
                            <td className="py-2 text-right font-semibold text-[#F3F4F6]">
                              {item.bookValue}
                            </td>
                            <td className="py-2 text-right text-red-400">{item.annualBurn}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeFrameTab === 'over180' && (
                    <div className="space-y-3 text-xs">
                      <div className="p-3 rounded bg-[#0B0D10] border border-[#1F2630] flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-[#F3F4F6]">
                            Non-Moving Inventory Pool (&gt;180 Days)
                          </div>
                          <div className="text-[#9CA3AF] text-[11px] mt-0.5">
                            24 Total SKUs · Carrying Cost Drag: ₹4,05,240/year
                          </div>
                        </div>
                        <div className="text-right font-bold text-[#D97706] text-sm">
                          ₹18,42,000
                        </div>
                      </div>
                      <div className="p-3 rounded bg-[#0B0D10] border border-[#1F2630] flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-[#F3F4F6]">
                            Top Dormant Category
                          </div>
                          <div className="text-[#9CA3AF] text-[11px] mt-0.5">
                            {RECONCILED_METRICS.topDormantCategory.category}
                          </div>
                        </div>
                        <div className="text-right font-bold text-[#F3F4F6] text-sm">
                          {RECONCILED_METRICS.topDormantCategory.value}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeFrameTab === 'sample' && (
                    <table className="w-full text-left text-xs text-[#9CA3AF]">
                      <thead className="text-[11px] text-[#F3F4F6] uppercase border-b border-[#1F2630]">
                        <tr>
                          <th className="pb-2">Part ID</th>
                          <th className="pb-2">Description</th>
                          <th className="pb-2 text-right">Age</th>
                          <th className="pb-2 text-right">Valuation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1F2630]">
                        {AMBATTUR_SAMPLE_SKUS.slice(0, 6).map((sku) => (
                          <tr key={sku.partId}>
                            <td className="py-2 font-mono text-[#F3F4F6]">{sku.partId}</td>
                            <td className="py-2 truncate max-w-[140px]">{sku.description}</td>
                            <td className="py-2 text-right">{sku.lastMovementDate}</td>
                            <td className="py-2 text-right font-medium text-[#F3F4F6]">
                              ₹{(sku.closingQty * sku.unitCostINR).toLocaleString('en-IN')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SANDBOX SCREEN (#sandbox) */}
      <section id="sandbox" className="py-16 md:py-24 border-b border-[#1F2630]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#12161C] border border-[#1F2630] text-[#D97706] text-xs font-semibold uppercase">
              In-Browser Data Sandbox
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              Instant 5-column stock export diagnostic parser.
            </h2>
            <p className="text-[#9CA3AF] text-base leading-relaxed">
              Test your stock register directly in your browser with complete privacy. Operationalyst evaluates standard exports containing Part ID, Part Description, Closing Stock Qty, Unit Cost (INR), and Last Movement Date to generate immediate clear-floor velocity metrics. No external database uploads or ERP credentials are ever requested.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Parser & Controls */}
            <div className="lg:col-span-8 bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F2630] pb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleLoadSample}
                    className="bg-[#D97706] hover:bg-[#D97706]/90 text-black font-bold text-xs px-4 py-2 rounded transition-colors flex items-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Load Ambattur Sample
                  </button>
                  <label className="bg-[#0B0D10] hover:bg-[#0B0D10]/80 text-[#F3F4F6] border border-[#1F2630] font-medium text-xs px-4 py-2 rounded cursor-pointer transition-colors flex items-center gap-2">
                    <Upload className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    Upload Custom CSV
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <button
                  onClick={handleDownloadTemplate}
                  className="text-xs text-[#9CA3AF] hover:text-[#F3F4F6] flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download CSV Template
                </button>
              </div>

              {/* Parsed Output Table */}
              <div className="overflow-x-auto min-h-[200px]">
                {parsedRows ? (
                  <table className="w-full text-left text-xs text-[#9CA3AF]">
                    <thead className="text-[11px] text-[#F3F4F6] uppercase border-b border-[#1F2630]">
                      <tr>
                        <th className="pb-2">Part_ID</th>
                        <th className="pb-2">Part_Description</th>
                        <th className="pb-2 text-right">Closing_Stock_Qty</th>
                        <th className="pb-2 text-right">Unit_Cost_INR</th>
                        <th className="pb-2 text-right">Last_Movement_Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1F2630]">
                      {parsedRows.slice(0, 8).map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#0B0D10]/50">
                          <td className="py-2 font-mono text-[#F3F4F6]">{row.partId}</td>
                          <td className="py-2">{row.description}</td>
                          <td className="py-2 text-right text-[#F3F4F6]">{row.closingQty}</td>
                          <td className="py-2 text-right">₹{row.unitCostINR.toLocaleString('en-IN')}</td>
                          <td className="py-2 text-right font-mono text-[#D97706]">{row.lastMovementDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="py-12 text-center space-y-3">
                    <FileSpreadsheet className="w-10 h-10 text-[#9CA3AF] mx-auto opacity-40" />
                    <p className="text-sm text-[#9CA3AF]">
                      Click "Load Ambattur Sample" or upload a 5-column CSV to execute live in-browser analysis.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Compatible Software Systems */}
            <div className="lg:col-span-4 bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-6">
              <h3 className="text-sm font-semibold text-[#F3F4F6] uppercase tracking-wider">
                Compatible Data Sources
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Seamless export support from all major Indian industrial accounting and ERP platforms without API integrations.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded bg-[#0B0D10] border border-[#1F2630]">
                  <div className="w-8 h-8 rounded bg-[#D97706]/20 text-[#D97706] flex items-center justify-center font-bold text-xs">
                    TP
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F3F4F6]">Tally Prime</div>
                    <div className="text-[10px] text-[#9CA3AF]">Standard Stock Summary export</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded bg-[#0B0D10] border border-[#1F2630]">
                  <div className="w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                    SAP
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F3F4F6]">SAP ERP &amp; S/4HANA</div>
                    <div className="text-[10px] text-[#9CA3AF]">MB52 / MC.BA inventory register</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded bg-[#0B0D10] border border-[#1F2630]">
                  <div className="w-8 h-8 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                    XLS
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F3F4F6]">Microsoft Excel</div>
                    <div className="text-[10px] text-[#9CA3AF]">Raw .xlsx / .csv store ledger</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPOSURE SCREEN (#exposure) */}
      <section id="exposure" className="py-16 md:py-24 border-b border-[#1F2630]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#12161C] border border-[#1F2630] text-[#D97706] text-xs font-semibold uppercase">
              Financial &amp; Operational Exposure
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              Uncovering hidden capital drag across plant leadership.
            </h2>
            <p className="text-[#9CA3AF] text-base leading-relaxed">
              Dormant inventory obscures plant productivity and inflates balance-sheet carrying costs. Operationalyst provides precise, actionable visibility tailored to the core responsibilities of managing directors, plant managers, and stores controllers—aligning corporate financial goals directly with physical shop-floor disposition.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Warehouse High-Contrast Image */}
            <div className="lg:col-span-6 overflow-hidden rounded-lg border border-[#1F2630]">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                alt="Industrial warehouse machined castings and stock storage"
                className="w-full h-80 lg:h-96 object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            {/* 3 Static Role Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-lg bg-[#12161C] border border-[#1F2630] transition-transform duration-200 hover:-translate-y-[2px]">
                <h3 className="text-sm font-bold text-[#F3F4F6] flex items-center justify-between">
                  <span>MD and CFO</span>
                  <span className="text-xs font-normal text-[#D97706]">Capital Liquidity</span>
                </h3>
                <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
                  Convert stagnant line items into liquid working capital while validating inventory write-downs with objective, audit-ready carrying cost calculations.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#12161C] border border-[#1F2630] transition-transform duration-200 hover:-translate-y-[2px]">
                <h3 className="text-sm font-bold text-[#F3F4F6] flex items-center justify-between">
                  <span>Plant Head</span>
                  <span className="text-xs font-normal text-[#D97706]">Floor Operations</span>
                </h3>
                <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
                  Reclaim critical floor space, eliminate obsolete maintenance spares, and prevent accidental re-ordering of dormant stock batches.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#12161C] border border-[#1F2630] transition-transform duration-200 hover:-translate-y-[2px]">
                <h3 className="text-sm font-bold text-[#F3F4F6] flex items-center justify-between">
                  <span>Stores Controller</span>
                  <span className="text-xs font-normal text-[#D97706]">Bin Reconciliation</span>
                </h3>
                <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
                  Standardize bin locations, resolve duplicate part number entries, and execute structured scrap vs. return-to-vendor clearing passes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PIPELINE SCREEN (#pipeline) */}
      <section id="pipeline" className="py-16 md:py-24 border-b border-[#1F2630]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#12161C] border border-[#1F2630] text-[#D97706] text-xs font-semibold uppercase">
              Methodology &amp; Processing Engine
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              Deterministic 6-stage diagnostic pipeline.
            </h2>
            <p className="text-[#9CA3AF] text-base leading-relaxed">
              Our audit framework applies rigorous algorithmic rules directly to raw stock movement histories. By linking exact movement elapsed days with carrying cost multipliers, Operationalyst isolates priority target lists without human bias or manual spreadsheet manipulation.
            </p>
          </div>

          {/* Pulsing 3-Lane Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-4 relative overflow-hidden">
              <div className="w-8 h-8 rounded bg-[#D97706]/20 text-[#D97706] font-bold flex items-center justify-center text-sm">
                01
              </div>
              <h3 className="text-base font-bold text-[#F3F4F6]">5-Column Stock Export</h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Ingests raw stock registers containing Part ID, description, quantity, unit cost, and last movement timestamp.
              </p>
              <div className="w-full h-1 bg-[#D97706] animate-pulse motion-reduce:animate-none rounded-full"></div>
            </div>

            <div className="bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-4 relative overflow-hidden">
              <div className="w-8 h-8 rounded bg-[#D97706]/20 text-[#D97706] font-bold flex items-center justify-center text-sm">
                02
              </div>
              <h3 className="text-base font-bold text-[#F3F4F6]">6-Stage Deterministic Engine</h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Applies velocity tiering (&lt;90d, 90–180d, &gt;180d), calculates carrying burn, and categorizes high-value Pareto items.
              </p>
              <div className="w-full h-1 bg-[#D97706] animate-pulse motion-reduce:animate-none rounded-full"></div>
            </div>

            <div className="bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-4 relative overflow-hidden">
              <div className="w-8 h-8 rounded bg-[#D97706]/20 text-[#D97706] font-bold flex items-center justify-center text-sm">
                03
              </div>
              <h3 className="text-base font-bold text-[#F3F4F6]">Priority Floor Targets</h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Delivers executive briefs and floor-ready check sheets targeting top non-moving valuation for immediate recovery.
              </p>
              <div className="w-full h-1 bg-[#D97706] animate-pulse motion-reduce:animate-none rounded-full"></div>
            </div>
          </div>

          {/* Formula Bar */}
          <div className="bg-[#12161C] border border-[#1F2630] rounded-lg p-4 font-mono text-xs text-center text-[#F3F4F6]">
            <span className="text-[#9CA3AF]">Audit Formula:</span> ΔDays = AsOfDate − LastMovementDate &nbsp;|&nbsp; <span className="text-[#D97706]">AnnualBurn = BookValue × 22%</span>
          </div>
        </div>
      </section>

      {/* 5. DELIVERABLES SCREEN (#deliverables) */}
      <section id="deliverables" className="py-16 md:py-24 border-b border-[#1F2630]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#12161C] border border-[#1F2630] text-[#D97706] text-xs font-semibold uppercase">
              Diagnostic Output Artifacts
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              Audit deliverables engineered for rapid floor action.
            </h2>
            <p className="text-[#9CA3AF] text-base leading-relaxed">
              Every diagnostic engagement produces three synchronized operational artifacts. These deliverables bridge boardroom financial planning with physical store bin clearance, ensuring plant personnel focus strictly on high-impact inventory recovery opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded bg-[#D97706]/20 text-[#D97706] flex items-center justify-center">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#F3F4F6]">Velocity and Aging Workbook</h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Complete SKU-level audit matrix itemizing active (&lt;90d), slow (90-180d), and non-moving (&gt;180d) inventory tiers.
                </p>
              </div>
              <div className="bg-[#0B0D10] border border-[#1F2630] rounded p-3 text-xs space-y-2">
                <div className="flex justify-between text-[#9CA3AF]">
                  <span>Active (89.4%)</span>
                  <span className="text-[#F3F4F6] font-mono">₹4,31,48,000</span>
                </div>
                <div className="flex justify-between text-[#9CA3AF]">
                  <span>Slow (6.8%)</span>
                  <span className="text-[#D97706] font-mono">₹32,60,000</span>
                </div>
                <div className="flex justify-between text-[#9CA3AF]">
                  <span>Non-Moving (3.8%)</span>
                  <span className="text-red-400 font-mono">₹18,42,000</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded bg-[#D97706]/20 text-[#D97706] flex items-center justify-center">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#F3F4F6]">Pareto Floor Check Sheet</h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Targeted action sheet detailing the 5 priority SKUs that account for 76% (₹14,00,000) of total non-moving book value.
                </p>
              </div>
              <div className="bg-[#0B0D10] border border-[#1F2630] rounded p-3 text-xs font-mono space-y-1 text-[#9CA3AF]">
                <div className="text-[#F3F4F6] font-bold">1. PRG-4402-SS (312d) · ₹7,77,000</div>
                <div>2. HSG-910-ALU (264d) · ₹4,18,000</div>
                <div>3. VLV-208-BRZ (238d) · ₹82,000</div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#12161C] border border-[#1F2630] rounded-lg p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded bg-[#D97706]/20 text-[#D97706] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#F3F4F6]">Executive Briefing and Founder Review</h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Strategic narrative summary reviewed directly by Snowin Ventures founder prior to final release.
                </p>
              </div>
              <div className="bg-[#0B0D10] border border-[#1F2630] rounded p-3 text-xs space-y-2">
                <div className="text-[#F3F4F6] font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D97706]" />
                  Founder Signed &amp; Approved
                </div>
                <p className="text-[11px] text-[#9CA3AF]">
                  Direct review ensures 100% data reconciliation before executive presentation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUST SCREEN (#trust) */}
      <section id="trust" className="py-16 md:py-24 border-b border-[#1F2630]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#12161C] border border-[#1F2630] text-[#D97706] text-xs font-semibold uppercase">
              Enterprise Governance &amp; Security
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              Industrial data security by design.
            </h2>
            <p className="text-[#9CA3AF] text-base leading-relaxed">
              Operationalyst operates under strict non-disclosure and data privacy standards tailored for manufacturing enterprise environments. Your proprietary inventory registers are processed through deterministic offline routines without requiring external database write access or persistent cloud storage.
            </p>
          </div>

          {/* 2x2 Static Governance Spec Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-[#12161C] border border-[#1F2630] rounded-lg space-y-3">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#D97706]" />
                <h3 className="text-base font-bold text-[#F3F4F6]">Zero ERP Access</h3>
              </div>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                We work purely with offline 5-column CSV or Excel exports. No API connections, database credentials, or internal network permissions are ever requested.
              </p>
            </div>

            <div className="p-6 bg-[#12161C] border border-[#1F2630] rounded-lg space-y-3">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-[#D97706]" />
                <h3 className="text-base font-bold text-[#F3F4F6]">Vendor Masking</h3>
              </div>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Client stock exports can be anonymized prior to analysis. Part codes and supplier metadata can be masked to preserve commercial confidentiality.
              </p>
            </div>

            <div className="p-6 bg-[#12161C] border border-[#1F2630] rounded-lg space-y-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#D97706]" />
                <h3 className="text-base font-bold text-[#F3F4F6]">14-Day Data Purge</h3>
              </div>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                All raw data files, temporary calculations, and diagnostic workbooks are permanently destroyed 14 days following final report delivery.
              </p>
            </div>

            <div className="p-6 bg-[#12161C] border border-[#1F2630] rounded-lg space-y-3">
              <div className="flex items-center gap-3">
                <Cpu className="w-5 h-5 text-[#D97706]" />
                <h3 className="text-base font-bold text-[#F3F4F6]">Clear Pilot Scope</h3>
              </div>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Fixed 48-hour SLA diagnostic delivery with transparent scope definitions and guaranteed executive-ready floor clearing targets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSE SCREEN & FOOTER (#close + <footer>) */}
      <section id="close" className="py-20 bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F4F6] tracking-tight">
              Ready to recover hidden working capital from your factory floor?
            </h2>
            <p className="text-base text-[#9CA3AF] leading-relaxed">
              Initiate your 48-hour diagnostic audit today. Upload your 5-column stock export or open our interactive sample report to inspect reconciled audit findings immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleOpenModal}
              className="bg-[#D97706] hover:bg-[#D97706]/90 text-black font-bold px-8 py-3.5 rounded text-base transition-colors flex items-center gap-2"
            >
              {BUTTON_LABELS.primary}
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="/audit"
              className="bg-[#12161C] hover:bg-[#12161C]/80 text-[#F3F4F6] border border-[#1F2630] font-semibold px-8 py-3.5 rounded text-base transition-colors flex items-center gap-2"
            >
              {BUTTON_LABELS.secondary}
              <ExternalLink className="w-5 h-5 text-[#9CA3AF]" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1F2630] bg-[#0B0D10] py-12 text-xs text-[#9CA3AF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="font-bold text-[#F3F4F6] text-sm">Operationalyst</div>
              <div>Snowin Ventures · Chennai, Tamil Nadu</div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              {FOOTER_SECONDARY_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-[#F3F4F6] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-[#1F2630]/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px]">
            <div>
              Operationalyst provides diagnostic inventory intelligence and working capital recovery recommendations for manufacturing plants.
            </div>
            <div>Photo via Unsplash.</div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      <FactoryAuditModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
