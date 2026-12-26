import { NextResponse } from "next/server";

/**
 * 중고마켓 검색 프록시의 공통 부분 (PowerSearchEngine 용)
 * 다른 사이트의 브라우저 요청을 허용하지 않는(CORS) 마켓을 여기서 대신 받아 검색 결과만 돌려준다.
 * GET /api/<마켓>?q=<검색어> -> { items: [...] }
 * 가는 곳은 라우트마다 검색 주소 하나로 고정이고, 부를 수 있는 곳은 ALLOW 의 Origin 뿐이다.
 */
const ALLOW = ["https://awesomeyelim.github.io", "http://localhost:3000", "http://localhost:3456"];

export const marketProxy = (market: string, search: (q: string) => Promise<object[]>) => async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  const headers: Record<string, string> = ALLOW.includes(origin)
    ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" }
    : {};

  if (origin && !ALLOW.includes(origin)) {
    return NextResponse.json({ error: "origin not allowed" }, { status: 403 });
  }

  const q = (new URL(req.url).searchParams.get("q") ?? "").trim();
  if (!q || q.length > 60) {
    return NextResponse.json({ error: "q is required (60 characters at most)" }, { status: 400, headers });
  }

  try {
    return NextResponse.json({ items: await search(q) }, { headers });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: `${market} request failed` }, { status: 502, headers });
  }
};
