import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Home,
  History,
  BadgeDollarSign,
  Goal,
  UserCircle,
  SlidersVertical,
  Search,
  LogOut,
} from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAppContext } from "../contexts/AppProvider";
import SkeletonLoader from "../components/SkeletonLoader";
import LangSwitch from "../components/LangSwitch";
import { useTranslation } from "react-i18next";

export default function UserLayout() {
  const { setSearch, logout, navigate, user, loading } = useAppContext();
  const { t } = useTranslation();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const sidebarRef = useRef(null);
  const openBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const userDropdownRef = useRef(null);

  const menuItems = [
    { key: "nav.dashboard", icon: <Home size={18} />, href: "/" },
    { key: "nav.addTransactions", icon: <BadgeDollarSign size={18} />, href: "/add-transactions" },
    { key: "nav.budgets", icon: <Goal size={18} />, href: "/budgets" },
    { key: "nav.setBudgets", icon: <SlidersVertical size={18} />, href: "/set-budgets" },
    { key: "nav.transactions", icon: <History size={18} />, href: "/transactions" },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      const isMobile = window.innerWidth < 768;

      if (
        isMobile &&
        isOpen &&
        !sidebarRef.current?.contains(e.target) &&
        !openBtnRef.current?.contains(e.target) &&
        !closeBtnRef.current?.contains(e.target)
      ) {
        setIsOpen(false);
      }

      if (showUserDropdown && !userDropdownRef.current?.contains(e.target)) {
        setShowUserDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, showUserDropdown]);

  const handleLogout = async () => {
    setShowUserDropdown(false);
    await logout(); // AppProvider handles redirect to /login
  };

  const isActive = (href) => {
    // exact match
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      <div className="flex h-full">
        {/* Mobile backdrop */}
        {isOpen && (
          <div
            className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          ref={sidebarRef}
          className={`fixed md:static z-40 top-0 left-0 h-full w-[280px]
          bg-white/80 backdrop-blur border-r border-slate-200/70 shadow-sm
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        >
          {/* Brand */}
          <div className="px-5 pt-6 pb-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex items-center gap-3 group"
              >
                <div className="size-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
                  <span className="font-bold">C</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-slate-900 leading-4">sola-tracker</p>
                  <p className="text-xs text-slate-500">Personal Finance</p>
                </div>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                className="md:hidden inline-flex items-center justify-center size-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition"
                onClick={() => setIsOpen(false)}
                aria-label="Close sidebar"
              >
                <X size={18} className="text-slate-700" />
              </button>
            </div>
          </div>

          {/* Nav */}
          <nav className="px-4 py-3">
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t("nav.menu") || "Menu"}
            </p>

            <div className="space-y-1.5">
              {menuItems.map(({ key, icon, href }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    to={href}
                    onClick={() => setIsOpen(false)}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl border transition
                      ${
                        active
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-transparent text-slate-700 border-transparent hover:bg-slate-100 hover:border-slate-200"
                      }`}
                  >
                    <span className={`${active ? "text-white" : "text-slate-600"}`}>{icon}</span>
                    <span className="font-semibold text-sm">{t(key)}</span>

                    {active && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white/90" />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Sidebar footer */}
          <div className="mt-auto px-4 pb-5">
            <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
              <p className="text-xs text-slate-500">{t("auth.signedInAs") || "Signed in as"}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                {user?.email || t("auth.notSignedIn")}
              </p>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
                border border-rose-200 bg-rose-50 text-rose-700 font-semibold hover:bg-rose-100 transition"
              >
                <LogOut size={18} />
                {t("auth.logout")}
              </button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col h-full min-w-0">
          {/* Header */}
          <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/70 backdrop-blur">
            <div className="px-4 md:px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  ref={openBtnRef}
                  type="button"
                  className="md:hidden inline-flex items-center justify-center size-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition"
                  onClick={() => setIsOpen(true)}
                  aria-label="Open sidebar"
                >
                  <Menu size={18} className="text-slate-800" />
                </button>

                <div className="hidden md:block">
                  <h1 className="text-sm font-semibold text-slate-900">
                    {t("header.title") || "Finance Manager"}
                  </h1>
                  <p className="text-xs text-slate-500">
                    {t("header.subtitle") || "Track income, expenses, and budgets"}
                  </p>
                </div>
              </div>

              {/* Search */}
              <div className="hidden md:flex items-center gap-2 w-full max-w-xl">
                <div className="flex items-center gap-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                  <Search size={18} className="text-slate-400" />
                  <input
                    type="text"
                    placeholder={t("transactions.searchPlaceholder")}
                    className="w-full bg-transparent text-sm text-slate-700 outline-none"
                    onChange={(e) => {
                      setSearch(e.target.value);
                      navigate("/transactions");
                    }}
                  />
                </div>
              </div>

              {/* Right controls */}
              <div className="flex items-center gap-3">
                <LangSwitch />

                {/* User dropdown */}
                <div className="relative" ref={userDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setShowUserDropdown((prev) => !prev)}
                    className="inline-flex items-center justify-center size-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition"
                    aria-label="User menu"
                  >
                    <UserCircle size={22} className="text-slate-700" />
                  </button>

                  {showUserDropdown && (
                    <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                      <div className="p-4">
                        <p className="text-xs text-slate-500">{t("auth.signedInAs") || "Signed in as"}</p>
                        <p className="mt-1 text-sm font-semibold text-slate-900 break-all">
                          {user?.email || t("auth.notSignedIn")}
                        </p>
                      </div>

                      <div className="p-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
                          border border-rose-200 bg-rose-50 text-rose-700 font-semibold hover:bg-rose-100 transition"
                        >
                          <LogOut size={18} />
                          {t("auth.logout")}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile search bar */}
            <div className="md:hidden px-4 pb-4">
              <div className="flex items-center gap-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  placeholder={t("transactions.searchPlaceholder")}
                  className="w-full bg-transparent text-sm text-slate-700 outline-none"
                  onChange={(e) => {
                    setSearch(e.target.value);
                    navigate("/transactions");
                  }}
                />
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="px-4 md:px-6 py-6">
              {loading ? <SkeletonLoader /> : <Outlet />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
