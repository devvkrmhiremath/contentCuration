import React, { useState, useCallback, useEffect } from 'react';
import { Sidebar, ChatArea, PdfPreview, SelectedItemsPanel, useToast } from './components';
import { ChatSession, ChatMessage, TrainingItem } from './types';

const STORAGE_KEY = 'content-curation-sessions';

const createNewSession = (): ChatSession => ({
  id: `session-${Date.now()}`,
  title: 'New Chat',
  messages: [],
  createdAt: new Date(),
  selectedItems: [],
});

const loadSessions = (): ChatSession[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [createNewSession()];
    const parsed = JSON.parse(data);
    return parsed.map((session: any) => ({
      ...session,
      createdAt: new Date(session.createdAt),
      messages: session.messages.map((m: any) => ({
        ...m,
        timestamp: new Date(m.timestamp),
      })),
    }));
  } catch (e) {
    console.error('Failed to load sessions', e);
    return [createNewSession()];
  }
};

const App: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>(() => loadSessions());
  const [activeSessionId, setActiveSessionId] = useState(sessions[0]?.id || createNewSession().id);
  const [showPreview, setShowPreview] = useState(false);
  const [showSelectedPanel, setShowSelectedPanel] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];
  const canCreateNewChat = activeSession.messages.length > 0;

  const updateActiveSession = useCallback(
    (updater: (session: ChatSession) => ChatSession) => {
      setSessions((prev) =>
        prev.map((s) => (s.id === activeSessionId ? updater(s) : s))
      );
    },
    [activeSessionId]
  );

  // ---- Keyboard shortcuts ----
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl+K → focus search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('chat-input')?.focus();
      }
      // Escape → close preview or selected panel
      if (e.key === 'Escape') {
        if (showPreview) setShowPreview(false);
        if (showSelectedPanel) setShowSelectedPanel(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showPreview, showSelectedPanel]);

  const handleNewChat = () => {
    if (!canCreateNewChat) return;
    const newSession = createNewSession();
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setShowPreview(false);
    setShowSelectedPanel(false);
  };

  const handleSelectSession = (id: string) => {
    setActiveSessionId(id);
    setShowPreview(false);
    setShowSelectedPanel(false);
  };

  const handleSendMessage = (msg: ChatMessage) => {
    updateActiveSession((session) => {
      const updatedMessages = [...session.messages, msg];
      const newTitle =
        session.title === 'New Chat' && msg.role === 'user'
          ? msg.content.slice(0, 40) + (msg.content.length > 40 ? '…' : '')
          : session.title;
      return { ...session, messages: updatedMessages, title: newTitle };
    });
  };

  const handleToggleItem = (item: TrainingItem) => {
    updateActiveSession((session) => {
      const exists = session.selectedItems.some((s) => s.id === item.id);
      const selectedItems = exists
        ? session.selectedItems.filter((s) => s.id !== item.id)
        : [...session.selectedItems, item];
      if (!exists) {
        showToast(`Added "${item.title}" to selection`, 'success');
      }
      return { ...session, selectedItems };
    });
  };

  const handleRemoveItem = (item: TrainingItem) => {
    updateActiveSession((session) => ({
      ...session,
      selectedItems: session.selectedItems.filter((s) => s.id !== item.id),
    }));
    showToast(`Removed "${item.title}"`, 'info');
  };

  const handleClearAll = () => {
    const count = activeSession.selectedItems.length;
    updateActiveSession((session) => ({ ...session, selectedItems: [] }));
    showToast(`Cleared ${count} item(s)`, 'info');
    setShowSelectedPanel(false);
  };

  const handleRenameSession = (id: string, newTitle: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, title: newTitle } : s))
    );
    showToast('Session renamed', 'success');
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      if (id === activeSessionId) {
        if (remaining.length > 0) {
          setActiveSessionId(remaining[0].id);
        } else {
          const newSession = createNewSession();
          remaining.push(newSession);
          setActiveSessionId(newSession.id);
        }
      }
      setShowPreview(false);
      setShowSelectedPanel(false);
      return remaining;
    });
    showToast('Session deleted', 'info');
  };

  const handlePreview = () => {
    setShowPreview(true);
    setShowSelectedPanel(false);
  };

  return (
    <div className="app-container">
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        canCreateNewChat={canCreateNewChat}
        onNewChat={handleNewChat}
        onSelectSession={handleSelectSession}
        onRenameSession={handleRenameSession}
        onDeleteSession={handleDeleteSession}
      />

      <div className="main-area">
        <div className="main-content">
          {/* Top bar */}
          <div className="top-bar">
            <div className="top-bar-title">{activeSession.title}</div>
            <div className="top-bar-actions">
              {activeSession.selectedItems.length > 0 && (
                <>
                  <button
                    className="selected-badge"
                    onClick={() => setShowSelectedPanel((v) => !v)}
                    title="View selected items"
                  >
                    <span className="count">{activeSession.selectedItems.length}</span>
                    Training(s) Selected
                  </button>
                  <button
                    className="preview-btn"
                    onClick={handlePreview}
                    id="preview-pdf-button"
                  >
                    📄 Preview PDF
                  </button>
                </>
              )}
              <div className="kbd-hint">
                <kbd>⌘K</kbd> Search
              </div>
            </div>
          </div>

          <ChatArea
            messages={activeSession.messages}
            selectedItems={activeSession.selectedItems}
            onSendMessage={handleSendMessage}
            onToggleItem={handleToggleItem}
          />

          {showPreview && activeSession.selectedItems.length > 0 && (
            <PdfPreview
              items={activeSession.selectedItems}
              onClose={() => setShowPreview(false)}
            />
          )}
        </div>

        <SelectedItemsPanel
          items={activeSession.selectedItems}
          visible={showSelectedPanel}
          onRemoveItem={handleRemoveItem}
          onClearAll={handleClearAll}
          onClose={() => setShowSelectedPanel(false)}
          onPreview={handlePreview}
        />
      </div>
    </div>
  );
};

export default App;
