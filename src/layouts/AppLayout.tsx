import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FileText, Users, BellRing, Mail, Settings, LogOut, Menu
} from "lucide-react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { clearCredentials } from "../features/auth/authSlice";
import { useLogoutMutation } from "../features/auth/authApi";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/quotations", label: "Quotations", icon: FileText },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/follow-ups", label: "Follow-ups", icon: BellRing },
  { to: "/email-templates", label: "Email Templates", icon: Mail },
  { to: "/settings", label: "Settings", icon: Settings }
];

export function AppLayout() {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const business = useAppSelector((state) => state.auth.business);
  const [logout] = useLogoutMutation();

  async function handleLogout() {
    try {
      await logout().unwrap();
    } finally {
      dispatch(clearCredentials());
      navigate("/login");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <aside className={`${open ? "block" : "hidden"} fixed inset-y-0 z-40 w-64 bg-navy text-white lg:block`}>
        <div className="flex h-16 items-center border-b border-white/10 px-6">
          <span className="text-lg font-semibold">QuoteChaser</span>
        </div>
        <nav className="space-y-1 p-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
          >
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      {open && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <main className="min-w-0 flex-1 lg:ml-64">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-8">
          <button
            aria-label="Open navigation"
            className="rounded-lg border border-slate-200 p-2 lg:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="ml-auto text-right">
            <p className="text-sm font-semibold text-slate-800">{business?.name ?? "Your business"}</p>
          </div>
        </header>
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
