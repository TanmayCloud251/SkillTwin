import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCircle, 
  PlayCircle, 
  BarChart3, 
  Map, 
  Settings,
  ArrowUpCircle,
  BrainCircuit
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Sidebar() {
  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: UserCircle, label: 'My Twin', path: '/dashboard/twin' },
    { icon: PlayCircle, label: 'Simulations', path: '/dashboard/simulations' },
    { icon: BarChart3, label: 'Skills', path: '/dashboard/skills' },
    { icon: Map, label: 'Roadmaps', path: '/dashboard/roadmaps' },
  ];

  return (
    <aside className="w-64 border-r border-[#E5E7EB] flex flex-col h-screen sticky top-0 bg-white">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-[#0A0A0A] rounded-lg flex items-center justify-center">
          <BrainCircuit className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight">SkillTwin</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "sidebar-item",
                isActive && "sidebar-item-active"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[#E5E7EB] space-y-4">
        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            cn(
              "sidebar-item",
              isActive && "sidebar-item-active"
            )
          }
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </NavLink>  
      </div>
    </aside>
  );
}
