import type { BookSortOption } from "@/types/book.types";

interface BooksSortSelectProps {
  sortBy: BookSortOption;
  onSortChange: (sort: BookSortOption) => void;
}

export default function BooksSortSelect({
  sortBy,
  onSortChange,
}: BooksSortSelectProps) {
  return (
    <select
      value={sortBy}
      onChange={(event) =>
        onSortChange(event.target.value as BookSortOption)
      }
      aria-label="Sort books"
      className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
    >
      <option value="Recently Added">Recently Added</option>
      <option value="Title">Title</option>
      <option value="Progress">Progress</option>
    </select>
  );
}