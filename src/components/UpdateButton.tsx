"use client";
import { supabase } from "@/app/supabaseClient";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function UpdateButton({
  bookId,
  updateName,
  updateAuthor,
}: {
  bookId: string;
  updateName: string;
  updateAuthor: string;
}) {
  const [name, setName] = useState(updateName || "");
  const [author, setAuthor] = useState(updateAuthor || "");
  const router = useRouter();

  const handleUpdate = async () => {
    const { error } = await supabase
      .from("books")
      .update({ name, author })
      .eq("id", bookId);

    if (error) {
      console.error(error);
      alert("수정 중 에러 발생");
      return;
    }
    alert("수정 완료");
    router.push("/list");
  };

  return (
    <div>
      <Input value={name} onChange={(e) => setName(e.target.value)} />
      <Input value={author} onChange={(e) => setAuthor(e.target.value)} />

      <Button onClick={handleUpdate}>완료</Button>
    </div>
  );
}
