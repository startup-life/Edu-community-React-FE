## React Server Components(RSC) 간단 비교와 실전용 예시

현재 프로젝트는 Vite 기반의 클라이언트 SPA입니다. RSC는 프레임워크(예: Next.js) 없이도 React에서 사용할 수 있지만, 일반적으로 `react-server-dom-webpack` + Node 서버 + Webpack 설정이 필요합니다. 아래는 개념 정리와 예시입니다.

### 다른 렌더링 방식과 비교

| 기술 | 렌더링 위치 | 클라이언트로 가는 JS | 데이터 가져오기 | 적합한 경우 |
| --- | --- | --- | --- | --- |
| CSR | 브라우저 | 많음(전체 번들) | 브라우저에서 API 호출 | 강한 인터랙션, SPA |
| SSR | 서버(요청마다 전체 페이지) | 많음(상호작용용 번들 포함) | 서버에서 호출 후 HTML 전송 | SEO 중요, 초기 표시 빨라야 함 |
| SSG | 빌드 타임/온디맨드 | 많음 | 빌드/재생성 시 서버 | 블로그/문서, 캐시 친화 |
| RSC | 서버(컴포넌트 단위) + 클라 혼합 | 최소(클라 컴포넌트만) | 서버 컴포넌트에서 직접 | 데이터 많은 페이지, 초기 로딩/SEO/보안 강화 |

핵심 요약
- 서버에서 UI까지 미리 만들어 보내 JS 번들을 크게 줄이고 초기 로딩을 빠르게 한다.
- 데이터 접근이 서버 근처라 지연이 적고, 민감 로직/키를 클라이언트에 노출하지 않는다.

---

### 예시 1) Next.js(App Router) 스타일: 서버에서 목록, 클라이언트는 정렬만 담당

서버는 데이터+초기 UI를, 클라이언트는 인터랙션(정렬/필터)을 담당하는 전형적인 RSC 패턴입니다.

```tsx
// app/page.tsx (Server Component - Next.js 13+ App Router)
import ClientSorter from "./components/ClientSorter";

export default async function Page() {
  const posts: { id: number; title: string }[] =
    await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(r => r.json());

  const titles = posts.map(p => p.title);

  return (
    <main>
      <h1>최근 글</h1>
      <ClientSorter items={titles} />
    </main>
  );
}
```

```tsx
// app/components/ClientSorter.tsx (Client Component)
"use client";
import { useMemo, useState } from "react";

export default function ClientSorter({ items }: { items: string[] }) {
  const [asc, setAsc] = useState(true);

  const sorted = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => (asc ? a.localeCompare(b) : b.localeCompare(a)));
    return copy;
  }, [items, asc]);

  return (
    <section>
      <button onClick={() => setAsc(v => !v)}>
        정렬: {asc ? "오름차순" : "내림차순"}
      </button>
      <ul>{sorted.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </section>
  );
}
```

---

### 예시 2) Plain React(Next.js 없이)에서도 RSC 사용하기 (요약)

RSC는 React 기능이므로 일반 React에서도 가능합니다. 보편적으로는 `react-server-dom-webpack`(RSDW)과 Node 서버, Webpack 구성이 필요합니다. 아래는 러프한 구성 예시입니다.

폴더 구조 예시
```
rsc-plain-react/
  package.json
  webpack.client.js
  webpack.server.js
  server.js                 # Node 서버 (Express 등)
  src/
    App.server.jsx          # 서버 컴포넌트
    ClientSorter.client.jsx # 클라이언트 컴포넌트
    bootstrap.client.jsx    # 클라이언트 부트스트랩
```

서버 엔트리(server.js)
```js
// 최소 개념 예시 (실사용 시 webpack manifest 연결 등 설정 필요)
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import React from "react";
import { renderToPipeableStream } from "react-server-dom-webpack/server";
import App from "./src/App.server.jsx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// RSC 페이로드를 반환하는 엔드포인트
app.get("/rsc", (req, res) => {
  res.setHeader("Content-Type", "text/x-component");
  const { pipe } = renderToPipeableStream(React.createElement(App), {/* manifest 등 설정 */});
  pipe(res);
});

// 정적 파일 서빙 (클라이언트 번들)
app.use(express.static(path.join(__dirname, "dist/client")));

app.listen(3000, () => {
  console.log("RSC demo running at http://localhost:3000");
});
```

클라이언트 부트스트랩(src/bootstrap.client.jsx)
```jsx
import React, { Suspense } from "react";
import { createRoot } from "react-dom/client";
import { createFromFetch } from "react-server-dom-webpack/client";

const container = document.getElementById("root");
const root = createRoot(container);

function App() {
  const content = createFromFetch(fetch("/rsc")); // 서버의 RSC 페이로드
  return <Suspense fallback="loading...">{content}</Suspense>;
}

root.render(<App />);
```

서버 컴포넌트(src/App.server.jsx)
```jsx
import React from "react";
import ClientSorter from "./ClientSorter.client.jsx";

export default async function App() {
  const posts = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then(r => r.json());
  const titles = posts.map(p => p.title);
  return (
    <main>
      <h1>최근 글</h1>
      <ClientSorter items={titles} />
    </main>
  );
}
```

클라이언트 컴포넌트(src/ClientSorter.client.jsx)
```jsx
"use client";
import React, { useMemo, useState } from "react";

export default function ClientSorter({ items }) {
  const [asc, setAsc] = useState(true);
  const sorted = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => (asc ? a.localeCompare(b) : b.localeCompare(a)));
    return copy;
  }, [items, asc]);

  return (
    <section>
      <button onClick={() => setAsc(v => !v)}>
        정렬: {asc ? "오름차순" : "내림차순"}
      </button>
      <ul>{sorted.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </section>
  );
}
```

주의사항
- 실제 구성에서는 Webpack의 RSC 관련 플러그인/설정과 서버/클라이언트 매니페스트 연결이 필요합니다. 위 코드는 러프한 개념 예시입니다.
- Vite는 시점에 따라 RSC를 직접 지원하지 않을 수 있으므로 Plain React에서는 RSDW + Webpack 조합이 일반적입니다.


