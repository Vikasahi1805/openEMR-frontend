import { CreditCard, FileText, LayoutGrid, LineChart, Menu, Moon, Receipt, Settings2, Sun } from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import ToastStack from "../components/common/ToastStack";

const navItems = [
  { label: "Billing Dashboard", path: "/", icon: LayoutGrid, end: true },
  { label: "Invoice History", path: "/billing/invoice-history", icon: FileText },
  { label: "Payment Management", path: "/billing/payments", icon: CreditCard },
  { label: "Referral Pricing", path: "/billing/pricing", icon: Settings2 },
  { label: "Compulsory Components", path: "/billing/components", icon: Receipt },
  { label: "Analytics", path: "/billing/analytics", icon: LineChart }
];

const headerTabs = [
  { label: "Billing Dashboard", path: "/", end: true },
  { label: "Invoice History", path: "/billing/invoice-history" },
  { label: "Payment Management", path: "/billing/payments" },
  { label: "Pricing", path: "/billing/pricing" }
];

function isHeaderTabActive(pathname, tab) {
  if (tab.end) {
    return pathname === tab.path;
  }

  return pathname === tab.path || pathname.startsWith(`${tab.path}/`);
}

function AppLayout() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="app-shell min-h-full">
      <div className="topbar-shell sticky top-0 z-30">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <button className="btn-secondary px-3 py-2 md:hidden" onClick={() => setOpen((value) => !value)}>
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#c9d3df]">OpenEMR Integrated Module</p>
              <h1 className="text-lg font-semibold text-white">Healthcare Billing & Invoice Management</h1>
            </div>
          </div>
          <button className="btn-secondary border-white/20 bg-white/10 text-white hover:bg-white/20" onClick={toggleTheme}>
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </div>

      <div className="workspace-shell">
        {open ? (
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-30 bg-slate-950/40 md:hidden"
            onClick={() => setOpen(false)}
          />
        ) : null}
        <div className="mx-auto flex max-w-[1600px]">
          <aside
            className={`sidebar-shell w-72 shrink-0 p-4 transition max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 ${
              open ? "max-md:translate-x-0" : "max-md:hidden"
            }`}
          >
            <div className="rounded-md border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-[#d3dde8]">Billing Menu</p>
              <p className="mt-2 text-sm text-white/80">Built to blend with OpenEMR-style admin workflows and patient finance operations.</p>
            </div>
            <nav className="mt-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-md px-4 py-3 text-sm ${
                        isActive ? "bg-[#ea7a69] text-slate-950" : "text-white/85 hover:bg-white/10"
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </aside>

          <main className="relative min-w-0 flex-1 p-4 md:p-8">
            <div className="module-banner">
              <div>
                <h2 className="text-4xl font-light text-[#d6402d]">Billing Operations Console</h2>
                <p className="mt-1 text-sm text-slate-800">Monthly invoicing, payment reconciliation, ETF tracking, pricing governance, and analytics.</p>
              </div>
              <nav className="banner-tabs" aria-label="Billing sections">
                {headerTabs.map((tab) => (
                  <button
                    key={tab.path}
                    type="button"
                    onClick={() => navigate(tab.path)}
                    className={`tab-chip${isHeaderTabActive(pathname, tab) ? " tab-chip-active" : ""}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
            <div className="mt-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      <ToastStack />
    </div>
  );
}

export default AppLayout;
