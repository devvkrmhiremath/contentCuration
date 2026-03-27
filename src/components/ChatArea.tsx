import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage, TrainingItem } from '../types';
import { searchTrainings } from '../services/searchService';
import { TrainingResults } from './TrainingResults';

interface ChatAreaProps {
  messages: ChatMessage[];
  selectedItems: TrainingItem[];
  onSendMessage: (msg: ChatMessage) => void;
  onToggleItem: (item: TrainingItem) => void;
}

const SUGGESTIONS = [
  'Leadership training',
  'Technical skills',
  'Compliance courses',
  'Soft skills development',
  'Project management',
];

export const ChatArea: React.FC<ChatAreaProps> = ({
  messages,
  selectedItems,
  onSendMessage,
  onToggleItem,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [currentResults, setCurrentResults] = useState<TrainingItem[]>([]);
  const [lastSearchQuery, setLastSearchQuery] = useState('');
  const [detectedLanguage, setDetectedLanguage] = useState('English');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Reset local state when session changes (messages clear)
  useEffect(() => {
    if (messages.length === 0) {
      setCurrentResults([]);
      setLastSearchQuery('');
      setSearchHistory([]);
    }
  }, [messages]);

  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim() || isSearching) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date(),
    };
    onSendMessage(userMsg);
    setInputValue('');
    setIsSearching(true);
    setLastSearchQuery(query);

    try {
      const { results, detectedLanguage: lang } = await searchTrainings(query);
      setCurrentResults(results);
      setDetectedLanguage(lang);
      setSearchHistory((prev) =>
        prev.includes(query) ? prev : [...prev, query]
      );

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: results.length > 0
          ? `Found **${results.length} training(s)** for "${query}".`
          : `No trainings found for "${query}". Try a different search term.`,
        timestamp: new Date(),
        results: results.length > 0 ? results : undefined,
      };
      onSendMessage(assistantMsg);
    } catch {
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: 'Something went wrong while searching. Please try again.',
        timestamp: new Date(),
      };
      onSendMessage(errorMsg);
    } finally {
      setIsSearching(false);
    }
  }, [isSearching, onSendMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(inputValue);
  };

  useEffect(() => {
    if (currentResults.length > 0) {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentResults]);

  const hasNoContent = messages.length === 0 && currentResults.length === 0;

  // Get the latest assistant message for the status bar
  const lastAssistantMsg = [...messages].reverse().find((m) => m.role === 'assistant');

  return (
    <div className="chat-area">
      {/* ---- SEARCH BAR AT TOP ---- */}
      <div className="search-section">
        <form onSubmit={handleSubmit} className="chat-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="chat-input"
            placeholder="Search trainings... e.g., 'leadership', 'cybersecurity', 'compliance'"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isSearching}
            id="chat-input"
            autoFocus
          />
          <button
            type="submit"
            className="send-btn"
            disabled={!inputValue.trim() || isSearching}
            id="send-button"
          >
            ↑
          </button>
        </form>

        {searchHistory.length > 0 && (
          <div className="search-history-chips">
            <span className="search-history-label">Recent:</span>
            {searchHistory.map((q) => (
              <button
                key={q}
                className={`search-history-chip ${q === lastSearchQuery ? 'active' : ''}`}
                onClick={() => handleSearch(q)}
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ---- MAIN CONTENT AREA ---- */}
      <div className="content-scroll-area">
        {hasNoContent && <WelcomeScreen onSuggestionClick={handleSearch} />}

        {/* Status bar removed as per user request to save space */}

        {/* Loading indicator */}
        {isSearching && <SearchingIndicator query={lastSearchQuery} />}

        {/* Results grid */}
        {currentResults.length > 0 && !isSearching && (
          <div ref={resultsRef} className="results-section">
            <TrainingResults
              items={currentResults}
              selectedItems={selectedItems}
              onToggleItem={onToggleItem}
              queryLanguage={detectedLanguage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

/* ---- Sub-components ---- */

interface WelcomeScreenProps {
  onSuggestionClick: (suggestion: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSuggestionClick }) => (
  <div className="chat-welcome">
    <div className="welcome-icon">🎯</div>
    <div className="welcome-title">Content Curation</div>
    <div className="welcome-subtitle">
      Search for training content across multiple queries. Select trainings from
      different searches to build a combined PDF report.
    </div>
    <div className="welcome-suggestions">
      {SUGGESTIONS.map((s) => (
        <button
          key={s}
          className="suggestion-chip"
          onClick={() => onSuggestionClick(s)}
        >
          {s}
        </button>
      ))}
    </div>
  </div>
);

interface SearchStatusBarProps {
  message: ChatMessage;
}

const SearchStatusBar: React.FC<SearchStatusBarProps> = ({ message }) => {
  const renderContent = (content: string): string =>
    content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  return (
    <div className="search-status-bar">
      <span className="search-status-icon">📋</span>
      <span
        className="search-status-text"
        dangerouslySetInnerHTML={{ __html: renderContent(message.content) }}
      />
    </div>
  );
};

interface SearchingIndicatorProps {
  query: string;
}

const SEARCH_STEPS = [
  'Connecting to AI engine…',
  'Analyzing your query…',
  'Retrieving matching trainings…',
  'Ranking results by relevance…',
];

const SearchingIndicator: React.FC<SearchingIndicatorProps> = ({ query }) => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
    const interval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev < SEARCH_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 400);
    return () => clearInterval(interval);
  }, [query]);

  return (
    <div className="searching-bar">
      <div className="search-progress">
        <div className="search-progress-query">
          <div className="loading-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="loading-text">Searching for &ldquo;{query}&rdquo;</span>
        </div>
        <div className="search-steps">
          {SEARCH_STEPS.map((step, idx) => (
            <div
              key={step}
              className={`search-step ${idx < stepIndex ? 'done' : ''} ${idx === stepIndex ? 'active' : ''} ${idx > stepIndex ? 'pending' : ''}`}
            >
              <span className="search-step-icon">
                {idx < stepIndex ? '✓' : idx === stepIndex ? '⏳' : '○'}
              </span>
              <span className="search-step-label">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
