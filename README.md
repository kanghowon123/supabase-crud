참고 영상
https://www.youtube.com/watch?v=AAh70ZU2lAU

**슈퍼베이스 세팅**

- Project에서 New project로 하나 만들어주기
- 밑에 내리면 문서가 있음

```tsx
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qzkktigrixdurjkqckxk.supabase.co";
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);
```

`@supabase/supabase-js`를 설치 해줌

```terminal
pnpm add @supabase/supabase-js
```

package.json을 확인해보면 dependencies에 추가가 된것을 확인 가능

공식문서 참고 (DOCS - Next.js)
https://supabase.com/docs/guides/getting-started/quickstarts/nextjs

- .env.local 생성해서 발급받은 URL과 KEY값을 넣어준다
- src경로에 `supabaseClient.tsx`를 만들어줌

```tsx
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);
```

필요시 불러다 쓸거기 떄문에 export를 해둔다!

- 슈퍼베이스 가서 테이블 만들어주기

**슈퍼베이스 정리**

```tsx
// 1. 데이터 추가(INSERT)
  .from("books") // 테이블 명
  .insert({
    name,
    author
  }) // 추가할 컬럼

// 2. 데이터 불러오기(SELECT)
  .from("books") // 테이블 명
  .select("*") // 테이블의 모든 컬럼
  .order("created_at", { ascending: false }); // 최신순 정렬

// 특정 조건으로 불러오기
  .from("books")
  .select("*")
  .eq("author", "J.K. Rowling");   // author == 값

// 3. 수정(UPDATE)
  .from("books")
  .update({ name }) // 업데이트 할 컬럼
  .eq("id", lisiId)
  .select();

// 4. 삭제(DELETE)
  .from("books")
  .delete()
  .eq("id", lisiId);
```

**shadcn 설치해주기**
https://ui.shadcn.com/docs/installation/next

`pnpm dlx shadcn@latest init`
