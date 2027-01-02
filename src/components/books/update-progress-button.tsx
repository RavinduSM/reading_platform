"use client";

import { useState } from "react";
import UpdateProgressModal from "./update-progress-modal";

interface DetailsUpdateProgressButtonProps {
  bookId: string;
  bookTitle: string;
  readingProgressId: string;
  currentPage: number;
  totalPages: number;
  onProgressUpdated: (progress: {
    currentPage: number;
    totalPages: number;
    progressPercentage: number;
    status: "READING" | "COMPLETED";
    completedAt?: string;
  }) => void;
}

export default function DetailsUpdateProgressButton({
  bookTitle,
  readingProgressId,
  currentPage,
  totalPages,
  onProgressUpdated,
}: DetailsUpdateProgressButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

      const updated = result.data;

      onProgressUpdated({
        currentPage: updated.currentPage,
        totalPages: updated.totalPages,
        progressPercentage: updated.progressPercentage,
        status: updated.status,
        completedAt: updated.completedAt,
      });

      setShowModal(false);
    } catch (error) {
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
          setShowModal(true);
        }}
        className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
      >
        Update Reading Progress
      </button>

      {showModal && (
        <UpdateProgressModal
          bookTitle={bookTitle}
          currentPage={currentPage}
          totalPages={totalPages}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
          saving={saving}
          error={error}
        />
      )}
    </>
  );
}
