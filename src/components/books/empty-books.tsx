import Link from "next/link";

interface EmptyBooksProps {
  hasSearchOrFilter: boolean;
}

export default function EmptyBooks({
  hasSearchOrFilter,
}: EmptyBooksProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-6 py-14 text-center">
      <div className="text-5xl">📚</div>

      <h3 className="mt-4 text-lg font-bold text-[#292342]">
        {hasSearchOrFilter ? "No books found" : "Your library is empty"}
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
        {hasSearchOrFilter
          ? "Try changing your search or selecting a different reading status."
          : "Start building your personal library by adding your first book."}
      </p>

      {!hasSearchOrFilter && (
        <Link
          href="/books/new"
          className="mt-6 inline-flex rounded-xl bg-[#5938bd] px-6 py-3 text-sm font-semibold text-white hover:bg-[#472ba0]"
        >
          + Add Your First Book
        </Link>
      )}
    </div>
  );
}
