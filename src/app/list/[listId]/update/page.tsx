import { supabase } from "@/app/supabaseClient";
import UpdateButton from "@/components/UpdateButton";

export default async function UpdatePage({
  params,
}: {
  params: Promise<{ listId: string }>;
}) {
  const { listId } = await params;

  const { data: book, error } = await supabase
    .from("books")
    .select("*")
    .eq("id", listId)
    .single();

  if (error) {
    console.error(error);
    return;
  }

  return (
    <div>
      <p>{book.name}</p>
      <p>{book.author}</p>
      <UpdateButton
        bookId={book.id}
        updateName={book.name}
        updateAuthor={book.author}
      />
    </div>
  );
}
