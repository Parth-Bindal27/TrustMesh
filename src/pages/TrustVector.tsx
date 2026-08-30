import { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { trustVector } from '../data/mockData';
import { Info } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ExplainModal } from '../components/ExplainModal';
import { useMode } from '../context/ModeContext';

export default function TrustVector() {
  const { isLender } = useMode();
  const [selectedDim, setSelectedDim] = useState<any>(null);

  const data = trustVector.dimensions.map(dim => ({
    subject: dim.name,
    A: dim.score,
    fullMark: 100,
    ...dim
  }));

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-navy tracking-tight">Trust Vector</h1>
        <p className="text-muted mt-1">{isLender ? "Dimensional breakdown of applicant trust" : "Understanding your financial reliability"}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-2 md:p-6 flex flex-col justify-center min-h-[400px]">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4 px-4 text-center">Multi-dimensional Trust</h3>
          <div className="w-full h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                <PolarGrid stroke="rgba(37,99,235,0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#102A56', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Trust Profile"
                  dataKey="A"
                  stroke="#2563EB"
                  strokeWidth={2}
                  fill="#2563EB"
                  fillOpacity={0.3}
                  activeDot={{ r: 6, fill: '#102A56', stroke: '#fff', strokeWidth: 2, onClick: (_: any, payload: any) => setSelectedDim(payload.payload) }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid #D6E5FA', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#2563EB', fontWeight: 'bold' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-muted mt-2">Click on any node on the radar to explain the score.</p>
        </GlassCard>

        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {trustVector.dimensions.map((dim) => (
            <GlassCard key={dim.name} className="p-5 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => setSelectedDim(dim)}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-navy text-lg">{dim.name}</h3>
                  <p className="text-sm text-primary font-semibold">{dim.score} / 100</p>
                </div>
                <button className="p-2 bg-glassBlue text-primary rounded-full hover:bg-primary hover:text-white transition-colors">
                  <Info size={16} />
                </button>
              </div>
              <p className="text-sm text-muted line-clamp-2 mt-2">{dim.reason}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {selectedDim && (
        <ExplainModal
          isOpen={!!selectedDim}
          onClose={() => setSelectedDim(null)}
          title={selectedDim.name}
          reason={selectedDim.reason}
          evidence={["Extracted from 14 months of cash flow", "Cross-referenced with utility payments"]}
          confidence={88}
        />
      )}
    </div>
  );
}
