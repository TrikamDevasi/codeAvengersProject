import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Download, Share2, RotateCcw, AlertCircle, Info, TrendingUp, Shield } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import Button from '../components/ui/Button';
import { useTheme } from '../contexts/ThemeContext';

// Mock Data for the chart
const mockNavData = [
  { year: '2019', value: 100 },
  { year: '2020', value: 115 },
  { year: '2021', value: 135 },
  { year: '2022', value: 125 },
  { year: '2023', value: 150 },
  { year: '2024', value: 175 },
];

// Read a CSS custom property value from the document root
function getToken(token: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

export default function Report() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Dynamic chart colors that update with theme
  const chartColors = {
    grid: theme === 'dark' ? '#292524' : '#F5F5F3',
    axis: theme === 'dark' ? '#57534E' : '#A8A29E',
    tooltipBg: theme === 'dark' ? '#1C1917' : '#FFFFFF',
    tooltipBorder: theme === 'dark' ? '#292524' : '#E7E5E4',
    line: theme === 'dark' ? '#D97757' : '#B2533E',
    dot: theme === 'dark' ? '#D97757' : '#B2533E',
    dotStroke: theme === 'dark' ? '#1C1917' : '#FFFFFF',
    tooltipText: theme === 'dark' ? '#F5F5F4' : '#1C1917',
  };

  return (
    <div style={{ backgroundColor: 'var(--theme-bg)' }} className="min-h-screen font-sans pb-24 antialiased">
      {/* Top Nav */}
      <header style={{ backgroundColor: 'var(--theme-surface)', borderBottomColor: 'var(--theme-border)' }} className="border-b sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div style={{ color: 'var(--theme-text)' }} className="font-serif font-semibold tracking-tight">Aura Briefing</div>
          <div className="flex gap-2.5">
            <Button variant="ghost" size="sm" className="text-xs uppercase tracking-wider font-semibold" icon={<Share2 size={14} />}>Share</Button>
            <Button variant="outline" size="sm" className="text-xs uppercase tracking-wider font-semibold" icon={<Download size={14} />}>Export PDF</Button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pt-10 space-y-10">
        
        {/* A. Disclaimer Banner — must remain prominent in both themes */}
        <div
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: theme === 'dark' ? '#D97757' : '#E7E5E4',
            color: 'var(--theme-text-muted)',
          }}
          className="rounded-xl p-5 flex gap-3 border"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--theme-brand)' }} />
          <div className="text-[12.5px] leading-relaxed">
            <p style={{ color: 'var(--theme-text)' }} className="font-bold mb-0.5">Educational sandbox environment.</p>
            <p>This briefing analyzes category historical averages for training purposes. All calculations are mathematical context only and do not constitute registered SEBI advisory returns.</p>
          </div>
        </div>

        {!isLoaded ? (
          <div className="animate-pulse space-y-10">
            <div>
              <div style={{ backgroundColor: 'var(--theme-border)' }} className="h-4 rounded w-24 mb-4" />
              <div style={{ backgroundColor: 'var(--theme-border)' }} className="h-8 rounded w-64 mb-3" />
              <div style={{ backgroundColor: 'var(--theme-border)' }} className="h-3 rounded w-48" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }} className="col-span-1 md:col-span-2 rounded-xl border p-6 h-48" />
              <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }} className="rounded-xl border p-6 h-48" />
            </div>
            <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }} className="rounded-xl border p-6 h-64" />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-10"
          >
            {/* Header Section */}
            <div>
              <span style={{ color: 'var(--theme-brand)' }} className="text-[10px] font-bold uppercase tracking-[0.12em] block mb-2">
                Briefing Profile
              </span>
              <h1 style={{ color: 'var(--theme-text)' }} className="font-serif text-3xl font-medium tracking-tight mb-2.5">
                Your Financial Direction
              </h1>
              <p style={{ color: 'var(--theme-text-muted)' }} className="text-xs">Computed from dialogue parameter responses &middot; Updated July 10, 2026</p>
            </div>

            {/* B. Profile Summary & Gauges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', boxShadow: '2px 2px 0px var(--theme-border)' }} className="col-span-1 md:col-span-2 rounded-xl border p-6">
                <h2 style={{ color: 'var(--theme-text)' }} className="text-xs font-semibold uppercase tracking-wider mb-5 flex items-center gap-2">
                  <Info size={14} style={{ color: 'var(--theme-brand)' }} />
                  Investor Summary
                </h2>
                <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs sm:text-[13px]">
                  <div>
                    <span style={{ color: 'var(--theme-text-muted)' }} className="block mb-1">Target Horizon Goal</span>
                    <span style={{ color: 'var(--theme-text)' }} className="font-semibold">Home Down Payment</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--theme-text-muted)' }} className="block mb-1">Allocation Timeline</span>
                    <span style={{ color: 'var(--theme-text)' }} className="font-semibold">Medium (5-7 years)</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--theme-text-muted)' }} className="block mb-1">Risk Allocation Level</span>
                    <span style={{ color: 'var(--theme-text)' }} className="font-semibold">Moderate</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--theme-text-muted)' }} className="block mb-1">Downside Range Limit</span>
                    <span style={{ color: 'var(--theme-text)' }} className="font-semibold">Can handle ~10% variance</span>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', boxShadow: '2px 2px 0px var(--theme-border)' }} className="rounded-xl border p-6 flex flex-col justify-center gap-5">
                <div>
                  <div style={{ color: 'var(--theme-text-muted)' }} className="flex justify-between text-[9px] font-semibold mb-2 uppercase tracking-wide">
                    <span>Cons.</span>
                    <span style={{ color: 'var(--theme-brand)' }}>Mod.</span>
                    <span>Aggr.</span>
                  </div>
                  <div style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }} className="h-1.5 w-full border rounded-full overflow-hidden flex">
                    <div style={{ backgroundColor: 'var(--theme-border)' }} className="h-full w-1/3" />
                    <div style={{ backgroundColor: 'var(--theme-brand)' }} className="h-full w-1/3" />
                    <div style={{ backgroundColor: 'var(--theme-bg)' }} className="h-full w-1/3" />
                  </div>
                </div>
                
                <div>
                  <div style={{ color: 'var(--theme-text-muted)' }} className="flex justify-between text-[9px] font-semibold mb-2 uppercase tracking-wide">
                    <span>Short</span>
                    <span style={{ color: 'var(--theme-brand)' }}>Med.</span>
                    <span>Long</span>
                  </div>
                  <div style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }} className="h-1.5 w-full border rounded-full overflow-hidden flex">
                    <div style={{ backgroundColor: 'var(--theme-border)' }} className="h-full w-1/3" />
                    <div style={{ backgroundColor: 'var(--theme-brand)' }} className="h-full w-1/3" />
                    <div style={{ backgroundColor: 'var(--theme-bg)' }} className="h-full w-1/3" />
                  </div>
                </div>
              </div>
            </div>

            {/* H. AI Explanation */}
            <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', boxShadow: '2px 2px 0px var(--theme-border)' }} className="border rounded-xl p-6">
              <h2 style={{ color: 'var(--theme-text)' }} className="font-serif text-[17px] font-medium mb-3">Contextual Breakdown</h2>
              <div style={{ color: 'var(--theme-text-muted)' }} className="text-xs sm:text-[13.5px] leading-relaxed space-y-3">
                <p>Based on your targets and moderate downside parameters over a 5-7 year period, category data indicates hybrid allocations have historically minimized severe corrections.</p>
                <p>Because your target horizon lies in the medium term, overall market volatility requires a balanced foundation. Too heavy a concentration in small-cap vehicles can lead to drawdowns immediately preceding your goal year, while holding cash risks losses against inflation index parameters.</p>
              </div>
            </div>

            {/* E. Suggested Categories */}
            <div>
              <h2 style={{ color: 'var(--theme-text)' }} className="font-serif text-lg font-medium mb-4">Historically Aligned Categories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CategoryCard 
                  title="Flexi Cap Funds"
                  description="Offers index diversification across large, mid, and small company segments. Aligned for moderate capacity goals."
                  icon={<TrendingUp style={{ color: 'var(--theme-brand)' }} className="w-5 h-5" />}
                />
                <CategoryCard 
                  title="Aggressive Hybrid Funds"
                  description="Maintains allocations across equity growth and debt stability to moderate index drops."
                  icon={<Shield style={{ color: 'var(--theme-brand)' }} className="w-5 h-5" />}
                />
              </div>
            </div>

            {/* G. Charts & F. Historical Metrics */}
            <div>
              <h2 style={{ color: 'var(--theme-text)' }} className="font-serif text-lg font-medium mb-1">Historical Context</h2>
              <p style={{ color: 'var(--theme-text-muted)' }} className="text-xs mb-5">Historical categories parameters index averages observed over 5-year intervals.</p>
              
              <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', boxShadow: '2px 2px 0px var(--theme-border)' }} className="rounded-xl border p-5 mb-5">
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockNavData} margin={{ top: 10, right: 10, bottom: 5, left: -25 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                      <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: chartColors.axis, fontSize: 11 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: chartColors.axis, fontSize: 11 }} dx={-5} domain={['dataMin - 10', 'auto']} />
                      <Tooltip 
                        contentStyle={{
                          borderRadius: '8px',
                          border: `1px solid ${chartColors.tooltipBorder}`,
                          backgroundColor: chartColors.tooltipBg,
                          fontSize: 12,
                          color: chartColors.tooltipText,
                        }}
                        labelStyle={{ color: chartColors.tooltipText }}
                        itemStyle={{ color: chartColors.line }}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={chartColors.line}
                        strokeWidth={2}
                        dot={{ r: 3.5, fill: chartColors.dot, strokeWidth: 1.5, stroke: chartColors.dotStroke }}
                        activeDot={{ r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard label="Historical CAGR" value="11.8%" tooltip="Compound Annual Growth Rate category average." />
                <MetricCard label="Volatility Index" value="14.2%" tooltip="Volatility deviation of returns." />
                <MetricCard label="Max Drawdown" value="-18.5%" tooltip="The largest observed correction drop." isNegative />
                <MetricCard label="Sharpe Ratio" value="1.12" tooltip="Risk-adjusted return ratio value." />
              </div>
            </div>

            {/* I. Limitations & Actions */}
            <div style={{ borderTopColor: 'var(--theme-border)' }} className="border-t pt-8 mt-12 space-y-6">
              <div style={{ color: 'var(--theme-text-soft)' }} className="text-[11px] leading-relaxed max-w-2xl">
                <strong style={{ color: 'var(--theme-text-muted)' }}>Important sandbox limitations:</strong> Data inputs represent category performance metrics and do not reflect specific mutual funds. Real allocations will vary. Taxations, expense loads, and SEBI compliance overrides apply. Always consult with certified SEBI-registered financial planners.
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-center pt-2">
                <Button 
                  variant="neo"
                  onClick={() => navigate('/')}
                  className="text-xs uppercase tracking-wider font-semibold px-6 py-3 cursor-pointer"
                >
                  Done for Now
                </Button>
                
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/assessment')}
                  className="text-xs uppercase tracking-wider font-semibold cursor-pointer"
                  icon={<RotateCcw size={14} strokeWidth={2.5} />}
                >
                  Restart Assessment
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

function CategoryCard({ title, description, icon }: { title: string, description: string, icon: React.ReactNode }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--theme-surface)',
        borderColor: 'var(--theme-border)',
        boxShadow: '2px 2px 0px var(--theme-border)',
      }}
      className="border rounded-xl p-5 hover:-translate-y-0.5 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-3">
        <div style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }} className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0">
          {icon}
        </div>
        <h3 style={{ color: 'var(--theme-text)' }} className="text-[13.5px] font-bold tracking-tight">{title}</h3>
      </div>
      <p style={{ color: 'var(--theme-text-muted)' }} className="text-xs leading-relaxed">{description}</p>
    </div>
  );
}

function AnimatedNumber({ value }: { value: string }) {
  const isPercent = value.includes('%');
  const numValue = parseFloat(value.replace(/[^0-9.-]+/g, ""));
  
  const spring = useSpring(0, { damping: 40, stiffness: 80 });
  const display = useTransform(spring, (current) => {
    const val = current.toFixed(isPercent ? 1 : 2);
    return isPercent ? `${val}%` : val;
  });

  useEffect(() => {
    spring.set(numValue);
  }, [spring, numValue]);

  return <motion.span>{display}</motion.span>;
}

function MetricCard({ label, value, tooltip, isNegative = false }: { label: string, value: string, tooltip: string, isNegative?: boolean }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--theme-surface)',
        borderColor: 'var(--theme-border)',
        boxShadow: '2px 2px 0px var(--theme-border)',
      }}
      className="border rounded-xl p-4 flex flex-col justify-center"
    >
      <span style={{ color: 'var(--theme-text-muted)' }} className="text-[10px] font-semibold uppercase tracking-wider mb-1" title={tooltip}>{label}</span>
      <span
        style={{ color: isNegative ? 'var(--theme-brand)' : 'var(--theme-text)' }}
        className="text-lg font-bold font-mono tracking-tight"
      >
        <AnimatedNumber value={value} />
      </span>
    </div>
  );
}
