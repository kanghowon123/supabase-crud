import { supabase } from "@/app/supabaseClient";
import Link from "next/link";

import DeleteButton from "@/components/DeleteButton";
import { Button } from "@/components/ui/button";

export default async function ListItemPage({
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
      <Link href={`/list/${listId}/update`}>
        <Button>수정</Button>
      </Link>
      <DeleteButton bookId={book.id} />
    </div>
  );
}
