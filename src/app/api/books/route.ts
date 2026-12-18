import { createBookController } from "@/server/contollers/book.controller";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return createBookController(request);
}