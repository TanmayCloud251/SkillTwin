import React from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ArrowRight, 
  BookOpen, 
  ExternalLink,
  Lock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';

const roadmapSteps = [
  {
    title: 'Foundations of Distributed Systems',
    status: 'completed',
    duration: '2 weeks',
    topics: ['CAP Theorem', 'Eventual Consistency', 'Message Queues']
  },
  {
    title: 'Cloud Native Architecture',
    status: 'current',
    duration: '4 weeks',
    topics: ['Kubernetes Patterns', 'Serverless Design', 'Service Mesh']
  },
  {
    title: 'Advanced System Design',
    status: 'upcoming',
    duration: '6 weeks',
    topics: ['Database Sharding', 'Multi-region Deployment', 'High Availability']
  },
  {
    title: 'Leadership & Strategy',
    status: 'locked',
    duration: '3 weeks',
    topics: ['Stakeholder Management', 'Technical Vision', 'Mentorship']
  }
];

export function RoadmapPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Software Architect Roadmap</h1>
          <p className="text-[#6B7280]">Your personalized path from Senior Engineer to Architect.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <ExternalLink className="w-4 h-4" />
          Export PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          {roadmapSteps.map((step, index) => (
            <div key={step.title} className="relative pl-8">
              {/* Vertical Line */}
              {index !== roadmapSteps.length - 1 && (
                <div className="absolute left-[11px] top-8 bottom-[-24px] w-0.5 bg-[#E5E7EB]"></div>
              )}
              
              {/* Step Indicator */}
              <div className={cn(
                "absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center bg-white z-10",
                step.status === 'completed' ? "border-[#4F46E5] bg-[#4F46E5]" : 
                step.status === 'current' ? "border-[#4F46E5]" : "border-[#E5E7EB]"
              )}>
                {step.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-white" />
                ) : step.status === 'locked' ? (
                  <Lock className="w-3 h-3 text-[#6B7280]" />
                ) : (
                  <div className={cn("w-2 h-2 rounded-full", step.status === 'current' ? "bg-[#4F46E5]" : "bg-transparent")}></div>
                )}
              </div>

              <Card className={cn(
                "transition-all duration-300",
                step.status === 'current' && "border-[#4F46E5] shadow-md"
              )}>
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded",
                        step.status === 'completed' ? "bg-green-50 text-green-600" :
                        step.status === 'current' ? "bg-blue-50 text-blue-600" : "bg-gray-50 text-gray-500"
                      )}>
                        {step.status}
                      </span>
                    </div>
                    <CardDescription>{step.duration} estimated completion</CardDescription>
                  </div>
                  {step.status === 'current' && (
                    <Button variant="gradient" size="sm">Continue Learning</Button>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {step.topics.map(topic => (
                      <div key={topic} className="flex items-center gap-2 px-3 py-1.5 bg-[#F9FAFB] rounded-lg text-xs font-medium border border-[#E5E7EB]">
                        <BookOpen className="w-3 h-3 text-[#6B7280]" />
                        {topic}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Overall Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-4xl font-bold">35%</div>
              <div className="h-2 w-full bg-[#F3F4F6] rounded-full overflow-hidden">
                <div className="h-full bg-[#4F46E5] w-[35%] rounded-full"></div>
              </div>
              <p className="text-xs text-[#6B7280]">You've completed 4 out of 12 modules in this roadmap.</p>
            </CardContent>
          </Card>

          <Card className="bg-[#F9FAFB]">
            <CardHeader>
              <CardTitle className="text-sm">Recommended Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                'Designing Data-Intensive Apps',
                'Clean Architecture by Uncle Bob',
                'AWS Solutions Architect Guide'
              ].map(resource => (
                <div key={resource} className="flex items-center justify-between text-xs group cursor-pointer">
                  <span className="text-[#6B7280] group-hover:text-[#0A0A0A] transition-colors">{resource}</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
