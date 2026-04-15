import { NextRequest, NextResponse } from "next/server";
import { getTasks, createTask } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getTasks());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const title = (body.title ?? "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  const task = createTask({ title, description: body.description?.trim() });
  return NextResponse.json(task, { status: 201 });
}
