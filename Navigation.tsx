import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { PenTool, BookOpen, GraduationCap, MessageCircle, Languages, Volume2, HelpCircle } from "lucide-react";

const navigationItems = [
  {
    name: "Write Chinese",
    href: "/write",
    icon: PenTool,
  },
  {
    name: "Vocabulary", 
    href: "/vocabulary",
    icon: BookOpen,
  },
  {
    name: "Grammar & Tests",
    href: "/grammar", 
    icon: GraduationCap,
  },
  {
    name: "声音练习",
    href: "/sound",
    icon: Volume2,
  },
  {
    name: "Practice with AI",
    href: "/chat",
    icon: MessageCircle,
  },
  {
    name: "汉语翻译",
    href: "/zhongwen",
    icon: Languages,
  },
  {
    name: "How to Use",
    href: "/how-to-use",
    icon: HelpCircle,
  }
];

export const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/write") {
      return location.pathname === "/" || location.pathname === "/write";
    }
    return location.pathname === path;
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 flex-shrink-0">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">洪</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-foreground">洪练习</span>
              <p className="text-xs text-muted-foreground">Learn Chinese</p>
            </div>
          </Link>
          
          <div className="flex items-center space-x-1 overflow-x-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap",
                    active 
                      ? "bg-primary text-primary-foreground shadow-md" 
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:inline">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};
