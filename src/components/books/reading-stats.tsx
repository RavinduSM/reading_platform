interface ReadingStatsProps {
  totalBooks: number;
  currentlyReading: number;
  completed: number;
}

export default function ReadingStats({
  totalBooks,
  currentlyReading,
  completed,
}: ReadingStatsProps) {
  const stats = [
    { label: "Total Books", value: totalBooks, icon: "📚" },
    { label: "Reading", value: currentlyReading, icon: "📖" },
    { label: "Completed", value: completed, icon: "✓" },
  ];

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h2 className="font-bold text-[#292342]">Reading Stats</h2>

      <div className="mt-4 space-y-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50">
                {stat.icon}
              </span>
              <span className="text-sm text-gray-600">{stat.label}</span>
            </div>

            <span className="font-bold text-[#292342]">{stat.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}