interface ReadingGoalProps {
  target: number;
  completed: number;
}

export default function ReadingGoal({
  target,
  completed,
}: ReadingGoalProps) {
  const percentage =
    target > 0 ? Math.min((completed / target) * 100, 100) : 0;

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h2 className="font-bold text-[#292342]">Annual Reading Goal</h2>

      <div className="mt-4 flex items-end justify-between">
        <p className="text-3xl font-bold text-[#5938bd]">
          {completed}
          <span className="text-base font-medium text-gray-400">
            {" "}/ {target} books
          </span>
        </p>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-violet-600 transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-gray-500">
        {Math.round(percentage)}% of your yearly goal completed
      </p>
    </section>
  );
}