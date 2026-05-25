import { useState } from 'react';

const menuMain = [
  { id: 'overview', label: 'Dashboard', icon: IconGrid },
  { id: 'founders', label: 'Founders', icon: IconUser },
  { id: 'ideas', label: 'Idea submissions', icon: IconDoc }
];

const menuOperations = [
  { id: 'sprint', label: 'Sprint tracking', icon: IconChart },
  { id: 'access', label: 'Founder Access Program', icon: IconDonut },
  { id: 'payments', label: 'Payments', icon: IconDollar },
  { id: 'shortlisted', label: 'Shortlisted startups', icon: IconClock }
];

const menuSystem = [
  { id: 'settings', label: 'Settings', icon: IconGear }
];

const quickTransferAvatars = [
  { name: 'Robert Fox', src: 'https://i.pravatar.cc/64?img=12', highlight: true },
  { name: 'Jane', src: 'https://i.pravatar.cc/64?img=47' },
  { name: 'Marco', src: 'https://i.pravatar.cc/64?img=15' },
  { name: 'Lena', src: 'https://i.pravatar.cc/64?img=32' },
  { name: 'Sam', src: 'https://i.pravatar.cc/64?img=11' },
  { name: 'Iris', src: 'https://i.pravatar.cc/64?img=49' }
];

const activity = [
  { id: 1, name: 'PayPal', tail: '****9484', date: '16 Jul 2024', amount: '+848,84', positive: true, bg: 'bg-[#003087]' },
  { id: 2, name: 'Wise', tail: '****1158', date: '15 Jul 2024', amount: '-665,56', positive: false, bg: 'bg-[#9FE870]' },
  { id: 3, name: 'Revolut', tail: '****2294', date: '14 Jul 2024', amount: '+1.220,00', positive: true, bg: 'bg-black' }
];

export default function DeliFinDashboard() {
  const [active, setActive] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full bg-white">
        <div className="flex min-h-screen">
          {/* Sidebar (desktop) */}
          <aside
            className={`hidden lg:flex shrink-0 flex-col gap-6 border-r border-gray-100 p-3 transition-[width] duration-200 ${
              collapsed ? 'w-[76px]' : 'w-[240px]'
            }`}
          >
            <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between px-2'}`}>
              <SidebarBrand collapsed={collapsed} />
              {!collapsed && (
                <button
                  aria-label="Collapse sidebar"
                  onClick={() => setCollapsed(true)}
                  className="h-8 w-8 grid place-items-center rounded-md text-gray-500 hover:bg-gray-100"
                  title="Collapse"
                >
                  <ChevronLeft />
                </button>
              )}
            </div>
            {collapsed && (
              <button
                aria-label="Expand sidebar"
                onClick={() => setCollapsed(false)}
                className="mx-auto h-8 w-8 grid place-items-center rounded-md text-gray-500 hover:bg-gray-100"
                title="Expand"
              >
                <ChevronRight />
              </button>
            )}
            <SidebarMenu
              title="Main"
              items={menuMain}
              active={active}
              onSelect={setActive}
              collapsed={collapsed}
            />
            <SidebarMenu
              title="Operations"
              items={menuOperations}
              active={active}
              onSelect={setActive}
              collapsed={collapsed}
            />
            <SidebarMenu
              title="System"
              items={menuSystem}
              active={active}
              onSelect={setActive}
              collapsed={collapsed}
            />
          </aside>

          {/* Sidebar (mobile drawer) */}
          {mobileOpen && (
            <div className="fixed inset-0 z-40 lg:hidden">
              <div
                className="absolute inset-0 bg-black/30"
                onClick={() => setMobileOpen(false)}
              />
              <aside className="absolute left-0 top-0 h-full w-[260px] bg-white p-5 flex flex-col gap-6 overflow-y-auto">
                <div className="flex items-center justify-between">
                  <SidebarBrand />
                  <button
                    aria-label="Close menu"
                    onClick={() => setMobileOpen(false)}
                    className="h-8 w-8 grid place-items-center rounded-md text-gray-500 hover:bg-gray-100"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <SidebarMenu
                  title="Main"
                  items={menuMain}
                  active={active}
                  onSelect={(id) => { setActive(id); setMobileOpen(false); }}
                />
                <SidebarMenu
                  title="Operations"
                  items={menuOperations}
                  active={active}
                  onSelect={(id) => { setActive(id); setMobileOpen(false); }}
                />
                <SidebarMenu
                  title="System"
                  items={menuSystem}
                  active={active}
                  onSelect={(id) => { setActive(id); setMobileOpen(false); }}
                />
              </aside>
            </div>
          )}

          {/* Main */}
          <main className="flex-1 min-w-0 p-4 sm:p-6">
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  className="lg:hidden h-10 w-10 grid place-items-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open menu"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                  </svg>
                </button>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Overview</h1>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <IconButton ariaLabel="Search">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </IconButton>
                <IconButton ariaLabel="Notifications">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </IconButton>
                <div className="flex items-center gap-2 rounded-full border border-gray-200 pl-1 pr-3 py-1 hover:bg-gray-50 cursor-pointer">
                  <img src="https://i.pravatar.cc/64?img=33" alt="" className="h-8 w-8 rounded-full object-cover" />
                  <div className="hidden sm:flex flex-col leading-tight">
                    <span className="text-sm font-semibold text-gray-900">Jerry Warren</span>
                    <span className="text-[11px] text-gray-500">Admin</span>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Welcome row */}
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 flex items-center gap-2">
                Welcome, Jerry <span>🔥</span>
              </h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 bg-white">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  16 May 2024
                </div>
                <button className="flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium shadow-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  Export
                </button>
              </div>
            </div>

            {/* Top stat cards */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* My Balance */}
              <Card className="md:col-span-1">
                <CardHead title="My Balance" hint />
                <div className="mt-3 flex items-end gap-2 flex-wrap">
                  <div className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">$24,847,84</div>
                  <PillPositive>↑ 16,8%</PillPositive>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                  <span>7484 7475 8383 9384</span>
                  <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded-md hover:bg-gray-100">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    Copy
                  </button>
                </div>
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  <button className="flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                    Transfer
                  </button>
                  <button className="flex items-center gap-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 text-sm font-medium">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="17" y1="7" x2="7" y2="17" />
                      <polyline points="17 17 7 17 7 7" />
                    </svg>
                    Received
                  </button>
                  <button className="grid place-items-center h-9 w-9 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700">+</button>
                </div>
              </Card>

              {/* Monthly Spent */}
              <Card>
                <CardHead title="Monthly Spent" hint />
                <div className="mt-3 text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">$45,623.48</div>
                <div className="mt-3 flex items-center gap-2">
                  <PillPositive>↑ 16,5%</PillPositive>
                  <span className="text-sm text-gray-500">Compared to last month</span>
                </div>
              </Card>

              {/* Monthly Income */}
              <Card>
                <CardHead title="Monthly Income" hint />
                <div className="mt-3 text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">$84,884.80</div>
                <div className="mt-3 flex items-center gap-2">
                  <PillNegative>↓ 12,8%</PillNegative>
                  <span className="text-sm text-gray-500">Compared to last month</span>
                </div>
              </Card>
            </div>

            {/* Bottom grid */}
            <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Left column */}
              <div className="lg:col-span-1 flex flex-col gap-4">
                {/* Quick transfer */}
                <Card>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Quick transfer</h3>
                    <DropdownPill label="This Week" />
                  </div>
                  <div className="mt-4 flex items-center gap-2 overflow-x-auto">
                    <button className="shrink-0 grid place-items-center h-10 w-10 rounded-full bg-gray-100 text-gray-700 text-xl">+</button>
                    {quickTransferAvatars.map((a, i) => (
                      <div key={i} className="relative shrink-0">
                        {a.highlight && (
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 text-white text-[10px] px-2 py-0.5">
                            {a.name}
                          </span>
                        )}
                        <img
                          src={a.src}
                          alt={a.name}
                          className={`h-10 w-10 rounded-full object-cover ${a.highlight ? 'ring-2 ring-blue-600 ring-offset-2 ring-offset-white' : ''}`}
                        />
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recently Activity */}
                <Card>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Recently Activity</h3>
                    <DropdownPill label="This Week" />
                  </div>
                  <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-center gap-x-4 gap-y-3 text-sm">
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      Name
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      Date
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
                    </div>
                    <div className="text-gray-500 text-xs text-right">Amount</div>

                    {activity.map((row) => (
                      <ActivityRow key={row.id} row={row} />
                    ))}
                  </div>
                </Card>
              </div>

              {/* Right column */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <Card>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Cashflow</h3>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-blue-600" /> Expense</span>
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-400" /> Income</span>
                      </div>
                      <DropdownPill label="This Month" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-end gap-3 flex-wrap">
                    <div>
                      <div className="text-xs text-gray-500">Total Balance</div>
                      <div className="text-2xl font-semibold text-gray-900 mt-1">$83,074.00</div>
                    </div>
                    <PillPositive>↑ 16,8%</PillPositive>
                  </div>
                  <CashflowChart />
                </Card>

                <Card>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Savings</h3>
                    <DropdownPill label="This Week" />
                  </div>
                  <div className="mt-3 flex items-end gap-2">
                    <div className="text-2xl font-semibold text-gray-900 tracking-tight">$93,845.00</div>
                    <PillPositive>↑ 16,8%</PillPositive>
                  </div>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

/* ---------- Sub-components ---------- */

function SidebarBrand({ collapsed }) {
  return (
    <div className="flex items-center gap-2">
      <div className="grid place-items-center h-9 w-9 rounded-lg bg-blue-600 text-white font-bold">
        C
      </div>
      {!collapsed && <span className="text-lg font-semibold text-gray-900">DeliFin</span>}
    </div>
  );
}

function SidebarMenu({ title, items, active, onSelect, collapsed }) {
  return (
    <div>
      {collapsed ? (
        <div className="h-px bg-gray-100 my-1 mx-2" />
      ) : (
        <div className="text-[11px] uppercase tracking-wider text-gray-400 px-2 mb-2">{title}</div>
      )}
      <ul className="space-y-1">
        {items.map((it) => {
          const Icon = it.icon;
          const isActive = active === it.id;
          return (
            <li key={it.id}>
              <button
                onClick={() => onSelect(it.id)}
                title={collapsed ? it.label : undefined}
                className={`relative w-full flex items-center rounded-lg text-sm transition ${
                  collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2'
                } ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                {!collapsed && <span className="flex-1 text-left">{it.label}</span>}
                {it.badge && (
                  collapsed ? (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
                  ) : (
                    <span className="grid place-items-center min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-[10px] font-semibold">
                      {it.badge}
                    </span>
                  )
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function IconButton({ children, ariaLabel }) {
  return (
    <button
      aria-label={ariaLabel}
      className="h-10 w-10 grid place-items-center rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50"
    >
      {children}
    </button>
  );
}

function Card({ children, className = '' }) {
  return (
    <div className={`rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}>
      {children}
    </div>
  );
}

function CardHead({ title, hint }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span>{title}</span>
        {hint && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        )}
      </div>
      <DropdownPill label="July 16" calendar />
    </div>
  );
}

function DropdownPill({ label, calendar }) {
  return (
    <button className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-50">
      {calendar && (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      )}
      {label}
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
    </button>
  );
}

function PillPositive({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 text-emerald-600 text-xs font-medium px-2 py-0.5">
      {children}
    </span>
  );
}

function PillNegative({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 text-rose-600 text-xs font-medium px-2 py-0.5">
      {children}
    </span>
  );
}

function ActivityRow({ row }) {
  return (
    <>
      <div className="flex items-center gap-3 min-w-0">
        <div className={`h-8 w-8 rounded-full ${row.bg} grid place-items-center text-white text-[10px] font-bold shrink-0`}>
          {row.name === 'PayPal' ? 'P' : row.name === 'Wise' ? 'W' : 'R'}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-medium text-gray-900 truncate">{row.name}</div>
          <div className="text-xs text-gray-500 truncate">{row.tail}</div>
        </div>
      </div>
      <div className="text-sm text-gray-700 whitespace-nowrap">{row.date}</div>
      <div className={`text-sm font-medium whitespace-nowrap text-right ${row.positive ? 'text-blue-600' : 'text-rose-500'}`}>
        {row.amount}
      </div>
    </>
  );
}

function CashflowChart() {
  const months = ['Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep'];
  const w = 760;
  const h = 220;
  const pad = { l: 40, r: 16, t: 16, b: 28 };
  const xStep = (w - pad.l - pad.r) / (months.length - 1);

  const expense = [10, 13, 11, 14, 12, 15, 11, 14, 12, 16];
  const income = [4, 7, 5, 6, 4, 7, 9, 5, 8, 6];

  const yMax = 20;
  const yMin = 1;
  const yScale = (v) => pad.t + (h - pad.t - pad.b) * (1 - (v - yMin) / (yMax - yMin));
  const xScale = (i) => pad.l + i * xStep;

  const toPath = (arr) => {
    const pts = arr.map((v, i) => [xScale(i), yScale(v)]);
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const cx = (x0 + x1) / 2;
      d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
    }
    return d;
  };

  const highlightIdx = 5; // May
  const hx = xScale(highlightIdx);
  const hyExpense = yScale(expense[highlightIdx]);
  const hyIncome = yScale(income[highlightIdx]);

  return (
    <div className="mt-2 w-full overflow-x-auto">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[560px]">
        {/* gridlines + y labels */}
        {[1, 5, 10, 15, 20].map((y) => (
          <g key={y}>
            <line
              x1={pad.l}
              x2={w - pad.r}
              y1={yScale(y)}
              y2={yScale(y)}
              stroke="#eef2f7"
              strokeDasharray="3 4"
            />
            <text x={pad.l - 8} y={yScale(y) + 4} fontSize="10" fill="#94a3b8" textAnchor="end">
              {y === 1 ? '1K' : `${y}K`}
            </text>
          </g>
        ))}

        {/* Highlight vertical line */}
        <line x1={hx} x2={hx} y1={pad.t} y2={h - pad.b} stroke="#cbd5e1" strokeDasharray="3 4" />

        {/* Income curve (amber) */}
        <path d={toPath(income)} fill="none" stroke="#fbbf24" strokeWidth="2.5" />

        {/* Expense curve (blue) */}
        <path d={toPath(expense)} fill="none" stroke="#2563eb" strokeWidth="2.5" />

        {/* Highlight dots */}
        <circle cx={hx} cy={hyExpense} r="5" fill="#2563eb" stroke="#fff" strokeWidth="2" />
        <circle cx={hx} cy={hyIncome} r="5" fill="#fbbf24" stroke="#fff" strokeWidth="2" />

        {/* Expense tooltip */}
        <g>
          <rect x={hx + 8} y={hyExpense - 18} rx="6" ry="6" width="92" height="22" fill="#0f172a" />
          <text x={hx + 54} y={hyExpense - 3} fontSize="11" fill="#fff" textAnchor="middle">$84,848.05</text>
        </g>
        {/* Income value label */}
        <text x={hx + 12} y={hyIncome + 4} fontSize="10" fill="#475569">$84,848.05</text>

        {/* x labels */}
        {months.map((m, i) => (
          <text
            key={m}
            x={xScale(i)}
            y={h - 8}
            fontSize="10"
            textAnchor="middle"
            fill={i === highlightIdx ? '#2563eb' : '#94a3b8'}
            fontWeight={i === highlightIdx ? 600 : 400}
          >
            {m}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* ---------- Inline icon set ---------- */

function IconGrid(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}
function IconUser(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
    </svg>
  );
}
function IconCalendar(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
function IconDoc(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}
function IconDollar(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h6" />
      <line x1="12" y1="6" x2="12" y2="18" />
    </svg>
  );
}
function IconChart(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="3" y1="20" x2="21" y2="20" />
      <rect x="6" y="10" width="3" height="8" />
      <rect x="11" y="6" width="3" height="12" />
      <rect x="16" y="13" width="3" height="5" />
    </svg>
  );
}
function IconDonut(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 1 9 9h-9z" fill="currentColor" />
    </svg>
  );
}
function IconClock(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 14" />
    </svg>
  );
}
function IconMail(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3 7 12 13 21 7" />
    </svg>
  );
}
function IconGear(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.4 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.4l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1A2 2 0 1 1 19.6 7l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}
function IconInfo(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}
