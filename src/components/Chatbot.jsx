
import { useState } from 'react';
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

  const sendMessage = (text = message) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: trimmedMessage,
        sender: 'user'
      }
    ]);

    setMessage('');
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-avatar">AI</div>

            <div className="chatbot-header-info">
              <h3>Portfolio AI Assistant</h3>
              <span>
                <i /> Online
              </span>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.length === 0 && (
              <div className="chatbot-welcome">
                <div className="welcome-icon">✦</div>

                <h3>Hello! Welcome 👋</h3>

                <p>
                  I'm Jaya's AI portfolio assistant.
                  Ask me about her projects, skills,
                  experience and technical background.
                </p>

                <span className="suggestion-label">
                  SUGGESTED QUESTIONS
                </span>

                <div className="chatbot-suggestions">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => sendMessage(suggestion)}
                    >
                      {suggestion}
                      <span>↗</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((item) => (
              <div
                key={item.id}
                className={`chat-message ${item.sender}`}
              >
                {item.text}
              </div>
            ))}
          </div>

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
            />

            <button
              type="submit"
              disabled={!message.trim()}
              aria-label="Send message"
            >
              ➤
            </button>
          </form>

          <div className="chatbot-footer">
            AI Portfolio Assistant
          </div>
        </div>
      )}

      <button
        className={`chatbot-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
      >
        {isOpen ? '×' : '✦'}
      </button>
    </div>
  );
}
