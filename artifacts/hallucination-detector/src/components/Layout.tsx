import React from "react";
import { Link, useRoute } from "wouter";
import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-14 flex items-center">
          <Link href="/" className="flex items-center gap-2 mr-6 text-primary hover:opacity-80 transition-opacity">
            <ShieldAlert className="h-5 w-5" />
            <span className="font-bold tracking-tight text-lg">FactCheck OS</span>
          </Link>
          <nav className="flex items-center gap-1 text-sm font-medium">
            <NavLink href="/">Analyzer</NavLink>
            <NavLink href="/pdf">PDF</NavLink>
            <NavLink href="/history">History</NavLink>
            <NavLink href="/stats">Stats</NavLink>
          </nav>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [isActive] = useRoute(href);
  return (
    <Link
      href={href}
      className={cn(
        "px-3 py-2 rounded-md transition-colors",
        isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}
