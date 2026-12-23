interface TopbarProps {
  user: {
    name: string;
    email: string;
  };
}

export default function Topbar({ user }: TopbarProps) {
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-gray-100 bg-white px-5 sm:px-8 lg:px-10">

      {/* Search */}
      <div className="flex w-full max-w-[475px] items-center gap-3 rounded-full border border-gray-200 bg-[#faf9f8] px-5 py-3">
        <span className="text-xl text-gray-500">⌕</span>

        <input
          type="search"
          placeholder="Search your books..."
          aria-label="Search your books"
          className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-500"
        />
      </div>

      {/* User area */}
      <div className="ml-4 flex shrink-0 items-center gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="relative text-2xl text-[#292342]"
        >
          ♧

          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white">
            2
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#292342] text-sm font-semibold text-white">
            {initials || "R"}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#292342]">
              {user.name}
            </p>

            <p className="max-w-[150px] truncate text-xs text-gray-500">
              {user.email}
            </p>
          </div>

          <span className="text-gray-500">⌄</span>
        </div>
      </div>
    </header>
  );
}