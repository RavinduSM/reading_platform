import BookDetailsContent from "@/components/books/book-details-content";

interface BookDetailsPageProps {
  params: Promise<{ bookId: string }>;
}

export default async function BookDetailsPage({
  params,
}: BookDetailsPageProps) {
  const { bookId } = await params;

  return <BookDetailsContent bookId={bookId} />;
}
