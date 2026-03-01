import React from 'react';
import { 
  Search, 
  Filter, 
  RefreshCw, 
  Plus, 
  TrendingUp, 
  ArrowRight,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';

const roles = [
  {
    title: 'Software Architect',
    category: 'ENGINEERING ARCHITECTURE',
    match: '95% Match',
    salaryTrend: '+12.4%',
    requirements: ['Microservices', 'Cloud Ops', 'System Design', '+4 more'],
    bars: [20, 40, 60, 80, 100]
  },
  {
    title: 'Product Manager',
    category: 'STRATEGIC LEADERSHIP',
    match: '88% Match',
    salaryTrend: '+8.2%',
    requirements: ['Agile', 'Market Analysis', 'Roadmapping', '+2 more'],
    bars: [15, 30, 45, 70, 90]
  },
  {
    title: 'Data Scientist',
    category: 'ANALYTICAL FOCUS',
    match: '82% Match',
    salaryTrend: '+15.1%',
    requirements: ['Python', 'TensorFlow', 'SQL Mastery', '+5 more'],
    bars: [25, 50, 65, 85, 95]
  },
  {
    title: 'UX Strategy Lead',
    category: 'USER-CENTRIC DESIGN',
    match: '91% Match',
    salaryTrend: '+6.5%',
    requirements: ['User Research', 'Figma', 'Design Systems', '+3 more'],
    bars: [30, 45, 60, 80, 95]
  },
  {
    title: 'Site Reliability Eng.',
    category: 'OPERATIONS & SCALE',
    match: '75% Match',
    salaryTrend: '+10.8%',
    requirements: ['Kubernetes', 'Golang', 'Terraform', '+6 more'],
    bars: [20, 35, 50, 75, 90]
  }
];

export function CareerSimulations() {
  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Zap className="w-3 h-3" />
            Next-Gen Analysis
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Career Simulations</h1>
          <p className="text-[#6B7280] max-w-2xl">
            Predict your trajectory. Analyze market demand and bridge your skill gaps with data-driven career modeling.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          <Button variant="gradient" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh Data
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-8 border-b border-[#E5E7EB]">
        {['All Paths', 'Engineering', 'Product Strategy', 'Data Science', 'UX Research', 'Leadership'].map((tab, i) => (
          <button 
            key={tab} 
            className={cn(
              "pb-4 text-sm font-medium transition-colors relative",
              i === 0 ? "text-[#0A0A0A]" : "text-[#6B7280] hover:text-[#0A0A0A]"
            )}
          >
            {tab}
            {i === 0 && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4F46E5]"></div>}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <Card key={role.title} className="group hover:border-[#4F46E5] transition-all duration-300">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">{role.category}</div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                </div>
                <div className="px-2 py-1 bg-[#0A0A0A] text-white text-[10px] font-bold rounded uppercase">
                  {role.match}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs mt-4">
                <span className="text-[#6B7280]">SALARY TREND (5Y)</span>
                <span className="text-green-500 font-bold">{role.salaryTrend}</span>
              </div>
              <div className="flex items-end gap-1 h-12 mt-2">
                {role.bars.map((height, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "flex-1 rounded-sm transition-all duration-500",
                      i >= 3 ? "bg-[#4F46E5]" : "bg-[#F3F4F6]"
                    )}
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-3">Core Requirements</div>
              <div className="flex flex-wrap gap-2">
                {role.requirements.map((req) => (
                  <span key={req} className="px-2 py-1 bg-[#F9FAFB] border border-[#E5E7EB] rounded text-[10px] text-[#0A0A0A]">
                    {req}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full group-hover:gradient-cta transition-all duration-300" variant="primary">
                Simulate Role <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}

        <Card className="border-dashed flex flex-col items-center justify-center p-8 text-center space-y-4 hover:bg-[#F9FAFB] transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-full border border-[#E5E7EB] flex items-center justify-center">
            <Plus className="w-6 h-6 text-[#6B7280]" />
          </div>
          <div>
            <div className="font-bold">Custom Simulation</div>
            <p className="text-xs text-[#6B7280] mt-1">Define a unique path based on your goals</p>
          </div>
        </Card>
      </div>

      <div className="bg-[#0A0A0A] rounded-2xl p-8 text-white flex items-center justify-between">
        <div className="space-y-4 max-w-xl">
          <h2 className="text-2xl font-bold">Your Pathway Overview</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Based on your current skill set, transitioning to a <span className="text-white font-semibold">Software Architect</span> role would require 4 months of specialized training in Cloud Infrastructure and distributed systems.
          </p>
          <div className="flex items-center gap-6 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4F46E5]"></div>
              <span className="text-gray-400">Matched: 85%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-600"></div>
              <span className="text-gray-400">Required: 15%</span>
            </div>
          </div>
        </div>
        <Button variant="gradient" className="h-12 px-8">
          View Detailed Roadmap
        </Button>
      </div>
    </div>
  );
}
