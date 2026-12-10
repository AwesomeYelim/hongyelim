import { getPosts } from "@/service/posts";
import { NextResponse } from "next/server";

/** Next 14 의 GET 기본 정적 캐시 유지 (Next 15 부터 기본이 동적) */
export const dynamic = "force-static";

export async function GET(req: Request) {
  const posts = await getPosts();

  return NextResponse.json(posts);
}
