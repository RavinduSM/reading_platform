import { NextRequest } from "next/server";

import {
  updateReadingProgressController,
  deleteReadingSessionController,
} from "@/server/contollers/reading-progress.controller";

// PATCH /api/reading-progress/:progressId
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ progressId: string }> }
) {
  const { progressId } = await params;

  return updateReadingProgressController(request, progressId);
}

// DELETE /api/reading-progress/:progressId
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ progressId: string }> }
) {
  const { progressId } = await params;

  return deleteReadingSessionController(progressId);
}