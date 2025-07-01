import { NextResponse } from "next/server";
import { getGeminiSuggestions } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const { title } = await request.json();

    if (!title) {
      return NextResponse.json(
        { error: "Missing task title" },
        { status: 400 }
      );
    }

    const suggestions = await getGeminiSuggestions(title);

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error("Error in suggest-subtasks API:", error);
    return NextResponse.json(
      { error: "Failed to get suggestions" },
      { status: 500 }
    );
  }
}
