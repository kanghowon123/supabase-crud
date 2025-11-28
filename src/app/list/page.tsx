import { supabase } from "../supabaseClient";
import Link from "next/link";
export default async function ListPage() {
  const { data, error } = await supabase
    .from("books")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return;
  }

  if (data.length === 0) {
    return (
      <div>
        <p>게시글이 없습니다</p>
      </div>
    );
  }

  return (
    <div>
      <div>리스트</div>
      <ul>
        {data.map((book) => (
          <li key={book.id}>
            <Link href={`list/${book.id}`}>
              <p>{book.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
