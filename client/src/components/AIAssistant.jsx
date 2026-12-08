import { useEffect, useRef, useState } from "react";
import { useAuth } from "@clerk/react";
import {
  Bot,
  Check,
  LoaderCircle,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

const welcomeMessage = {
  role: "assistant",
  content:
    "Hey! I'm your StudyCircle AI buddy. Ask me anything you're learning, and we'll work through it together.",
};

const suggestedQuestions = [
  "Explain recursion with a simple example",
  "What is the difference between SQL and NoSQL?",
  "Help me make a 7-day DSA study plan",
];

export default function AIAssistant({ isOpen, onClose }) {
  const { getToken } = useAuth();
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    inputRef.current?.focus();

    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  function resetConversation() {
    setMessages([welcomeMessage]);
    setInput("");
    setError("");
  }

  async function sendMessage(event, suggestedText) {
    event?.preventDefault();

    const question = (suggestedText ?? input).trim();

    if (!question || isSending) return;

    const nextMessages = [
      ...messages,
      { role: "user", content: question },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsSending(true);

    try {
      const sessionToken = await getToken();

      if (!sessionToken) {
        throw new Error("Your session has expired. Please sign in again.");
      }

      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionToken,
        },
        body: JSON.stringify({
          messages: nextMessages
            .filter((message) => message.role !== "error")
            .slice(-12),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The AI could not answer right now.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", content: result.reply },
      ]);
    } catch (requestError) {
      setError(
        requestError.message ||
          "Could not reach the AI service. Check that the backend is running."
      );
    } finally {
      setIsSending(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="ai-overlay" onMouseDown={onClose}>
      <section
        className="ai-chat-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-chat-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="ai-chat-header">
          <div className="ai-chat-brand">
            <span className="ai-chat-avatar">
              <Bot size={21} />
              <span />
            </span>
            <span>
              <strong id="ai-chat-title">StudyCircle AI</strong>
              <small><i /> Ready to help you learn</small>
            </span>
          </div>

          <div className="ai-chat-header-actions">
            <button
              type="button"
              className="ai-utility-button"
              onClick={resetConversation}
              aria-label="Clear conversation"
              title="New conversation"
              disabled={messages.length === 1 && !input}
            >
              <Trash2 size={16} />
            </button>
            <button
              type="button"
              className="ai-utility-button"
              onClick={onClose}
              aria-label="Close AI assistant"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="ai-chat-context">
          <Sparkles size={14} />
          <span>You're signed in · your session is verified by Clerk.</span>
        </div>

        <div className="ai-chat-messages" aria-live="polite">
          {messages.map((message, index) => (
            <article
              className={
                "ai-message " +
                (message.role === "user" ? "ai-message-user" : "ai-message-assistant")
              }
              key={index}
            >
              {message.role === "assistant" && (
                <span className="ai-message-avatar"><Bot size={15} /></span>
              )}
              <div className="ai-message-bubble">
                <span>{message.content}</span>
              </div>
              {message.role === "user" && (
                <span className="ai-message-check"><Check size={12} /></span>
              )}
            </article>
          ))}

          {messages.length === 1 && (
            <div className="ai-suggestions">
              <span className="ai-suggestions-label">TRY ASKING</span>
              {suggestedQuestions.map((question) => (
                <button
                  type="button"
                  key={question}
                  onClick={() => sendMessage(null, question)}
                  disabled={isSending}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          {isSending && (
            <div className="ai-message ai-message-assistant">
              <span className="ai-message-avatar"><Bot size={15} /></span>
              <div className="ai-message-bubble ai-thinking">
                <LoaderCircle size={15} className="ai-spin" />
                <span>Thinking through it...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="ai-error-message" role="alert">
              {error}
              <button type="button" onClick={() => setError("")}>Dismiss</button>
            </div>
          )}

          <div ref={endOfMessagesRef} />
        </div>

        <form className="ai-chat-composer" onSubmit={sendMessage}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendMessage(event);
              }
            }}
            placeholder="Ask anything you're learning..."
            rows={2}
            maxLength={4000}
            aria-label="Your question"
            disabled={isSending}
          />
          <div className="ai-composer-footer">
            <span><MessageCircle size={13} /> Shift + Enter for a new line</span>
            <button
              className="ai-send-button"
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send question"
            >
              {isSending ? <LoaderCircle size={17} className="ai-spin" /> : <Send size={16} />}
            </button>
          </div>
        </form>

        <p className="ai-chat-disclaimer">
          AI can make mistakes. Verify important academic information.
        </p>
      </section>
    </div>
  );
}