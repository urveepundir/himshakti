import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bot,
  Boxes,
  Check,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  Factory,
  Home,
  IndianRupee,
  LayoutDashboard,
  Leaf,
  Menu,
  MessageSquareText,
  PackageCheck,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
  WandSparkles,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const salesData = [
  { day: "Mon", sales: 72000, forecast: 76000 },
  { day: "Tue", sales: 84000, forecast: 81000 },
  { day: "Wed", sales: 79000, forecast: 86000 },
  { day: "Thu", sales: 96000, forecast: 92000 },
  { day: "Fri", sales: 108000, forecast: 101000 },
  { day: "Sat", sales: 121000, forecast: 116000 },
  { day: "Sun", sales: 114000, forecast: 124000 },
];

const demandData = [
  { name: "Millet cookies", current: 72, predicted: 94 },
  { name: "Buransh squash", current: 65, predicted: 82 },
  { name: "Apricot preserve", current: 52, predicted: 68 },
  { name: "Red rice", current: 46, predicted: 59 },
];

const inventory = [
  {
    name: "Glass bottles · 500ml",
    category: "Packaging",
    quantity: "84 units",
    level: 18,
    status: "Low stock",
    tone: "danger",
  },
  {
    name: "Organic finger millet",
    category: "Raw material",
    quantity: "32.5 kg",
    level: 34,
    status: "Reorder soon",
    tone: "warning",
  },
  {
    name: "Apricot preserve",
    category: "Finished goods",
    quantity: "126 jars",
    level: 48,
    status: "12 near expiry",
    tone: "warning",
  },
  {
    name: "Buransh squash",
    category: "Finished goods",
    quantity: "248 bottles",
    level: 76,
    status: "Healthy",
    tone: "success",
  },
];

const batches = [
  {
    code: "HS-BC-0620",
    product: "Millet cookies",
    units: 320,
    progress: 74,
    status: "In production",
    due: "Today, 4:30 PM",
  },
  {
    code: "HS-BS-0619",
    product: "Buransh squash",
    units: 240,
    progress: 100,
    status: "Quality check",
    due: "Today, 2:00 PM",
  },
  {
    code: "HS-AP-0618",
    product: "Apricot preserve",
    units: 180,
    progress: 100,
    status: "Ready to pack",
    due: "Tomorrow",
  },
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Inventory", icon: Boxes },
  { label: "Production", icon: Factory },
  { label: "Orders", icon: ShoppingBag, badge: 12 },
  { label: "Customers", icon: Users },
  { label: "AI Insights", icon: Sparkles, accent: true },
];

const catalogItems = [
  { label: "Products", icon: PackageCheck },
  { label: "Marketing", icon: MessageSquareText },
  { label: "Settings", icon: Settings },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <strong>{label}</strong>
      {payload.map((item) => (
        <span key={item.dataKey}>
          <i style={{ background: item.color }} />
          {item.name}: {money(item.value)}
        </span>
      ))}
    </div>
  );
}

function StatCard({ label, value, change, icon: Icon, tone, detail, down }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={20} />
      </div>
      <div className="stat-topline">
        <span>{label}</span>
        <CircleHelp size={14} />
      </div>
      <strong>{value}</strong>
      <div className="stat-detail">
        <span className={down ? "change down" : "change"}>
          {down ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
          {change}
        </span>
        <span>{detail}</span>
      </div>
    </article>
  );
}

function App() {
  const [active, setActive] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("This week");
  const [showModal, setShowModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");

  const filteredInventory = useMemo(
    () =>
      inventory.filter((item) =>
        `${item.name} ${item.category}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [search],
  );

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const changePage = (label) => {
    setActive(label);
    setSidebarOpen(false);
    if (label !== "Overview") {
      notify(`${label} workspace selected`);
    }
  };

  return (
    <div className="app-shell">
      <aside className={sidebarOpen ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <div className="brand-mark">
            <Leaf size={22} fill="currentColor" />
          </div>
          <div>
            <strong>HimShakti</strong>
            <span>FOODS OF THE HIMALAYAS</span>
          </div>
          <button className="close-menu" onClick={() => setSidebarOpen(false)}>
            <X size={21} />
          </button>
        </div>

        <nav>
          <span className="nav-label">WORKSPACE</span>
          {navItems.map(({ label, icon: Icon, badge, accent }) => (
            <button
              key={label}
              className={`${active === label ? "active" : ""} ${accent ? "ai-nav" : ""}`}
              onClick={() => changePage(label)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {badge && <b>{badge}</b>}
            </button>
          ))}
          <span className="nav-label second">MANAGE</span>
          {catalogItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={active === label ? "active" : ""}
              onClick={() => changePage(label)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <div className="mini-sparkle">
            <WandSparkles size={18} />
          </div>
          <strong>Ask HimShakti AI</strong>
          <p>Get instant answers from your business data.</p>
          <button onClick={() => notify("AI assistant is ready to help")}>
            Start a conversation <ArrowRight size={15} />
          </button>
        </div>

        <div className="profile">
          <div className="avatar">UR</div>
          <div>
            <strong>Urvashi Rawat</strong>
            <span>Administrator</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main>
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="global-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products, batches, orders..."
            />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <button className="visit-store" onClick={() => notify("Storefront preview opened")}>
              <Home size={17} /> Visit store
            </button>
            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={19} />
                <i />
              </button>
              {showNotifications && (
                <div className="notification-popover">
                  <div className="popover-title">
                    <strong>Notifications</strong>
                    <span>3 new</span>
                  </div>
                  <p><AlertTriangle size={16} /> Glass bottles are below safety stock.</p>
                  <p><Clock3 size={16} /> 12 apricot jars expire within 14 days.</p>
                  <p><Sparkles size={16} /> Demand forecast updated for Harela.</p>
                </div>
              )}
            </div>
            <button className="icon-button">
              <CircleHelp size={19} />
            </button>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">SATURDAY, 20 JUNE</p>
              <h1>{active === "Overview" ? "Namaste, Urvashi!" : active}</h1>
              <p>
                {active === "Overview"
                  ? "Here’s what is happening at HimShakti today."
                  : `Your ${active.toLowerCase()} intelligence is ready.`}
              </p>
            </div>
            <div className="welcome-actions">
              <button className="secondary-button" onClick={() => notify("Report exported successfully")}>
                <ClipboardList size={17} /> Export report
              </button>
              <button className="primary-button" onClick={() => setShowModal(true)}>
                <Factory size={17} /> Create batch
              </button>
            </div>
          </section>

          <section className="ai-brief">
            <div className="ai-orb">
              <Sparkles size={21} />
            </div>
            <div>
              <span className="ai-kicker">HIMSHAKTI AI · MORNING BRIEF</span>
              <p>
                Millet cookie demand is likely to rise <strong>31%</strong> before
                Harela. Start a <strong>420-unit batch</strong> by Monday and reorder
                finger millet today.
              </p>
            </div>
            <button onClick={() => notify("AI recommendation added to production plan")}>
              Review forecast <ArrowRight size={16} />
            </button>
          </section>

          <section className="stats-grid">
            <StatCard
              label="Net sales"
              value="₹6,74,200"
              change="12.4%"
              detail="vs last week"
              icon={IndianRupee}
              tone="green"
            />
            <StatCard
              label="Orders"
              value="184"
              change="8.1%"
              detail="vs last week"
              icon={ShoppingBag}
              tone="orange"
            />
            <StatCard
              label="Inventory value"
              value="₹9,82,450"
              change="2.6%"
              detail="optimized"
              icon={Boxes}
              tone="blue"
              down
            />
            <StatCard
              label="Waste prevented"
              value="₹42,680"
              change="18.7%"
              detail="this month"
              icon={Leaf}
              tone="plum"
            />
          </section>

          <section className="dashboard-grid">
            <article className="panel sales-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">REVENUE</span>
                  <h2>Sales performance</h2>
                </div>
                <select value={period} onChange={(event) => setPeriod(event.target.value)}>
                  <option>This week</option>
                  <option>This month</option>
                  <option>This quarter</option>
                </select>
              </div>
              <div className="sales-summary">
                <strong>₹6.74L</strong>
                <span><TrendingUp size={15} /> 12.4% from previous week</span>
              </div>
              <div className="legend">
                <span><i className="actual" /> Actual sales</span>
                <span><i className="forecast" /> AI forecast</span>
              </div>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#287452" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#287452" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ece8" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#7b857e", fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} tick={{ fill: "#7b857e", fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="forecast" name="Forecast" stroke="#d39a54" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                    <Area type="monotone" dataKey="sales" name="Sales" stroke="#286d4f" strokeWidth={3} fill="url(#salesFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="panel demand-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker ai-color">AI FORECAST</span>
                  <h2>Demand outlook</h2>
                </div>
                <button className="text-button" onClick={() => changePage("AI Insights")}>
                  View details <ArrowRight size={15} />
                </button>
              </div>
              <p className="panel-subtext">Expected demand over the next 30 days</p>
              <div className="demand-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={demandData} layout="vertical" margin={{ top: 4, right: 10, left: 4, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" hide />
                    <Tooltip cursor={{ fill: "#f5f7f4" }} />
                    <Bar dataKey="current" fill="#dfe7e1" radius={[0, 5, 5, 0]} barSize={12} />
                    <Bar dataKey="predicted" fill="#9f6ec5" radius={[0, 5, 5, 0]} barSize={12} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="demand-list">
                {demandData.slice(0, 3).map((item) => (
                  <div key={item.name}>
                    <span>{item.name}</span>
                    <strong>+{Math.round(((item.predicted - item.current) / item.current) * 100)}%</strong>
                  </div>
                ))}
              </div>
              <div className="forecast-note">
                <Sparkles size={17} />
                <span>Festival-led demand spike expected from 12 July.</span>
              </div>
            </article>
          </section>

          <section className="lower-grid">
            <article className="panel inventory-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">STOCK HEALTH</span>
                  <h2>Inventory attention</h2>
                </div>
                <button className="text-button" onClick={() => changePage("Inventory")}>
                  View inventory <ArrowRight size={15} />
                </button>
              </div>
              <div className="inventory-list">
                {filteredInventory.length ? (
                  filteredInventory.map((item) => (
                    <div className="inventory-row" key={item.name}>
                      <div className={`product-icon ${item.tone}`}>
                        {item.category === "Packaging" ? <PackageCheck size={19} /> : <Leaf size={19} />}
                      </div>
                      <div className="inventory-info">
                        <strong>{item.name}</strong>
                        <span>{item.category}</span>
                      </div>
                      <div className="stock-bar">
                        <i style={{ width: `${item.level}%` }} className={item.tone} />
                      </div>
                      <div className="inventory-quantity">
                        <strong>{item.quantity}</strong>
                        <span className={item.tone}>{item.status}</span>
                      </div>
                      <button onClick={() => notify(`Purchase plan opened for ${item.name}`)}>
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">No inventory items match “{search}”.</div>
                )}
              </div>
            </article>

            <article className="panel orders-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">FULFILMENT</span>
                  <h2>Today’s orders</h2>
                </div>
                <span className="live-pill"><i /> Live</span>
              </div>
              <div className="order-ring-wrap">
                <div className="order-ring">
                  <div>
                    <strong>42</strong>
                    <span>orders</span>
                  </div>
                </div>
                <div className="order-legend">
                  <div><i className="delivered" /><span>Delivered</span><strong>21</strong></div>
                  <div><i className="transit" /><span>In transit</span><strong>12</strong></div>
                  <div><i className="packing" /><span>To pack</span><strong>9</strong></div>
                </div>
              </div>
              <div className="courier-row">
                <Truck size={18} />
                <div><strong>Next pickup in 48 min</strong><span>India Post · Haldwani hub</span></div>
                <button onClick={() => notify("Pickup manifest downloaded")}>Manifest</button>
              </div>
            </article>
          </section>

          <section className="panel batches-panel">
            <div className="panel-header">
              <div>
                <span className="panel-kicker">PRODUCTION FLOOR</span>
                <h2>Active batches</h2>
              </div>
              <button className="text-button" onClick={() => changePage("Production")}>
                View production <ArrowRight size={15} />
              </button>
            </div>
            <div className="batch-table">
              <div className="batch-head">
                <span>Batch & product</span><span>Quantity</span><span>Progress</span><span>Status</span><span>Due</span><span />
              </div>
              {batches.map((batch) => (
                <div className="batch-row" key={batch.code}>
                  <div className="batch-product">
                    <div className="batch-icon"><Factory size={18} /></div>
                    <div><strong>{batch.product}</strong><span>{batch.code}</span></div>
                  </div>
                  <strong>{batch.units} units</strong>
                  <div className="progress-cell">
                    <div><i style={{ width: `${batch.progress}%` }} /></div>
                    <span>{batch.progress}%</span>
                  </div>
                  <span className={`status-pill ${batch.progress === 100 ? "complete" : ""}`}>{batch.status}</span>
                  <span className="due">{batch.due}</span>
                  <button onClick={() => notify(`${batch.code} opened`)}><ArrowRight size={17} /></button>
                </div>
              ))}
            </div>
          </section>

          <section className="store-banner">
            <img src="/assets/himshakti-hero.png" alt="HimShakti Himalayan foods collection" />
            <div className="store-overlay" />
            <div className="store-copy">
              <span>FROM THE HIMALAYAS, WITH CARE</span>
              <h2>Your digital storefront is ready for the world.</h2>
              <p>Natural ingredients. Honest stories. Direct-to-customer growth.</p>
              <button onClick={() => notify("Storefront preview opened")}>
                Preview storefront <ArrowRight size={17} />
              </button>
            </div>
          </section>
        </div>
      </main>

      <button className="chat-fab" onClick={() => notify("Namaste! HimShakti AI is listening.")}>
        <Bot size={22} />
        <span>Ask HimShakti AI</span>
      </button>

      {showModal && (
        <div className="modal-backdrop" onMouseDown={() => setShowModal(false)}>
          <div className="modal" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}><X size={19} /></button>
            <div className="modal-icon"><Factory size={22} /></div>
            <span className="panel-kicker">NEW PRODUCTION RUN</span>
            <h2>Create a batch</h2>
            <p>Start with the AI-recommended production plan.</p>
            <label>Product<select><option>Millet cookies</option><option>Buransh squash</option><option>Apricot preserve</option></select></label>
            <div className="modal-fields">
              <label>Quantity<input type="number" defaultValue="420" /></label>
              <label>Start date<input type="date" defaultValue="2026-06-22" /></label>
            </div>
            <div className="ai-suggestion"><Sparkles size={17} /><span>AI recommends 420 units based on festival demand.</span></div>
            <button
              className="primary-button modal-submit"
              onClick={() => {
                setShowModal(false);
                notify("Batch HS-MC-0622 created successfully");
              }}
            >
              <Check size={17} /> Create batch
            </button>
          </div>
        </div>
      )}

      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </div>
  );
}

export default App;
