import { NextRequest } from "next/server";

import {
  startReadingSessionController,
  getUserReadingProgressController,
} from "@/server/contollers/reading-progress.controller";

// POST /api/reading-progress
export async function POST(request: NextRequest) {
  return startReadingSessionController(request);
}

// GET /api/reading-progress
export async function GET() {
  return getUserReadingProgressController();
}