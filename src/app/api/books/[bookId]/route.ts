import { deleteBookController } from "@/server/contollers/book.controller";

export const runtime = "nodejs";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ bookId: string }> }
) {
  const { bookId } = await params;

  return deleteBookController(bookId);
}