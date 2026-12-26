import Link from "next/link";
import SignOutButton from "./sign-out-button";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "⌂",
  },
  {
    label: "My Books",
    href: "/books",
    icon: "▣",
  },
  {
    label: "My Lessons",
    href: "/lessons",
    icon: "♧",
  },
  {
    label: "My Belongings",
    href: "/belongings",
    icon: "☆",
  },
  {
    label: "Insights",
    href: "/insights",
    icon: "▥",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "⚙",
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-[230px] shrink-0 flex-col bg-[#292342] text-white lg:flex">

      {/* Logo */}
      <div className="px-8 pt-9">
        <div className="text-5xl text-violet-300">📖</div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight">
          ReadSpace
        </h1>

        <p className="mt-1 text-xs tracking-wide text-purple-200">
          Read · Learn · Grow
        </p>
      </div>

      {/* Navigation */}
      <nav className="mt-12 flex-1 space-y-2 px-4">
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-medium transition ${
              item.href === "/books"
                ? "bg-[#6047b4] text-white"
                : "text-purple-100 hover:bg-white/10"
            }`}
          >
            <span className="w-7 text-center text-2xl">
              {item.icon}
            </span>

            {item.label}
          </Link>
        ))}
      </nav>

      {/* Reading message */}
      <div className="mx-5 mb-5 rounded-2xl bg-[#211c38] p-5">
        <p className="text-sm leading-6 text-purple-100">
          Keep reading,
          <br />
          your next adventure awaits!
        </p>

        <div className="mt-3 text-3xl">🌱</div>
      </div>

      {/* Sign out */}
      <div className="border-t border-white/15 p-6">
        <SignOutButton />
      </div>
    </aside>
  );
}