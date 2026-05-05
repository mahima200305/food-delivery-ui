import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import { GoogleIcon, PhoneIcon, SparklesIcon } from "../components/Icons";

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/home");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(247,91,34,0.22),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(251,146,60,0.18),_transparent_32%)]" />
      <div className="relative grid w-full max-w-5xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="overflow-hidden border-none bg-gradient-to-br from-slate-950 via-slate-900 to-brand-700 p-8 text-white shadow-lift">
          <div className="flex h-full flex-col justify-between gap-10">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
                <SparklesIcon className="h-5 w-5 text-orange-300" />
                Fast delivery, curated menus, smooth checkout
              </div>
              <h1 className="mt-8 max-w-md text-4xl font-extrabold leading-tight sm:text-5xl">
                Crave less. Order smarter.
              </h1>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/75 sm:text-base">
                Discover premium local favorites, add to cart in a tap, and move from
                login to order confirmation with a clean mobile-first flow.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "12 min", text: "average repeat order" },
                { label: "150+", text: "popular dishes nearby" },
                { label: "4.8/5", text: "happy customer rating" },
              ].map((stat) => (
                <div key={stat.text} className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-bold">{stat.label}</p>
                  <p className="mt-1 text-sm text-white/70">{stat.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-6 sm:p-8">
          <div className="mx-auto max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">
              Welcome Back
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">Login to Zest</h2>
            <p className="mt-3 text-sm text-slate-500">
              Use any credentials to enter the demo and explore the ordering journey.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-300 focus:bg-white"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-300 focus:bg-white"
                  required
                />
              </label>

              <Button type="submit" fullWidth className="mt-2">
                Login
              </Button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button variant="outline" fullWidth>
                <GoogleIcon className="h-5 w-5" />
                Google
              </Button>
              <Button variant="outline" fullWidth>
                <PhoneIcon className="h-5 w-5" />
                Phone
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
