import { Router } from "express";
import { getAuth } from "@clerk/express";
import { rateLimit } from "express-rate-limit";
import { createGroqReply } from "../services/groq.service.js";

const router = Router();

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 25,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "You've sent several questions in a short time. Please try again in a few minutes.",
  },
});

router.post("/chat", chatLimiter, async (req, res) => {
  try {
    if (!process.env.CLERK_SECRET_KEY || !process.env.CLERK_PUBLISHABLE_KEY) {
      return res.status(503).json({
        error: "Clerk authentication is not configured on the server yet.",
      });
    }

    const { isAuthenticated, userId } = getAuth(req);

    if (!isAuthenticated || !userId) {
      return res.status(401).json({
        error: "Please sign in to use the StudyCircle AI assistant.",
      });
    }

    const incomingMessages = req.body?.messages;

    if (!Array.isArray(incomingMessages) || incomingMessages.length === 0) {
      return res.status(400).json({
        error: "Send a message before asking the AI.",
      });
    }

    // Only accept normal chat messages. The system prompt is controlled by our server.
    const messages = incomingMessages
      .slice(-12)
      .filter(
        (message) =>
          message &&
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string"
      )
      .map((message) => ({
        role: message.role,
        content: message.content.trim().slice(0, 4000),
      }))
      .filter((message) => message.content.length > 0);

    if (
      messages.length === 0 ||
      messages[messages.length - 1].role !== "user"
    ) {
      return res.status(400).json({
        error: "Your latest message could not be read. Please try again.",
      });
    }

    const result = await createGroqReply(messages);

    return res.json({
      success: true,
      reply: result.reply,
      model: result.model,
    });
  } catch (error) {
    console.error("AI chat request failed:", error.message);

    const statusCode = error.statusCode || 500;
    const publicMessage =
      error.publicMessage ||
      (statusCode === 503
        ? error.message
        : "Something went wrong while contacting the AI. Please try again.");

    return res.status(statusCode).json({
      error: publicMessage,
    });
  }
});

export default router;