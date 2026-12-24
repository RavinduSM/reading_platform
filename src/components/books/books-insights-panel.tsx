import ReadingStats from "./reading-stats";
import ReadingGoal from "./reading-goal";
import ReadingQuote from "./reading-quote";

export default function BooksInsightsPanel() {
  return (
    <aside className="space-y-5">
      <ReadingStats
        totalBooks={24}
        currentlyReading={8}
        completed={12}
      />

      <ReadingGoal target={30} completed={12} />

      <ReadingQuote />
    </aside>
  );
}