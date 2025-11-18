// src/pages/LoginPage.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isSignup) {
        await signup(form.email, form.password);
      } else {
        await login(form.email, form.password);
      }
    } catch (err) {
      setError(err.message || "Could not authenticate.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-brandBg">
      <div className="max-w-md w-full bg-white shadow-2xl rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-brandNavy mb-2 text-center">
          SubSentry
        </h1>
        <p className="text-sm text-slate-500 mb-6 text-center">
          One dashboard. Zero surprises. Complete control.
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue focus:border-transparent"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue focus:border-transparent"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-brandBlue px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-600 transition"
          >
            {isSignup ? "Create Account" : "Log In"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-500">
          {isSignup ? "Already have an account?" : "New to SubSentry?"}{" "}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="font-semibold text-brandBlue hover:underline"
          >
            {isSignup ? "Log in" : "Sign up"}
          </button>
        </p>
      </div>
    </div>
  );
}
