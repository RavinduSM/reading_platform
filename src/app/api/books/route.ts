import { createBookController, getUserBooksController } from "@/server/contollers/book.controller";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return createBookController(request);
}

export async function GET() {
  return getUserBooksController();
}