"use client";

import { supabase } from "./supabaseClient";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [name, setName] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const router = useRouter();

  const addBtn = async () => {
    if (!name.trim()) {
      alert("제목을 입력해 주세요");
      return;
    }
    if (!author.trim()) {
      alert("글쓴이를 입력해 주세요");
      return;
    }

    const { error } = await supabase.from("books").insert({
      name,
      author,
    });

    if (error) {
      console.error(error);
      return;
    }

    setName("");
    setAuthor("");
    alert("작성 완료");

    router.push("/list");
  };
  return (
    <div>
      <p>독서 목록</p>
      <div>
        <Input
          placeholder="제목을 입력해 주세요"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="글쓴이를 입력해 주세요"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <Button onClick={addBtn}>추가</Button>
      </div>
    </div>
  );
}
