
"use client";

import { useState } from "react";
import UpdateProgressModal from "./update-progress-modal";
import type { UpdatedReadingProgress } from "./book-card";

interface UpdateProgressButtonProps {
  bookId: string;
  bookTitle: string;
  currentPage: number;
  totalPages: number;
  readingProgressId?: string;
  onProgressUpdated: (
    bookId: string,
    progress: UpdatedReadingProgress
  ) => void;
}

export default function UpdateProgressButton({
  bookId,
  bookTitle,
  currentPage,
  totalPages,
  readingProgressId,
  onProgressUpdated,
}: UpdateProgressButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!readingProgressId || totalPages <= 0) {
    return null;
  }

  async function handleSave(newPage: number) {
    try {
      setSaving(true);
      setError(null);

      const response = await fetch(
        `/api/reading-progress/${readingProgressId}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentPage: newPage,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to update reading progress."
        );
      }

      onProgressUpdated(bookId, result.data);

      setIsModalOpen(false);

    } catch (error) {
      console.error("Update reading progress error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError(null);
          setIsModalOpen(true);
        }}
        disabled={saving}
        className="w-full rounded-xl border border-violet-200 bg-white px-3 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-50 disabled:opacity-50"
      >
        Update Progress
      </button>

      {isModalOpen && (
        <UpdateProgressModal
          bookTitle={bookTitle}
          currentPage={currentPage}
          totalPages={totalPages}
          onClose={() => {
            if (!saving) setIsModalOpen(false);
          }}
          onSave={handleSave}
          saving={saving}
          error={error}
        />
      )}
    </>
  );
}
