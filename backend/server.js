const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Home route
app.get("/", (req, res) => {
  res.send("InterviewX Backend is Running Successfully!");
});

// Connection test
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Frontend connected to InterviewX Backend successfully!"
  });
});

// AI Interview Evaluation
app.post("/api/evaluate", async (req, res) => {
  try {
    const { role, difficulty, answers } = req.body;

    if (
      !role ||
      !difficulty ||
      !Array.isArray(answers) ||
      answers.length === 0 ||
      answers.length > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a role, difficulty and 1 to 5 answers."
      });
    }

    const prompt = `
You are an expert technical interviewer and career coach.

Evaluate this student's interview performance.

Career Role: ${role}
Difficulty Level: ${difficulty}

Student's Questions and Answers:
${JSON.stringify(answers)}

Evaluate according to the selected career role and difficulty.

Return JSON with these fields:

{
  "overallScore": 0,
  "summary": "Overall performance summary",
  "strengths": ["strength 1", "strength 2"],
  "areasToImprove": ["weakness 1", "weakness 2"],
  "communicationFeedback": "Feedback on written answer clarity",
  "technicalFeedback": "Role-specific technical feedback",
  "questionFeedback": [
    {
      "question": "Interview question",
      "score": 0,
      "whatWentWell": "What was good",
      "whatWasMissing": "What was missing",
      "improvedAnswer": "Example of a better answer",
      "improvementTips": ["tip 1", "tip 2"]
    }
  ],
  "practicePlan": ["practice task 1", "practice task 2"]
}

Rules:
- Give an honest score between 0 and 100.
- Evaluate technical correctness and relevance.
- Consider the selected role and difficulty.
- Do not reward irrelevant or incorrect answers.
- Give constructive feedback in simple English.
- Do not invent skills or experience.
- Evaluate communication only from written answers.
- Return valid JSON only.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const feedback = JSON.parse(response.text);

    res.json({
      success: true,
      feedback
    });

  } catch (error) {
    console.error("Gemini Evaluation Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to evaluate the interview. Please try again."
    });
  }
});

// Start server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`InterviewX Backend running on port ${PORT}`);
});