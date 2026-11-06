import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  RotateCcw, 
  Sparkles, 
  Zap, 
  Code2, 
  GraduationCap, 
  Copy, 
  Check, 
  AlertCircle,
  HelpCircle,
  Loader2,
  ChevronDown
} from 'lucide-react';
import { ChatMessage, ChatRole, ChatTaskType } from '../types';

interface GeminiChatbotProps {
  initialContext?: string; // Optional lesson or course title context
  isFloating?: boolean;
  onClose?: () => void;
}

export const GeminiChatbot: React.FC<GeminiChatbotProps> = ({
  initialContext,
  isFloating = false,
  onClose,
}) => {
  const [role, setRole] = useState<ChatRole>('tutor');
  const [taskType, setTaskType] = useState<ChatTaskType>('general');
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Initial welcome message
  const getInitialGreeting = (selectedRole: ChatRole) => {
    if (selectedRole === 'code_expert') {
      return "Hello! I am your Code & Algorithm Specialist. Ask me for in-depth code reviews, time/space complexity Big-O derivations, pointer tracing, or debugging in Java, Python, C++, and SQL.";
    }
    if (selectedRole === 'quiz_master') {
      return "Ready for a rapid knowledge check? I am your Fast Quiz Master. Ask me to drill you on any CS topic with quick multiple-choice questions or flashcard drills!";
    }
    return `Welcome to CS Made Simple! I am your AI Computer Science Tutor, created by educator Obel William Dak. ${
      initialContext ? `I see you are studying "${initialContext}". ` : ''
    }How can I help you master computing concepts today?`;
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: getInitialGreeting('tutor'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelUsed: 'gemini-3.8-flash',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // When role changes, adjust taskType appropriately according to model guidelines
  const handleRoleChange = (newRole: ChatRole) => {
    setRole(newRole);
    if (newRole === 'tutor') {
      setTaskType('general'); // gemini-3.8-flash
    } else if (newRole === 'quiz_master') {
      setTaskType('fast'); // gemini-3.1-flash-lite
    } else if (newRole === 'code_expert') {
      setTaskType('complex'); // gemini-4-argon
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Build conversation history payload (excluding initial greeting if needed, or sending full turns)
      const payloadMessages = newHistory
        .filter((m) => m.id !== 'welcome-msg')
        .map((m) => ({
          role: m.role,
          text: m.text,
        }));

      // If payload is empty, ensure at least the user message is sent
      if (payloadMessages.length === 0) {
        payloadMessages.push({ role: 'user', text });
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          role,
          taskType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server returned an error generating response.');
      }

      const botReply: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: data.modelUsed,
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setErrorMessage(
        err.message || 'Could not connect to Gemini AI. Please check server logs and API key.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'model',
        text: getInitialGreeting(role),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: taskType === 'complex' ? 'gemini-4-argon' : taskType === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-3.8-flash',
      },
    ]);
    setErrorMessage(null);
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Quick suggestion prompts
  const suggestions = [
    'Explain the OSI 7-layer model using the postal mail analogy.',
    'How does Java JVM bytecode achieve cross-platform portability?',
    'What is the difference between TCP and UDP?',
    'Explain 1NF, 2NF, and 3NF database normalization simply.',
    'How does the CPU Fetch-Decode-Execute cycle work?',
    'Derive the time complexity of Binary Search.',
  ];

  return (
    <div
      className={`flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${
        isFloating
          ? 'w-full h-full max-w-lg rounded-2xl shadow-2xl'
          : 'max-w-5xl mx-auto rounded-3xl shadow-sm my-4 sm:my-8 min-h-[680px]'
      }`}
    >
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                CS Made Simple AI Tutor
              </h2>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-900/60">
                Gemini
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Interactive multi-turn Computer Science mentor · Curated by Obel William Dak
            </p>
          </div>
        </div>

        {/* Controls: Reset & Close */}
        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={handleResetChat}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Reset conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
          {isFloating && onClose && (
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
              aria-label="Close chatbot"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Role & Model Selector Deck */}
      <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        {/* Role switcher */}
        <div className="flex items-center gap-1 p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => handleRoleChange('tutor')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              role === 'tutor'
                ? 'bg-blue-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Concept Tutor</span>
          </button>

          <button
            onClick={() => handleRoleChange('code_expert')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              role === 'code_expert'
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code Expert</span>
          </button>

          <button
            onClick={() => handleRoleChange('quiz_master')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              role === 'quiz_master'
                ? 'bg-amber-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Fast Quiz Drill</span>
          </button>
        </div>

        {/* Task Type / Model indicator */}
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <span>Active Model:</span>
          <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
            {taskType === 'complex'
              ? 'gemini-4-argon (Complex)'
              : taskType === 'fast'
              ? 'gemini-3.1-flash-lite (Fast)'
              : 'gemini-3.8-flash (General)'}
          </span>
        </div>
      </div>

      {/* Scrollable Message Thread */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 max-h-[550px]">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  isUser
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className={`space-y-1.5 max-w-[85%] sm:max-w-[75%]`}>
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-slate-50 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {msg.text}
                </div>

                <div
                  className={`flex items-center gap-2 text-[10px] text-slate-400 px-1 ${
                    isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {!isUser && msg.modelUsed && (
                    <>
                      <span>·</span>
                      <span className="font-mono">{msg.modelUsed}</span>
                    </>
                  )}
                  {!isUser && (
                    <button
                      onClick={() => copyText(msg.text, msg.id)}
                      className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors ml-1"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3 h-3 text-emerald-500 inline" />
                      ) : (
                        <Copy className="w-3 h-3 inline" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl rounded-tl-none bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              <span>Thinking with {taskType === 'complex' ? 'gemini-4-argon' : taskType === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-3.8-flash'}...</span>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">Unable to process request</p>
              <p className="opacity-90">{errorMessage}</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts (shown when conversation is young) */}
      {messages.length <= 2 && (
        <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <span className="text-[11px] text-slate-400 font-medium block mb-1.5">
            Suggested questions to get started:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {suggestions.slice(0, 4).map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug)}
                className="px-2.5 py-1 text-[11px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <div className="p-3 sm:p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-b-3xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={isLoading}
            placeholder={`Ask your ${
              role === 'code_expert' ? 'Code & Algorithm Expert' : role === 'quiz_master' ? 'Quiz Master' : 'CS Tutor'
            } anything...`}
            className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={isLoading || !inputMessage.trim()}
            className="p-2.5 sm:px-4 sm:py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-semibold rounded-xl transition-colors shadow-xs flex items-center gap-1.5 shrink-0"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
        <p className="text-[10px] text-slate-400 text-center mt-2">
          Powered by Google Gemini Models · Always verify code logic before production deployment
        </p>
      </div>
    </div>
  );
};
