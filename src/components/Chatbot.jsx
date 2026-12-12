import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react';
import { CHAT_POST } from '../api/api.routes';
import { API_BASE_URL } from '../api/api.config';
import '../styles/chatbot.css';

const suggestions = [
  'Tell me about Jaya',
  'What AI projects has she built?',
  'What are her technical skills?',
  'Tell me about her internship'
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const sendMessage = async (text = message) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage || isLoading) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: trimmedMessage,
        sender: 'user'
      }
    ]);

    setMessage('');
    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL.replace(/\/+$/, '')}/api/v1/chat`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: trimmedMessage,
            ...(sessionId ? { session_id: sessionId } : {})
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errorDetail = Array.isArray(data.detail)
          ? data.detail.map((item) => item.msg).join(', ')
          : data.detail;

        throw new Error(
          errorDetail || 'Unable to get a response from the server.'
        );
      }

      if (data.session_id) {
        setSessionId(data.session_id);
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          text: data.answer || 'Sorry, I could not generate an answer.',
          sender: 'assistant'
        }
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          text: error.message || 'Something went wrong. Please try again.',
          sender: 'assistant'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div className="chatbot-container">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            role="dialog"
            aria-label="Portfolio AI Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chatbot-header">
              <div className="chatbot-avatar">AI</div>

              <div className="chatbot-header-info">
                <h3>Portfolio AI Assistant</h3>
                <span>
                  <i aria-hidden="true" /> Online
                </span>
              </div>

              <button
                type="button"
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
              >
                <X size={17} />
              </button>
            </div>

            <div className="chatbot-messages">
              {messages.length === 0 && (
                <div className="chatbot-welcome">
                  <div className="welcome-icon" aria-hidden="true">
                    <Sparkles size={22} />
                  </div>

                  <h3>Hello! Welcome 👋</h3>

                  <p>
                    I&apos;m Jaya&apos;s AI portfolio assistant. Ask me about
                    her projects, skills, experience and technical background.
                  </p>

                  <span className="suggestion-label">
                    SUGGESTED QUESTIONS
                  </span>

                  <div className="chatbot-suggestions">
                    {suggestions.map((suggestion) => (
                      <button
                        type="button"
                        key={suggestion}
                        onClick={() => sendMessage(suggestion)}
                        disabled={isLoading}
                      >
                        {suggestion}
                        <span aria-hidden="true">
                          <ArrowUpRight size={15} />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.length > 0 && (
                <div className="chatbot-thread">
                  {messages.map((item) => (
                    <div
                      key={item.id}
                      className={`chat-message ${item.sender}`}
                    >
                      {item.text}
                    </div>
                  ))}

                  {isLoading && (
                    <div className="chat-message assistant">
                      Thinking...
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            <div className="chatbot-composer">
              <form
                className="chatbot-input-area"
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage();
                }}
              >
                <input
                  type="text"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Ask me anything..."
                  aria-label="Message Portfolio AI Assistant"
                  disabled={isLoading}
                />

                <button
                  type="submit"
                  disabled={!message.trim() || isLoading}
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>

            <div className="chatbot-footer">AI Portfolio Assistant</div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`chatbot-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
      </button>
    </div>
  );
}