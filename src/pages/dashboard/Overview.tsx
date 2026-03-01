import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, AreaChart, Area
} from 'recharts';
import { Target, BookOpen, TrendingUp, Play, ChevronRight, BrainCircuit } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';

const marketTrendsData = [
  { name: 'JAN', value: 400 },
  { name: 'FEB', value: 550 },
  { name: 'MAR', value: 600 },
  { name: 'APR', value: 580 },
  { name: 'MAY', value: 800 },
  { name: 'JUN', value: 700 },
];

const skillProficiencyData = [
  { subject: 'CODING', A: 120, fullMark: 150 },
  { subject: 'UI/UX', A: 98, fullMark: 150 },
  { subject: 'DATA', A: 86, fullMark: 150 },
  { subject: 'CLOUD', A: 99, fullMark: 150 },
  { subject: 'LS', A: 85, fullMark: 150 },
  { subject: 'PM', A: 65, fullMark: 150 },
];

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Analytics Dashboard</h1>
        <p className="text-[#6B7280]">Track your skill development and career progression in real-time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#6B7280]">Career Match Score</CardTitle>
            <Target className="w-4 h-4 text-[#4F46E5]" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-3xl font-bold">92.4%</div>
              <div className="text-xs font-medium text-green-500">+2.1%</div>
            </div>
            <div className="mt-4 h-2 w-full bg-[#F3F4F6] rounded-full overflow-hidden">
              <div className="h-full bg-[#4F46E5] w-[92.4%] rounded-full"></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#6B7280]">Skill Gap Summary</CardTitle>
            <BookOpen className="w-4 h-4 text-[#4F46E5]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">14 Topics <span className="text-sm font-normal text-[#6B7280]">Remaining</span></div>
            <div className="flex gap-2 mt-4">
              <span className="px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">3 High Priority</span>
              <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded uppercase tracking-wider">11 Growth</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#6B7280]">Roadmap Progress</CardTitle>
            <TrendingUp className="w-4 h-4 text-[#4F46E5]" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-3xl font-bold">78%</div>
              <div className="text-xs font-medium text-green-500">+5.4%</div>
            </div>
            <div className="flex gap-1 mt-4">
              {['JS', 'TS', 'R', 'N+'].map((tag, i) => (
                <div key={tag} className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold border border-[#E5E7EB]",
                  i === 3 ? "bg-[#4F46E5] text-white border-transparent" : "bg-white text-[#6B7280]"
                )}>
                  {tag}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Career Market Trends</CardTitle>
              <CardDescription>Demand for your twin profile over the last 6 months</CardDescription>
            </div>
            <select className="text-xs border border-[#E5E7EB] rounded px-2 py-1 bg-white outline-none">
              <option>Last 6 months</option>
            </select>
          </CardHeader>
          <CardContent className="h-[300px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={marketTrendsData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: '#9CA3AF'}} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#4F46E5" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  dot={{ r: 4, fill: '#4F46E5', strokeWidth: 2, stroke: '#FFF' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill Proficiency</CardTitle>
            <CardDescription>Competency across core domains</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillProficiencyData}>
                <PolarGrid stroke="#F3F4F6" />
                <PolarAngleAxis dataKey="subject" tick={{fontSize: 10, fill: '#9CA3AF'}} />
                <Radar
                  name="Engineering"
                  dataKey="A"
                  stroke="#4F46E5"
                  fill="#4F46E5"
                  fillOpacity={0.1}
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="w-full space-y-2 mt-4">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#4F46E5]"></div>
                  <span className="text-[#6B7280]">Engineering</span>
                </div>
                <span className="font-bold">94%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#D1D5DB]"></div>
                  <span className="text-[#6B7280]">Leadership</span>
                </div>
                <span className="font-bold">72%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Upcoming Simulations</CardTitle>
          <Button variant="ghost" size="sm" className="text-[#4F46E5]">View All</Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { title: 'React Advanced Patterns', type: 'Simulation', duration: '45 mins', icon: BrainCircuit, color: 'bg-blue-50 text-blue-600', action: 'Start' },
            { title: 'System Architecture Review', type: 'Case Study', duration: '60 mins', icon: TrendingUp, color: 'bg-green-50 text-green-600', action: 'Resume' },
          ].map((sim, i) => (
            <div key={sim.title} className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
              <div className="flex items-center gap-4">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", sim.color)}>
                  <sim.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{sim.title}</div>
                  <div className="text-xs text-[#6B7280]">{sim.type} • {sim.duration}</div>
                </div>
              </div>
              <Button variant={sim.action === 'Start' ? 'primary' : 'secondary'} size="sm">
                {sim.action}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
