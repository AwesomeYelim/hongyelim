import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mdPath = path.join(process.cwd(), "data/md", `${id}.md`);

  const mdPost = await fs.readFile(mdPath, "utf-8");

  return NextResponse.json(mdPost);
}
