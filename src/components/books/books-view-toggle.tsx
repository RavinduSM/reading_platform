import type { BookView } from "@/types/book.types";

interface BooksViewToggleProps {
  view: BookView;
  onViewChange: (view: BookView) => void;
}

export default function BooksViewToggle({
  view,
  onViewChange,
}: BooksViewToggleProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onViewChange("grid")}
        aria-label="Grid view"
        aria-pressed={view === "grid"}
        className={`rounded-xl px-4 py-3 text-lg transition ${
          view === "grid"
            ? "bg-[#5938bd] text-white"
            : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
        }`}
      >
        ▦
      </button>

      <button
        type="button"
        onClick={() => onViewChange("list")}
        aria-label="List view"
        aria-pressed={view === "list"}
        className={`rounded-xl px-4 py-3 text-lg transition ${
          view === "list"
            ? "bg-[#5938bd] text-white"
            : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
        }`}
      >
        ☷
      </button>
    </div>
  );
}