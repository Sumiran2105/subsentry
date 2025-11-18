// src/pages/Dashboard.jsx
import { useState, useMemo } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const INITIAL_SUBS = [
  {
    id: 1,
    name: "Netflix",
    cost: 499,
    frequency: "Monthly",
    renewalDate: "2025-12-01",
    category: "Entertainment",
  },
  {
    id: 2,
    name: "Figma",
    cost: 1200,
    frequency: "Monthly",
    renewalDate: "2025-12-10",
    category: "Productivity",
  },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [subs, setSubs] = useState(INITIAL_SUBS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    cost: "",
    frequency: "Monthly",
    renewalDate: "",
    category: "",
  });

  const totals = useMemo(() => {
    let monthly = 0;
    subs.forEach((s) => {
      if (s.frequency === "Monthly") monthly += Number(s.cost) || 0;
      if (s.frequency === "Yearly") monthly += (Number(s.cost) || 0) / 12;
    });
    return {
      monthly: Math.round(monthly),
      yearly: Math.round(monthly * 12),
    };
  }, [subs]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name || !form.cost || !form.renewalDate) return;
    setSubs((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...form,
        cost: Number(form.cost),
      },
    ]);
    setForm({
      name: "",
      cost: "",
      frequency: "Monthly",
      renewalDate: "",
      category: "",
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setSubs((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="w-full bg-brandNavy text-white">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-brandLight">
              SubSentry
            </p>
            <h1 className="text-lg font-semibold">Subscription Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-brandLight hidden sm:block">
              {user?.email}
            </span>
            <button
              onClick={logout}
              className="rounded-full border border-brandLight px-3 py-1 text-xs hover:bg-white hover:text-brandNavy transition"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
          {/* Summary */}
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="col-span-2 rounded-2xl bg-white shadow-md p-4 border border-brandLight/40">
              <h2 className="text-sm font-semibold text-brandNavy mb-2">
                Your Monthly & Annual Spend
              </h2>
              <p className="text-xs text-slate-500 mb-3">
                Clear view of what your subscriptions cost you.
              </p>
              <div className="flex flex-wrap gap-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase">Monthly</p>
                  <p className="text-2xl font-bold text-brandNavy">
                    ₹{totals.monthly}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Yearly</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    ₹{totals.yearly}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">
                    Active Subs
                  </p>
                  <p className="text-2xl font-bold text-brandBlue">
                    {subs.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-brandBlue text-white shadow-md p-4 flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-semibold">Proactive Alerts</h2>
                <p className="text-xs text-brandLight mt-1">
                  Renewal reminders keep you ahead of surprise charges.
                </p>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="mt-3 w-full rounded-xl bg-white text-brandBlue text-sm font-semibold py-2 hover:bg-brandLight transition"
              >
                + Add Subscription
              </button>
            </div>
          </section>

          {/* List */}
          <section className="rounded-2xl bg-white shadow-md p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-brandNavy">
                Active Subscriptions
              </h2>
              <p className="text-xs text-slate-500">
                {subs.length === 0
                  ? "No subscriptions yet. Add your first one!"
                  : "Review and cancel low-value services."}
              </p>
            </div>
            <div className="space-y-3">
              {subs.map((sub) => (
                <div
                  key={sub.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between rounded-xl border border-slate-200 px-3 py-2 hover:border-brandBlue/60 transition"
                >
                  <div>
                    <p className="text-sm font-semibold text-brandNavy">
                      {sub.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {sub.category || "Uncategorized"} • {sub.frequency}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 mt-2 sm:mt-0">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-800">
                        ₹{sub.cost}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Renews on {sub.renewalDate}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(sub.id)}
                      className="text-xs rounded-full border border-red-200 px-3 py-1 text-red-600 hover:bg-red-50 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              {subs.length === 0 && (
                <p className="text-xs text-slate-500">
                  Start by adding subscriptions you want to track.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Add subscription modal */}
      {showForm && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-sm font-semibold text-brandNavy mb-1">
              Add Subscription
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Log a recurring service so SubSentry can track it.
            </p>
            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Service Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue"
                  placeholder="Netflix, Spotify, Figma..."
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Cost (₹)
                  </label>
                  <input
                    name="cost"
                    type="number"
                    min="0"
                    value={form.cost}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Frequency
                  </label>
                  <select
                    name="frequency"
                    value={form.frequency}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue"
                  >
                    <option>Monthly</option>
                    <option>Yearly</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Renewal Date
                </label>
                <input
                  type="date"
                  name="renewalDate"
                  value={form.renewalDate}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Category (optional)
                </label>
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue"
                  placeholder="Entertainment, Productivity, Fitness…"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg px-3 py-2 text-xs border border-slate-300 text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg px-4 py-2 text-xs font-semibold bg-brandBlue text-white hover:bg-blue-600"
                >
                  Save Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
