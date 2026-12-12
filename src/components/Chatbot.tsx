import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const QwaltLogoMark: React.FC<{ size?: number }> = ({ size = 28 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="qwalt-ai-svg"
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="qwalt-spark-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e9d5ff" />
                <stop offset="50%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="qwalt-ring-grad" x1="3" y1="29" x2="29" y2="3" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.9" />
            </linearGradient>
        </defs>
        {/* Subtle orbital halo */}
        <circle
            cx="16"
            cy="16"
            r="12.5"
            stroke="url(#qwalt-ring-grad)"
            strokeWidth="1.25"
            strokeDasharray="46 10"
            strokeLinecap="round"
            opacity="0.7"
        />
        {/* Primary 4-point AI star */}
        <path
            d="M16 6.2C16.55 11.45 18.55 13.45 23.8 14C18.55 14.55 16.55 16.55 16 21.8C15.45 16.55 13.45 14.55 8.2 14C13.45 13.45 15.45 11.45 16 6.2Z"
            fill="url(#qwalt-spark-grad)"
        />
        {/* Secondary AI accent spark */}
        <path
            d="M23.5 19.2C23.75 21.2 24.5 21.95 26.5 22.2C24.5 22.45 23.75 23.2 23.5 25.2C23.25 23.2 22.5 22.45 20.5 22.2C22.5 21.95 23.25 21.2 23.5 19.2Z"
            fill="#67e8f9"
        />
        {/* Accent node */}
        <circle cx="9.2" cy="21.5" r="1.4" fill="#c084fc" />
    </svg>
);

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    time: string;
}

const QUICK_QUESTIONS = [
    "What is DAC?",
    "Upcoming events?",
    "How to join?",
    "Who leads the club?",
];

const WELCOME_MSG: Message = {
    id: 'welcome',
    text: "Hey there! I'm Qwalt, the Data Analytics Club's AI assistant. Ask me anything about our club, events, team, or how to get involved!",
    sender: 'bot',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [messages, setMessages] = useState<Message[]>([WELCOME_MSG]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showBadge, setShowBadge] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    // Focus input when opened
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 350);
        }
    }, [isOpen]);

    const handleOpen = () => {
        setIsOpen(true);
        setShowBadge(false);
        setIsClosing(false);
    };

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsOpen(false);
            setIsClosing(false);
        }, 250);
    };

    const sendMessage = async (text: string) => {
        if (!text.trim() || isTyping) return;

        const userMsg: Message = {
            id: `user-${Date.now()}`,
            text: text.trim(),
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            // Build conversation history for context
            const history = messages
                .filter(m => m.id !== 'welcome')
                .map(m => `${m.sender === 'user' ? 'User' : 'Qwalt'}: ${m.text}`)
                .join('\n');

            const { chatWithQwalt } = await import('../services/geminiService');
            const response = await chatWithQwalt(text.trim(), history);

            const botMsg: Message = {
                id: `bot-${Date.now()}`,
                text: response,
                sender: 'bot',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };

            setMessages(prev => [...prev, botMsg]);
        } catch {
            const errorMsg: Message = {
                id: `err-${Date.now()}`,
                text: "Oops! I couldn't process that. Please try again.",
                sender: 'bot',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(input);
    };

    const handleQuickAction = (question: string) => {
        sendMessage(question);
    };

    return (
        <>
            {/* Floating Launcher Button */}
            <button
                type="button"
                className={`qwalt-bubble ${isOpen ? 'open' : ''}`}
                onClick={handleOpen}
                title="Chat with Qwalt AI"
                aria-label="Open Qwalt AI assistant"
            >
                <span className="qwalt-bubble-inner">
                    <QwaltLogoMark size={30} />
                </span>
                {showBadge && <span className="qwalt-badge" aria-label="1 unread message">1</span>}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className={`qwalt-window ${isClosing ? 'closing' : ''}`}>
                    {/* Header */}
                    <div className="qwalt-header">
                        <div className="qwalt-header-avatar">
                            <QwaltLogoMark size={24} />
                        </div>
                        <div className="qwalt-header-info">
                            <div className="qwalt-header-name">Qwalt</div>
                            <div className="qwalt-header-status">DAC AI Assistant</div>
                        </div>
                        <button aria-label="Close Qwalt chat" className="qwalt-close-btn" onClick={handleClose}>
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="qwalt-messages">
                        {messages.map(msg => (
                            <div key={msg.id} className={`qwalt-msg ${msg.sender}`}>
                                {msg.text}
                                <div className="qwalt-msg-time">{msg.time}</div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="qwalt-typing">
                                <div className="qwalt-typing-dot" />
                                <div className="qwalt-typing-dot" />
                                <div className="qwalt-typing-dot" />
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Actions (only show if few messages) */}
                    {messages.length <= 2 && !isTyping && (
                        <div className="qwalt-quick-actions">
                            {QUICK_QUESTIONS.map(q => (
                                <button
                                    key={q}
                                    className="qwalt-quick-btn"
                                    onClick={() => handleQuickAction(q)}
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input */}
                    <form className="qwalt-input-area" onSubmit={handleSubmit}>
                        <input
                            ref={inputRef}
                            aria-label="Message to Qwalt" className="qwalt-input"
                            type="text"
                            placeholder="Ask Qwalt anything..."
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            disabled={isTyping}
                        />
                        <button
                            aria-label="Send message" className="qwalt-send-btn"
                            type="submit"
                            disabled={!input.trim() || isTyping}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};

export default Chatbot;
