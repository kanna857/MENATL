
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  MessageCircle,
  Calendar,
  ListTodo,
  Settings,
  Brain,
  Zap,
  Globe,
  Focus,
  AlertOctagon
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';

const navItems = [
  { icon: MessageCircle, label: 'Neural Chat', path: '/chat' },
  { icon: Calendar, label: 'Appointments', path: '/appointments' },
  { icon: Focus, label: 'Focus Mode', path: '/focus' },
  { icon: ListTodo, label: 'Health Nexus', path: '/health-hub' },
  { icon: Brain, label: 'AI Core', path: '/ai-core' },
  { icon: Globe, label: 'Neural Updates', path: '/updates' },
  { icon: AlertOctagon, label: 'SOS Emergency', path: '/sos' },
  { icon: Settings, label: 'System Config', path: '/settings' },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-blue-600/20 text-blue-100 border-blue-400/50" : "hover:bg-slate-800/50 text-slate-300 hover:text-blue-100";

  return (
    <Sidebar className={`${state === "collapsed" ? "w-14" : "w-48 md:w-60"} bg-slate-950 border-r border-slate-700/50`} collapsible="icon">
      <SidebarTrigger className="m-2 self-end text-slate-300 hover:text-blue-100" />

      <SidebarContent className="bg-slate-950">
        <div className="p-3 md:p-4 border-b border-slate-700/50">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="relative">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Zap className="w-3 h-3 md:w-4 md:h-4 text-white" />
              </div>
            </div>
            {state !== "collapsed" && (
              <div>
                <h1 className="text-sm md:text-lg font-bold text-white">Aura Neural</h1>
                <p className="text-xs text-cyan-300">QUANTUM INTERFACE</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-400">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-lg transition-all duration-200 ${getNavCls({ isActive })}`
                      }
                    >
                      <item.icon className="h-4 w-4 md:h-5 md:w-5" />
                      {state !== "collapsed" && <span className="font-medium text-sm md:text-base">{item.label}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
