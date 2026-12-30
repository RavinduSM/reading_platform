import { getUserBooksWithProgressController } from "@/server/contollers/book.controller";

export async function GET() {
  return getUserBooksWithProgressController();
}