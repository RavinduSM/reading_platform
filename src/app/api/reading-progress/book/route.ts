import { NextRequest } from "next/server";

import {
  getBookReadingProgressController,
} from "@/server/contollers/reading-progress.controller";

// GET /api/reading-progress/book?bookId=...
export async function GET(request: NextRequest) {
  return getBookReadingProgressController(request);
}