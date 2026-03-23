import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string;
  canCreateNewChat: boolean;
  onNewChat: () => void;
  onSelectSession: (id: string) => void;
  onRenameSession: (id: string, newTitle: string) => void;
  onDeleteSession: (id: string) => void;
}

const formatRelativeDate = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

export const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  activeSessionId,
  canCreateNewChat,
  onNewChat,
  onSelectSession,
  onRenameSession,
  onDeleteSession,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const editInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const filteredSessions = useMemo(() => {
    if (!searchQuery.trim()) return sessions;
    const q = searchQuery.toLowerCase();
    return sessions.filter((s) => s.title.toLowerCase().includes(q));
  }, [sessions, searchQuery]);

  // Focus rename input when editing starts
  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpenId(null);
      }
    };
    if (menuOpenId) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [menuOpenId]);

  const handleToggle = () => setCollapsed((c) => !c);

  const handleStartRename = (session: ChatSession) => {
    setEditingId(session.id);
    setEditValue(session.title);
    setMenuOpenId(null);
  };

  const handleConfirmRename = () => {
    if (editingId && editValue.trim()) {
      onRenameSession(editingId, editValue.trim());
    }
    setEditingId(null);
    setEditValue('');
  };

  const handleRenameKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleConfirmRename();
    if (e.key === 'Escape') {
      setEditingId(null);
      setEditValue('');
    }
  };

  const handleDelete = (id: string) => {
    setMenuOpenId(null);
    onDeleteSession(id);
  };

  const handleMenuToggle = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setMenuOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* ---- Header ---- */}
      <div className="sidebar-header">
        <div className="sidebar-brand" onClick={handleToggle} role="button" tabIndex={0}>
          <div className="sidebar-brand-icon">C</div>
          {!collapsed && (
            <div>
              <div className="sidebar-brand-text">Cornerstone</div>
              <div className="sidebar-brand-sub">Content Curation</div>
            </div>
          )}
        </div>
        <button
          className="new-chat-btn"
          onClick={onNewChat}
          disabled={!canCreateNewChat}
          id="new-chat-button"
          title={canCreateNewChat ? 'Start a new chat' : 'Current chat is empty'}
        >
          <span className="plus-icon">+</span>
          {!collapsed && 'New Chat'}
        </button>
      </div>

      {/* ---- Search (expanded only) ---- */}
      {!collapsed && (
        <div className="sidebar-search">
          <input
            type="text"
            className="sidebar-search-input"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="sidebar-search"
          />
        </div>
      )}

      {/* ---- History ---- */}
      <div className="sidebar-history">
        {!collapsed && filteredSessions.length > 0 && (
          <div className="history-label">
            {searchQuery ? `Results (${filteredSessions.length})` : 'Recent Chats'}
          </div>
        )}

        {filteredSessions.map((session) => (
          <div
            key={session.id}
            className={`history-item ${session.id === activeSessionId ? 'active' : ''}`}
            onClick={() => onSelectSession(session.id)}
            title={session.title}
          >
            <div className="history-item-icon">💬</div>
            {!collapsed && (
              <>
                <div className="history-item-details">
                  {editingId === session.id ? (
                    <input
                      ref={editInputRef}
                      className="history-rename-input"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleRenameKeyDown}
                      onBlur={handleConfirmRename}
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <>
                      <div className="history-item-text">{session.title}</div>
                      <div className="history-item-date">
                        {formatRelativeDate(session.createdAt)}
                      </div>
                    </>
                  )}
                </div>

                {/* Menu trigger */}
                {editingId !== session.id && (
                  <button
                    className="history-item-menu-btn"
                    onClick={(e) => handleMenuToggle(e, session.id)}
                    title="Options"
                  >
                    ⋯
                  </button>
                )}

                {/* Dropdown menu */}
                {menuOpenId === session.id && (
                  <div className="history-item-menu" ref={menuRef}>
                    <button
                      className="menu-option"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartRename(session);
                      }}
                    >
                      ✏️ Rename
                    </button>
                    <button
                      className="menu-option menu-option-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(session.id);
                      }}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}

        {!collapsed && filteredSessions.length === 0 && searchQuery && (
          <div className="empty-state sidebar-empty-state">
            <div className="empty-state-title">No matching chats</div>
          </div>
        )}

        {!collapsed && sessions.length === 0 && (
          <div className="empty-state sidebar-empty-state">
            <div className="empty-state-icon">🔍</div>
            <div className="empty-state-title">No chat history yet</div>
            <div className="empty-state-subtitle">Start a new chat to search training content</div>
          </div>
        )}
      </div>

      {/* ---- Collapse toggle (bottom) ---- */}
      <div className="sidebar-footer">
        <button
          className="collapse-btn"
          onClick={handleToggle}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          id="collapse-sidebar-button"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>
    </aside>
  );
};
