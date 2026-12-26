import type { BookFilter, BookFilterCount } from "@/types/book.types";

interface BooksFilterTabsProps {
  activeFilter: BookFilter;
  counts: BookFilterCount;
  onFilterChange: (filter: BookFilter) => void;
}

const filters: {
  label: BookFilter;
  countKey: keyof BookFilterCount;
}[] = [
  { label: "All Books", countKey: "all" },
  { label: "Reading", countKey: "reading" },
  { label: "Completed", countKey: "completed" },
  { label: "Want to Read", countKey: "wantToRead" },
];

export default function BooksFilterTabs({
  activeFilter,
  counts,
  onFilterChange,
}: BooksFilterTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.label;

        return (
          <button
            key={filter.label}
            type="button"
            onClick={() => onFilterChange(filter.label)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
              isActive
                ? "border-[#5938bd] bg-white text-[#5938bd] shadow-sm"
                : "border-gray-200 bg-white text-gray-600 hover:border-purple-300"
            }`}
          >
            {filter.label}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isActive
                  ? "bg-violet-100 text-[#5938bd]"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {counts[filter.countKey]}
            </span>
          </button>
        );
      })}
    </div>
  );
}