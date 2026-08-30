import { GlassCard } from '../components/GlassCard';
import { History } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const timelineData = [
  { month: 'Jan', trust: 45, exposure: 2000, event: 'Initial Evidence' },
  { month: 'Feb', trust: 48, exposure: 2000 },
  { month: 'Mar', trust: 55, exposure: 3500, event: 'Payment Discipline' },
  { month: 'Apr', trust: 58, exposure: 3500 },
  { month: 'May', trust: 65, exposure: 5000, event: 'Cash-flow Consistency' },
  { month: 'Jun', trust: 68, exposure: 5000 },
  { month: 'Jul', trust: 72, exposure: 7000, event: 'Business Continuity' },
  { month: 'Aug', trust: 78, exposure: 7000, event: 'Stress Event Survived' },
];

export default function TrustTimeline() {
  

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-navy tracking-tight flex items-center gap-3">
          <History className="text-primary" size={32} />
          Trust Timeline
        </h1>
        <p className="text-muted mt-1 font-medium">Observe how trust and exposure compound over time</p>
      </header>

      <GlassCard className="p-4 md:p-8">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-8 gap-4">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-navy uppercase mb-1">Historical Trajectory</h2>
            <p className="text-sm text-muted">Trust can increase quickly. Exposure must be earned.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-xs font-bold text-navy uppercase tracking-wider">Trust Score</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan" />
              <span className="text-xs font-bold text-navy uppercase tracking-wider">Safe Exposure</span>
            </div>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTrust" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExposure" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22B8CF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22B8CF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(37,99,235,0.1)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
              
              <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} domain={[0, 100]} />
              <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} domain={[0, 15000]} tickFormatter={(val) => `₹${val}`} />
              
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: '12px', border: '1px solid #D6E5FA', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                labelStyle={{ fontWeight: 'bold', color: '#102A56', marginBottom: '8px' }}
                formatter={(value: any, name: any) => {
                  if (name === 'trust') return [`${value} / 100`, 'Trust Score'];
                  if (name === 'exposure') return [`₹${value.toLocaleString()}`, 'Safe Exposure'];
                  return [value, name];
                }}
              />
              
              <Area yAxisId="left" type="monotone" dataKey="trust" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorTrust)" activeDot={{ r: 6, fill: '#102A56', stroke: '#fff', strokeWidth: 2 }} />
              <Area yAxisId="right" type="stepAfter" dataKey="exposure" stroke="#22B8CF" strokeWidth={3} fillOpacity={1} fill="url(#colorExposure)" activeDot={{ r: 6, fill: '#102A56', stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {timelineData.filter(d => d.event).map((d, i) => (
          <GlassCard key={i} className="p-4 border-l-2 border-l-primary/50">
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1">{d.month}</span>
            <p className="font-semibold text-navy text-sm">{d.event}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
