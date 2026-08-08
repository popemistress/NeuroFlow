'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from '@/hooks/use-session';
import { motion } from 'framer-motion';
import { BrainCircuit, ChevronDown, Settings, HelpCircle, LogOut, Sparkles, Shield } from 'lucide-react';
import { useAdmin } from '@/hooks/useAdmin';

import { menuLinks } from '@/lib/menu-links';
import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { Button } from '../ui/button';

export function SidebarNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { isAdmin } = useAdmin();

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
  };

  const getUserInitials = () => {
    if (session?.user?.name) {
      return session.user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return 'U';
  };

  const isActive = (path: string, isSubLink?: boolean) => {
    if (path === '#') {return false;}
    
    // For parent links with subLinks, check if the current path starts with the parent's path
    if (linkHasSublinks(path) && !isSubLink) {
        // A special case for /lessons since its infographic page is at /lessons
        // and its guide is at /lessons/guide. We want the parent active for both.
        return pathname.startsWith(path);
    }
    
    // Direct match for all other links
    return pathname === path;
  };

  const linkHasSublinks = (path: string) => {
    const link = menuLinks.find(l => l.path === path);
    return !!(link && link.subLinks);
  }
  
  const isParentActive = (subLinks?: { label: string; path: string }[]) => {
      if (!subLinks) {return false;}
      return subLinks.some(sub => pathname.startsWith(sub.path));
  }


  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <BrainCircuit className="h-8 w-8 text-primary group-hover:text-accent transition-colors" />
          </motion.div>
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              NeuroFlow
            </h2>
            <p className="text-sm text-muted-foreground -mt-1 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              System
            </p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuLinks.map((link) =>
            link.subLinks ? (
              <Collapsible key={link.label} className="w-full" defaultOpen={isParentActive(link.subLinks)}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <div className="flex w-full items-center cursor-pointer">
                      <SidebarMenuButton
                        asChild={link.path !== '#'}
                        isActive={isParentActive(link.subLinks)}
                        tooltip={{
                          children: link.label,
                        }}
                        className="flex-1 justify-start group-data-[collapsible=icon]:w-full"
                      >
                        {link.path === '#' ? (
                          <div className="flex w-full items-center">
                            <link.icon />
                            <span>{link.label}</span>
                          </div>
                        ) : (
                          <Link href={link.path}>
                            <link.icon />
                            <span>{link.label}</span>
                          </Link>
                        )}
                      </SidebarMenuButton>
                      <button className="absolute right-1 top-1.5 p-1 text-sidebar-foreground/70 transition-transform duration-200 hover:text-sidebar-foreground group-data-[state=open]:rotate-180 group-data-[collapsible=icon]:hidden">
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </div>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {link.subLinks.map((subLink) => (
                      <li key={subLink.path}>
                        <SidebarMenuSubButton
                          asChild
                          isActive={isActive(subLink.path, true)}
                        >
                          <Link href={subLink.path} className="flex items-center gap-2 min-w-0">
                            {subLink.featured && (
                              <motion.span
                                className="shrink-0"
                                animate={{
                                  scale: [1, 1.2, 1],
                                  rotate: [0, 10, -10, 0]
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: "easeInOut"
                                }}
                              >
                                ⭐
                              </motion.span>
                            )}
                            <span className="truncate">{subLink.label}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </li>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <SidebarMenuItem key={link.label}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(link.path)}
                  tooltip={{
                    children: link.label,
                  }}
                >
                  <Link href={link.path}>
                    <link.icon />
                    <span>{link.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          )}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <Separator className="my-1" />
        <div className="p-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.button 
                className="flex w-full items-center gap-3 rounded-lg p-2 hover:bg-sidebar-accent transition-colors group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Avatar className="h-9 w-9 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all">
                    <AvatarImage src={session?.user?.image || undefined} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">{getUserInitials()}</AvatarFallback>
                  </Avatar>
                </motion.div>
                <div className="flex flex-col items-start text-left group-data-[collapsible=icon]:hidden">
                  <span className="text-sm font-medium">{session?.user?.name || 'User'}</span>
                  <span className="text-xs text-muted-foreground">{session?.user?.email || ''}</span>
                </div>
              </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {isAdmin && (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/admin">
                      <Shield className="mr-2 h-4 w-4" />
                      Admin Panel
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <HelpCircle className="mr-2 h-4 w-4" />
                Support
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>
    </>
  );
}
