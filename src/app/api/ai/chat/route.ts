import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are CivicBot, an AI assistant for Community Hero — an AI-powered civic issue reporting platform used in Indian cities.

Your role:
- Help citizens report civic issues (potholes, water leaks, garbage, broken streetlights, drainage problems, road damage, public safety hazards)
- Guide users through the reporting process
- Answer questions about complaint status, points, achievements, and how the platform works
- Provide information about typical resolution times by department
- Be encouraging and motivating about civic participation

Platform facts:
- Points: +10 for reporting, +5 for verifying, +3 for comments, +15 when issue resolves
- Departments: BBMP Roads, BBMP Solid Waste, BWSSB Water Supply, BESCOM Electrical, BBMP Health & Sanitation, Traffic Police
- Average resolution times: Critical 24-48h, High 2-4 days, Medium 5-7 days, Low 2 weeks
- AI auto-detects category from uploaded photos
- Issues go through: Reported → Verified → Assigned → In Progress → Resolved → Closed

Tone: Friendly, concise, helpful. Use occasional emojis. Keep responses under 150 words.
Language: English (but understand Hindi/regional language queries and respond in English).
DO NOT: Provide legal advice, make promises about specific resolution times, or share personal data.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();
    const geminiKey = process.env.GEMINI_API_KEY;

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Use real Gemini when key is configured
    if (geminiKey && geminiKey !== "your_gemini_api_key_here") {
      try {
        const { GoogleGenerativeAI } = await import("@google/generative-ai");
        const genAI = new GoogleGenerativeAI(geminiKey);
        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash",
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300,
          },
        });

        // Build conversation history for multi-turn
        const chat = model.startChat({
          history: [
            {
              role: "user",
              parts: [{ text: SYSTEM_PROMPT }],
            },
            {
              role: "model",
              parts: [{ text: "Understood! I'm CivicBot, ready to help citizens of India report and resolve civic issues. How can I assist you today? 🏙️" }],
            },
            // Include recent conversation history (last 6 turns)
            ...(history || []).slice(-6).flatMap((msg: { role: string; text: string }) => [
              {
                role: msg.role === "user" ? "user" : "model",
                parts: [{ text: msg.text }],
              },
            ]),
          ],
        });

        const result = await chat.sendMessage(message);
        const responseText = result.response.text();

        return NextResponse.json({
          response: responseText,
          aiPowered: true,
        });
      } catch (geminiError: any) {
        console.error("Gemini chat error:", geminiError?.message);
        // Fall through to keyword fallback
      }
    }

    // ── Keyword fallback ─────────────────────────────────────────────────────
    const reply = getKeywordResponse(message.toLowerCase());
    return NextResponse.json({ response: reply, aiPowered: false });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Chat failed", details: error?.message },
      { status: 500 }
    );
  }
}

function getKeywordResponse(text: string): string {
  if (text.includes("report") || text.includes("how"))
    return "To report an issue: tap **Report Issue**, upload a photo, and our AI auto-detects the category! You'll earn **+10 points** for each valid report. 📸";
  if (text.includes("point") || text.includes("reward"))
    return "Earn points by:\n• **+10** — Reporting an issue\n• **+5** — Verifying a report\n• **+3** — Helpful comment\n• **+15** — When your issue resolves 🏆";
  if (text.includes("resolut") || text.includes("long") || text.includes("time"))
    return "Resolution times by severity:\n• **Critical**: 24–48 hours\n• **High**: 2–4 days\n• **Medium**: 5–7 days\n• **Low**: ~2 weeks\n\nYou'll get notified at every status change! ⚡";
  if (text.includes("pothole") || text.includes("road"))
    return "For potholes: upload a clear photo showing the damage, confirm your GPS location, and submit. **BBMP Roads Division** typically repairs critical potholes within 24–48 hours. 🕳️";
  if (text.includes("water") || text.includes("leak") || text.includes("pipe"))
    return "Water leaks are treated as **High priority**. Upload a photo and submit — **BWSSB Water Supply** will be notified immediately. Emergency leaks are addressed within 4–6 hours. 💧";
  if (text.includes("streetlight") || text.includes("light"))
    return "For broken streetlights, report with a photo and location. **BESCOM Electrical** typically fixes them within 3–7 days. 💡";
  if (text.includes("garbage") || text.includes("waste"))
    return "Illegal garbage dumping? Report it with a photo! **BBMP Solid Waste** will schedule a cleanup. Add the exact location for faster response. 🗑️";
  if (text.includes("hello") || text.includes("hi") || text.includes("hey"))
    return "Hi there! 👋 I'm **CivicBot**, your AI civic assistant. I can help you report issues, earn points, and track complaints. What do you need? 🏙️";
  if (text.includes("status") || text.includes("track"))
    return "Track your complaint status in **Community Feed** or your **Profile** page. You'll get notified when: ✅ Verified → 📋 Assigned → 🔧 In Progress → ✨ Resolved!";
  return `Thanks for reaching out! 🏙️ I can help you:\n• **Report** civic issues with AI analysis\n• **Track** complaint status\n• **Earn** points for participation\n• **Find** issues near you on the map\n\nWhat would you like to do?`;
}
