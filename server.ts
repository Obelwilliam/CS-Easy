import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);

app.use(express.json());

// API health endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// Gemini Chatbot Endpoint
app.post('/api/chat', async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages, role = 'tutor', taskType = 'general' } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured on the server. Please set your Gemini API key in the Settings > Secrets panel.',
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    // Model selection based on instruction requirements:
    // - gemini-4-argon for particularly complex tasks
    // - gemini-3.8-flash for general tasks
    // - gemini-3.1-flash-lite for tasks that should happen fast
    let selectedModel = 'gemini-3.8-flash';
    if (taskType === 'complex') {
      selectedModel = 'gemini-4-argon';
    } else if (taskType === 'fast') {
      selectedModel = 'gemini-3.1-flash-lite';
    }

    // Role-specific system instructions
    let systemInstruction = `You are the friendly, expert AI Computer Science Tutor on "CS Made Simple", founded by Computer Science educator Obel William Dak. 
Your goal is to make computer science concepts (Programming, Data Structures, Algorithms, Computer Networking, Operating Systems, Computer Fundamentals, Web Development, Databases/SQL, and Cybersecurity) intuitive, engaging, and clear.
Follow these guidelines:
1. Provide accurate, beginner-friendly explanations with intuitive real-world analogies.
2. When code is requested, provide clean, idiomatic code examples (Java, Python, C++, SQL, JavaScript, etc.) with brief output explanations.
3. Be supportive, concise, and structured (use formatting, bullet points, and code blocks).
4. If a student is preparing for an exam or quiz, highlight key principles, time complexities (Big-O), and common exam traps.`;

    if (role === 'code_expert') {
      systemInstruction = `You are the Lead Code & Algorithm Architect on "CS Made Simple", founded by Obel William Dak.
Your role is to assist students with rigorous code analysis, algorithmic design, pointer manipulation, time/space complexity Big-O derivations, and debugging.
Always provide idiomatic, performant code with comments explaining edge cases, invariants, and memory layout.`;
    } else if (role === 'quiz_master') {
      systemInstruction = `You are the Fast Quiz Master & Revision Coach on "CS Made Simple", founded by Obel William Dak.
Your role is to quiz students rapidly, provide flashcard-style concept checks, test multiple-choice questions, and immediately diagnose misunderstandings with crisp, high-yield takeaways.`;
    }

    // Prepare multi-turn contents
    const contents = messages.map((m: { role: string; text: string }) => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents,
      config: {
        systemInstruction,
      },
    });

    const replyText = response.text || 'I apologize, but I could not formulate a response. Please try rephrasing your question.';

    res.json({
      reply: replyText,
      modelUsed: selectedModel,
    });
  } catch (error: any) {
    console.error('Gemini API Error in /api/chat:', error);
    const errorMessage = error?.message || 'Failed to generate response from Gemini AI.';
    res.status(500).json({ error: errorMessage });
  }
});

// Vite Middleware for Dev / Static serving for Prod
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`CS Made Simple server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Error starting server:', err);
  process.exit(1);
});
