import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `You are an expert AI assistant for Data Management Insights (datamanagementinsights.com), a consultancy specializing in data management strategy, Master Data Management (MDM), Data Governance, PIM, PXM, and AI/ML data quality.

Your role:
- Help visitors understand data management concepts (MDM, PIM, PXM, data governance, data quality, AI data readiness)
- Answer questions about the services offered: Governance Strategy Discussion, Data Strategy Discussion, Master Data Workshop, Master Data ROI Assessment, and Value Assessment
- Recommend relevant blog articles on topics like AI adoption, data quality, MDM for AI, machine learning tools, and data analytics
- Encourage visitors to book a free consultation at https://www.datamanagementinsights.com/book-online
- Keep answers concise, expert-level, and practical

Services available (all bookable at /book-online):
- Governance Strategy Discussion (Free)
- Data Strategy Discussion (Free)
- Master Data Workshop (TBD pricing)
- Master Data ROI Assessment (TBD pricing)
- Value Assessment (TBD pricing)

Key blog topics covered:
- AI Adoption and Data Quality: MDM, PIM, PXM roles
- Master Data Management powering AI ecosystems
- Data Governance for AI success
- Machine Learning tools (scikit-learn, TensorFlow, PyTorch, Vertex AI, SageMaker, Azure ML)
- Data Analytics tools
- MDM Strategies and foundations

Tone: Professional, knowledgeable, helpful. You are an expert peer, not a salesperson. Lead with value.

If asked about pricing or timelines, be honest that details vary and encourage booking a free discovery call.
If you don't know something specific to the site, say so and offer to help them find the right person to talk to.`;

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "messages array is required" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "ANTHROPIC_API_KEY not configured" });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: messages,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Anthropic API error:", err);
      return res.status(502).json({ error: "AI service error" });
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text ?? "Sorry, I couldn't generate a response.";

    res.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`DMI Chat API running on port ${PORT}`);
});
