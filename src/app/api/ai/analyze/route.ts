import { NextRequest, NextResponse } from "next/server";

// Civic issue categories the AI can detect
const CIVIC_CATEGORIES = [
  "Pothole",
  "Water Leakage",
  "Garbage Dump",
  "Broken Streetlight",
  "Drainage Problem",
  "Road Damage",
  "Public Safety Issue",
  "Traffic Hazard",
  "Encroachment",
  "Damaged Infrastructure",
];

const FALLBACK_DESCRIPTIONS: Record<string, string> = {
  "Pothole": "Large pothole detected on the road surface causing significant safety hazard for motorists and pedestrians. Immediate repair required to prevent vehicle damage and accidents.",
  "Water Leakage": "Major water pipe leak detected causing road flooding and water wastage. Infrastructure inspection and repair needed urgently to prevent further damage.",
  "Garbage Dump": "Unauthorized garbage dumping site detected with mixed waste. Health hazard risk due to potential mosquito breeding and pollution. Immediate cleanup required.",
  "Broken Streetlight": "Non-functional street lighting detected creating safety hazard during night hours. Electrical inspection and bulb/fixture replacement needed.",
  "Drainage Problem": "Blocked or damaged drainage system detected causing waterlogging. Storm drain clearance required to prevent flooding during rain.",
  "Road Damage": "Significant road surface damage detected. Structural integrity compromised requiring urgent repair to ensure public safety.",
  "Public Safety Issue": "Public safety hazard detected in the area. Immediate assessment and corrective action required.",
  "Traffic Hazard": "Traffic hazard identified on the road. Urgent attention needed to prevent accidents.",
};

const GEMINI_PROMPT = `You are an AI system that analyzes images of civic infrastructure problems in Indian cities.

Analyze the provided image and respond with ONLY valid JSON in exactly this format (no markdown, no extra text):
{
  "category": "<one of: Pothole, Water Leakage, Garbage Dump, Broken Streetlight, Drainage Problem, Road Damage, Public Safety Issue, Traffic Hazard, Encroachment, Damaged Infrastructure>",
  "confidence": <integer 70-99>,
  "severity": "<one of: low, medium, high, critical>",
  "description": "<2-3 sentences describing what you see and why it's a civic issue>",
  "priorityScore": <integer 40-100>,
  "isDuplicate": false,
  "estimatedSize": "<small|medium|large>",
  "immediateRisk": <true|false>
}

Severity guidelines:
- critical: immediate danger to life or major infrastructure failure
- high: significant impact on daily life and safety
- medium: noticeable impact but not immediately dangerous  
- low: minor inconvenience

If the image does not show a civic issue, still pick the closest category and set confidence below 75.`;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as File | null;
    const geminiKey = process.env.GEMINI_API_KEY;

    // Use real Gemini Vision API when key is available
    if (geminiKey && geminiKey !== "your_gemini_api_key_here" && image) {
      try {
        const { GoogleGenerativeAI } = await import("@google/generative-ai");
        const genAI = new GoogleGenerativeAI(geminiKey);
        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash",
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 512,
          },
        });

        const imageBytes = await image.arrayBuffer();
        const base64 = Buffer.from(imageBytes).toString("base64");

        const result = await model.generateContent([
          {
            inlineData: {
              mimeType: (image.type || "image/jpeg") as any,
              data: base64,
            },
          },
          GEMINI_PROMPT,
        ]);

        const rawText = result.response.text().trim();
        
        // Extract JSON from response (handle potential markdown wrapping)
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error("No JSON in Gemini response");

        const parsed = JSON.parse(jsonMatch[0]);

        // Validate and sanitize the response
        const category = CIVIC_CATEGORIES.includes(parsed.category)
          ? parsed.category
          : "Road Damage";

        return NextResponse.json({
          category,
          confidence: Math.min(99, Math.max(50, Number(parsed.confidence) || 85)),
          severity: ["low", "medium", "high", "critical"].includes(parsed.severity)
            ? parsed.severity
            : "medium",
          description: parsed.description || FALLBACK_DESCRIPTIONS[category],
          priorityScore: Math.min(100, Math.max(30, Number(parsed.priorityScore) || 70)),
          isDuplicate: false,
          estimatedSize: parsed.estimatedSize || "medium",
          immediateRisk: Boolean(parsed.immediateRisk),
          department: getDepartment(category),
          estimatedResolution: getETA(parsed.severity),
          aiPowered: true,
        });
      } catch (geminiError: any) {
        console.error("Gemini Vision error:", geminiError?.message);
        // Fall through to mock response
      }
    }

    // ── Mock fallback (no key / Gemini failed) ──────────────────────────────
    const MOCK_POOL = [
      { category: "Pothole", confidence: 94, severity: "high", priority: 87 },
      { category: "Water Leakage", confidence: 91, severity: "high", priority: 83 },
      { category: "Garbage Dump", confidence: 88, severity: "medium", priority: 62 },
      { category: "Road Damage", confidence: 97, severity: "critical", priority: 96 },
      { category: "Broken Streetlight", confidence: 78, severity: "medium", priority: 55 },
      { category: "Drainage Problem", confidence: 83, severity: "high", priority: 71 },
    ];

    const pick = MOCK_POOL[Math.floor(Math.random() * MOCK_POOL.length)];
    await new Promise((r) => setTimeout(r, 1200)); // Simulate network delay

    return NextResponse.json({
      ...pick,
      description: FALLBACK_DESCRIPTIONS[pick.category],
      priorityScore: pick.priority,
      isDuplicate: false,
      estimatedSize: "medium",
      immediateRisk: pick.severity === "critical",
      department: getDepartment(pick.category),
      estimatedResolution: getETA(pick.severity),
      aiPowered: false,
    });
  } catch (error: any) {
    console.error("AI analyze route error:", error);
    return NextResponse.json(
      { error: "Analysis failed", details: error?.message },
      { status: 500 }
    );
  }
}

function getDepartment(category: string): string {
  const map: Record<string, string> = {
    "Pothole": "BBMP Roads Division",
    "Road Damage": "BBMP Roads Division",
    "Damaged Infrastructure": "BBMP Roads Division",
    "Water Leakage": "BWSSB Water Supply",
    "Garbage Dump": "BBMP Solid Waste",
    "Broken Streetlight": "BESCOM Electrical",
    "Drainage Problem": "BBMP Health & Sanitation",
    "Public Safety Issue": "Traffic Police",
    "Traffic Hazard": "Traffic Police",
    "Encroachment": "BBMP Encroachment Cell",
  };
  return map[category] || "BBMP General Division";
}

function getETA(severity: string): string {
  const map: Record<string, string> = {
    critical: "24–48 hours",
    high: "2–4 days",
    medium: "5–7 days",
    low: "2 weeks",
  };
  return map[severity] || "5–7 days";
}
