import Link from "next/link";

export default function BooksHeader() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#f5e6d9] via-[#f9eee7] to-[#eee2d6] px-6 py-8 sm:px-10">
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-5xl">📖</span>

            <h1 className="text-3xl font-bold text-[#292342] sm:text-4xl">
              My Books
            </h1>
          </div>

          <p className="mt-3 text-sm text-[#514563] sm:text-base">
            Your personal library. Track your reading journey.
          </p>
        </div>

        <Link
          href="/books/new"
          className="inline-flex items-center gap-2 rounded-xl bg-[#5938bd] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#472ba0]"
        >
          <span className="text-xl">+</span>
          Add a Book
        </Link>
      </div>
    </section>
  );
}
