export async function getGeminiSuggestions(
  taskTitle: string
): Promise<string[]> {
  console.log(
    "Using Gemini API key:",
    process.env.GEMINI_API_KEY ? "YES" : "NO"
  );

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `Break down the task "${taskTitle}" into 3-5 actionable subtasks. List each on a new line.`,
              },
            ],
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Gemini API error response:", errorText);
    throw new Error(`Gemini API error: ${response.status} ${errorText}`);
  }

  const data = await response.json();

  const text: string =
    typeof data?.candidates?.[0]?.content?.parts?.[0]?.text === "string"
      ? data.candidates[0].content.parts[0].text
      : "";

  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}
