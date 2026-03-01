import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BrainCircuit, 
  ArrowRight, 
  Play, 
  BarChart3, 
  Zap, 
  RefreshCw,
  Layout,
  Database,
  Users,
  Globe,
  Twitter,
  Linkedin
} from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card, CardContent } from '@/src/components/ui/Card';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="h-20 border-b border-[#E5E7EB] px-8 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#0A0A0A] rounded-lg flex items-center justify-center">
            <BrainCircuit className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">SkillTwin</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6B7280]">
          <a href="#features" className="hover:text-[#0A0A0A] transition-colors">Features</a>
          <a href="#about" className="hover:text-[#0A0A0A] transition-colors">About</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="primary" size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto text-center">
        <div className="space-y-8 max-w-4xl mx-auto">
          <h1 className="text-7xl font-bold tracking-tighter leading-[1.1]">
            Career Clarity. <br />
            <span className="text-[#94A3B8]">Backed by Simulation.</span>
          </h1>
          <p className="text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
            Experience your future career before you commit. High-fidelity simulations designed for data-driven professional growth and trajectory mapping.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button variant="primary" size="lg" className="px-10">Get Started</Button>
            </Link>
            <Button variant="outline" size="lg" className="px-10">View Demo</Button>
          </div>
        </div>

        {/* Hero Image/Graphic */}
        <div className="mt-20 relative max-w-5xl mx-auto">
          <div className="aspect-[16/9] rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] overflow-hidden shadow-2xl shadow-gray-200/50">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(79,70,229,0.1),transparent)]"></div>
            <div className="p-8 h-full flex flex-col items-center justify-center">
               <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070" 
                alt="Dashboard Preview" 
                className="rounded-xl border border-[#E5E7EB] shadow-lg object-cover w-full h-full opacity-80"
                referrerPolicy="no-referrer"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-[#F9FAFB] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Simulation-Based Planning</h2>
            <p className="text-[#6B7280] text-lg">
              Our monochrome framework ensures focus on what matters: your career trajectory. No distractions, just data-driven insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Layout,
                title: 'Realistic Scenarios',
                description: 'Navigate complex workplace challenges in a risk-free environment. Test your responses to high-stakes decisions.'
              },
              {
                icon: BarChart3,
                title: 'Data-Driven Insights',
                description: 'Receive objective feedback based on industry-standard performance metrics. Know exactly where you stand.'
              },
              {
                icon: RefreshCw,
                title: 'Iterative Growth',
                description: 'Refine your professional approach through repeated simulation cycles. Perfect your skills before the interview.'
              }
            ].map((feature) => (
              <Card key={feature.title} className="bg-white border-[#E5E7EB]">
                <CardContent className="pt-8 space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-[#0A0A0A]" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="bg-[#0A0A0A] rounded-3xl p-16 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500 blur-[120px]"></div>
          </div>
          
          <h2 className="text-5xl font-bold text-white tracking-tight">Ready to twin your future?</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Join 10,000+ professionals using SkillTwin to map their career trajectory with precision.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button variant="gradient" size="lg" className="px-12 h-14 text-lg">Get Started Now</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB] py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#0A0A0A] rounded flex items-center justify-center">
              <BrainCircuit className="text-white w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight">SkillTwin</span>
            <span className="text-[#6B7280] text-sm ml-4">© SkillTwin 2026 </span>
          </div>

          <div className="flex items-center gap-8 text-sm text-[#6B7280]">
            <a href="#" className="hover:text-[#0A0A0A]">Privacy</a>
            <a href="#" className="hover:text-[#0A0A0A]">Terms</a>
            <a href="#" className="hover:text-[#0A0A0A]">Twitter</a>
            <a href="#" className="hover:text-[#0A0A0A]">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
