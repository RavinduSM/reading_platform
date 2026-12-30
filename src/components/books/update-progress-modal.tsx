
"use client";

import { useState } from "react";

interface UpdateProgressModalProps {
  bookTitle: string;
  currentPage: number;
  totalPages: number;
  onClose: () => void;
  onSave: (currentPage: number) => void;
  saving: boolean;
  error: string | null;
}

export default function UpdateProgressModal({
  bookTitle,
  currentPage,
  totalPages,
  onClose,
  onSave,
  saving,
  error,
}: UpdateProgressModalProps) {
  const [page, setPage] = useState(String(currentPage));

  const pageNumber = Number(page);

  const isValid =
    page.trim() !== "" &&
    Number.isInteger(pageNumber) &&
    pageNumber >= 0 &&
    pageNumber <= totalPages &&
    totalPages > 0;

  const percentage = isValid
    ? Math.round((pageNumber / totalPages) * 100)
    : 0;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid || saving) return;

    onSave(pageNumber);
 }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-progress-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2
              id="update-progress-title"
              className="text-xl font-bold text-[#292342]"
            >
              Update Reading Progress
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {bookTitle}
            </p>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
            </p>
            )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg px-2 py-1 text-xl text-gray-500 hover:bg-gray-100"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="current-page"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Current Page
            </label>

            <input
              id="current-page"
              type="number"
              min={0}
              max={totalPages}
              step={1}
              value={page}
              onChange={(event) => setPage(event.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

            <p className="mt-2 text-xs text-gray-500">
              Total pages: {totalPages}
            </p>

            {!isValid && (
              <p className="mt-2 text-sm text-red-600">
                Enter a whole number between 0 and {totalPages}.
              </p>
            )}
          </div>

          <div className="rounded-xl bg-violet-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">
                Reading Progress
              </span>

              <span className="font-bold text-violet-700">
                {percentage}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-violet-100">
              <div
                className="h-full rounded-full bg-violet-600 transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
                type="submit"
                disabled={!isValid || saving}
                className="flex-1 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                {saving ? "Saving..." : "Save Progress"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
