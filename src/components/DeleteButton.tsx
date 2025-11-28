"use client";
import { supabase } from "@/app/supabaseClient";
import { useRouter } from "next/navigation";

import { Button } from "./ui/button";

export default function DeleteButton({ bookId }: { bookId: string }) {
  const router = useRouter();
  const handleDelete = async () => {
    const { error } = await supabase.from("books").delete().eq("id", bookId);

    if (error) {
      console.log(error);
      alert("삭제 실패");
      return;
    }

    alert("삭제 성공");
    router.push("/list");
  };

  return (
    <div>
      <Button onClick={handleDelete}>삭제</Button>
    </div>
  );
}
