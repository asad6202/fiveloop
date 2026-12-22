import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Send, Sparkles } from 'lucide-react';
import { answerFromKnowledgeBase } from '../../data/contact';

const SUGGESTIONS = [
  'What AI products can you build?',
  'Do you build RAG systems?',
  'How do you price projects?',
  'What is your tech stack?',
];

/**
 * Ask FiveLoop AI — curated knowledge-base assistant (no fabricated LLM API).
 */
const AskFiveLoopAI = () => {
  const inputId = useId();
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi — I am Ask FiveLoop AI. I answer from FiveLoop’s verified knowledge base about AI services, engineering, process, and pricing. Ask a question to get started.',
    },
  ]);

  const ask = (raw) => {
    const text = (raw ?? query).trim();
    if (!text) return;

    const result = answerFromKnowledgeBase(text);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text },
      {
        role: 'assistant',
        text: result.answer,
        matched: result.matched,
        confident: result.confident,
      },
    ]);
    setQuery('');
  };

  return (
    <section className="rounded-2xl border border-border bg-navy text-white overflow-hidden shadow-lg">
      <div className="border-b border-white/10 px-5 py-4 flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold">
          <Bot size={20} aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold flex items-center gap-2">
            Ask FiveLoop AI
            <Sparkles size={14} className="text-gold" aria-hidden="true" />
          </h2>
          <p className="text-xs text-white/55">
            Answers from our verified knowledge base — not a live model API.
          </p>
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto px-5 py-4 space-y-3" aria-live="polite">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
              message.role === 'user'
                ? 'ml-8 bg-gold text-navy'
                : 'mr-4 bg-white/8 border border-white/10 text-white/90'
            }`}
          >
            {message.text}
            {message.role === 'assistant' && message.matched && (
              <p className="mt-2 text-[11px] text-white/45">Matched: {message.matched}</p>
            )}
            {message.role === 'assistant' && message.confident === false && index > 0 && (
              <p className="mt-2 text-[11px]">
                Prefer a human?{' '}
                <Link to="/contact" className="text-gold underline underline-offset-2">
                  Contact the team
                </Link>
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="px-5 pb-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => ask(suggestion)}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-white/75 hover:border-gold/50 hover:text-white transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form
        className="border-t border-white/10 p-4 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          ask();
        }}
      >
        <label htmlFor={inputId} className="sr-only">
          Ask FiveLoop AI
        </label>
        <input
          id={inputId}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask about AI agents, RAG, pricing…"
          className="flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-gold px-4 text-navy hover:bg-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          aria-label="Send question"
        >
          <Send size={18} />
        </button>
      </form>
    </section>
  );
};

export default AskFiveLoopAI;
