import BooksFilterTabs from "./books-filter-tabs";
import BooksSortSelect from "./books-sort-select";
import BooksViewToggle from "./books-view-toggle";

import type {
  BookFilter,
  BookFilterCount,
  BookSortOption,
  BookView,
} from "@/types/book.types";

interface BooksToolbarProps {
  activeFilter: BookFilter;
  counts: BookFilterCount;
  sortBy: BookSortOption;
  view: BookView;
  onFilterChange: (filter: BookFilter) => void;
  onSortChange: (sort: BookSortOption) => void;
  onViewChange: (view: BookView) => void;
}

export default function BooksToolbar({
  activeFilter,
  counts,
  sortBy,
  view,
  onFilterChange,
  onSortChange,
  onViewChange,
}: BooksToolbarProps) {
  return (
    <div className="flex flex-col gap-4">
    <BooksFilterTabs
        activeFilter={activeFilter}
        counts={counts}
        onFilterChange={onFilterChange}
    />

    <div className="flex flex-wrap items-center justify-between gap-3">
        <BooksSortSelect
        sortBy={sortBy}
        onSortChange={onSortChange}
        />

        <BooksViewToggle
        view={view}
        onViewChange={onViewChange}
        />
    </div>
    </div>
  );
}