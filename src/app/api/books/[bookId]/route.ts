import { deleteBookController, getBookByIdController, updateBookController } from "@/server/contollers/book.controller";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ bookId: string }> }
) {
  const { bookId } = await params;

  return getBookByIdController(bookId);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ bookId: string }> }
) {
  const { bookId } = await params;

  return updateBookController(request, bookId);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ bookId: string }> }
) {
  const { bookId } = await params;

  return deleteBookController(bookId);
}