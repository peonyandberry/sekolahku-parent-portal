import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, CalendarCheck, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Brand, BrandMark } from "@/components/common/Brand";
import { DemoBanner } from "@/components/common/DemoNotice";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { DEMO_TODAY, student } from "@/data/demo";
import { fmtDate } from "@/lib/school";
import { cn } from "@/lib/utils";

import { allNavItems, mobileBarItems, navGroups, type NavItem } from "./nav";

function useIsActive() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (to: NavItem["to"]) => (to === "/" ? pathname === "/" : pathname.startsWith(to));
}

function NavLinks({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const isActive = useIsActive();
  return (
    <nav className="flex flex-col gap-6" aria-label="Navigasi utama">
      {navGroups.map((group) => (
        <div key={group.title}>
          {!collapsed && <p className="eyebrow mb-2 px-3">{group.title}</p>}
          <ul className="flex flex-col gap-1">
            {group.items.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      collapsed && "justify-center px-0",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/75 hover:bg-secondary hover:text-sidebar-foreground",
                    )}
                  >
                    <item.icon
                      className={cn(
                        "size-[18px] shrink-0",
                        active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                      )}
                    />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function ChildCard({ collapsed = false }: { collapsed?: boolean }) {
  if (collapsed) {
    return (
      <div className="mx-auto grid size-10 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary" title={student.name}>
        {student.initials}
      </div>
    );
  }
  return (
    <div className="rounded-xl border bg-background p-3">
      <div className="flex items-center gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
          {student.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{student.name}</p>
          <p className="text-xs text-muted-foreground">
            {student.year} · {student.className}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground">Profil murid rekaan untuk demonstrasi.</p>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = useIsActive();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = allNavItems.find((i) => isActive(i.to));
  const moreActive = !mobileBarItems.some((i) => isActive(i.to));

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 lg:flex",
          collapsed ? "w-20" : "w-72",
        )}
      >
        <div className={cn("flex h-20 items-center", collapsed ? "justify-center" : "px-6")}>
          {collapsed ? <BrandMark /> : <Brand />}
        </div>
        <div className={cn("flex-1 overflow-y-auto pb-4", collapsed ? "px-3" : "px-4")}>
          <NavLinks collapsed={collapsed} />
        </div>
        <div className={cn("flex flex-col gap-3 border-t border-sidebar-border p-4", collapsed && "px-3")}>
          <ChildCard collapsed={collapsed} />
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
              collapsed && "justify-center px-0",
            )}
            aria-label={collapsed ? "Buka menu sisi" : "Kecilkan menu sisi"}
          >
            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
            {!collapsed && "Kecilkan menu"}
          </button>
        </div>
      </aside>

      <div className={cn("flex min-h-screen flex-col transition-[padding] duration-200", collapsed ? "lg:pl-20" : "lg:pl-72")}>
        <DemoBanner />

        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
            <div className="flex items-center gap-3 lg:hidden">
              <Link to="/" aria-label="Papan Utama">
                <Brand compact />
              </Link>
              <div className="leading-tight">
                <p className="font-display text-base font-semibold text-foreground">SekolahKu</p>
                <p className="text-xs text-muted-foreground">{current?.label ?? "Portal Ibu Bapa"}</p>
              </div>
            </div>
            <div className="hidden items-center gap-2 text-sm text-muted-foreground lg:flex">
              <CalendarCheck className="size-4 text-primary" />
              <span className="font-medium text-foreground">{fmtDate(DEMO_TODAY, "EEEE, d MMMM yyyy")}</span>
              <span className="text-xs">(tarikh demo)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Link
                to="/pengumuman"
                className="relative grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Pengumuman"
              >
                <Bell className="size-5" />
                <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-tone-exam-fg ring-2 ring-background" />
              </Link>
              <div className="hidden items-center gap-2 rounded-full border bg-card py-1 pl-1 pr-3 sm:flex lg:hidden xl:flex">
                <span className="grid size-8 place-items-center rounded-full bg-primary-soft text-xs font-semibold text-primary">
                  {student.initials}
                </span>
                <span className="text-sm font-medium text-foreground">{student.shortName}</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary lg:hidden"
                aria-label="Buka menu"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </header>

        <main key={pathname} className="fade-up mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 sm:px-6 sm:pt-8 lg:px-10 lg:pb-16">
          {children}
        </main>

        <footer className="mx-auto hidden w-full max-w-6xl px-10 pb-8 text-xs text-muted-foreground lg:block">
          SekolahKu · Portal Ibu Bapa — prototaip demonstrasi. Tiada maklumat murid sebenar digunakan.
        </footer>
      </div>

      {/* Phone / tablet bottom bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
        aria-label="Navigasi pantas"
      >
        <ul className="mx-auto grid max-w-xl grid-cols-5">
          {mobileBarItems.map((item) => {
            const active = isActive(item.to);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors", active && "bg-primary-soft")}>
                    <item.icon className="size-[18px]" />
                  </span>
                  {item.short}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={cn(
                "flex w-full flex-col items-center gap-1 py-2.5 text-[11px] font-medium",
                moreActive ? "text-primary" : "text-muted-foreground",
              )}
            >
              <span className={cn("grid h-7 w-12 place-items-center rounded-full", moreActive && "bg-primary-soft")}>
                <Menu className="size-[18px]" />
              </span>
              Menu
            </button>
          </li>
        </ul>
      </nav>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="flex w-[86%] max-w-sm flex-col gap-0 bg-sidebar p-0">
          <div className="border-b p-5">
            <SheetTitle className="sr-only">Menu SekolahKu</SheetTitle>
            <SheetDescription className="sr-only">Pilih halaman portal ibu bapa</SheetDescription>
            <Brand />
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <NavLinks onNavigate={() => setMenuOpen(false)} />
          </div>
          <div className="border-t p-4">
            <ChildCard />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
