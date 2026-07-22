/**
 * NotificationBell
 * A bell icon with unread badge that opens a dropdown showing site notifications.
 * Reads from localStorage to track which notifications the user has dismissed.
 * Fetches active notifications from the public tRPC endpoint.
 */
import { useState, useEffect, useRef } from 'react';
import { Bell, X, ExternalLink, Info, Tag, AlertTriangle, RefreshCw } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Link } from 'wouter';

const STORAGE_KEY = 'bbp_dismissed_notifications';

function getDismissed(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as number[]);
  } catch {
    return new Set();
  }
}

function saveDismissed(ids: Set<number>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
}

const TYPE_STYLES: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  info:   { bg: '#1e3a5f', text: '#60a5fa', icon: <Info size={13} /> },
  promo:  { bg: '#3b1f00', text: '#f97316', icon: <Tag size={13} /> },
  alert:  { bg: '#3b0a0a', text: '#f87171', icon: <AlertTriangle size={13} /> },
  update: { bg: '#0f2e1a', text: '#4ade80', icon: <RefreshCw size={13} /> },
};

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState<Set<number>>(new Set());
  const panelRef = useRef<HTMLDivElement>(null);

  const { data: notifications = [] } = trpc.notifications.list.useQuery(undefined, {
    refetchInterval: 60_000, // refresh every minute
    staleTime: 30_000,
  });

  useEffect(() => {
    setDismissed(getDismissed());
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const unread = notifications.filter(n => !dismissed.has(n.id));
  const unreadCount = unread.length;

  const dismiss = (id: number) => {
    const next = new Set(dismissed);
    next.add(id);
    setDismissed(next);
    saveDismissed(next);
  };

  const dismissAll = () => {
    const next = new Set(dismissed);
    notifications.forEach(n => next.add(n.id));
    setDismissed(next);
    saveDismissed(next);
  };

  if (notifications.length === 0) return null;

  return (
    <div ref={panelRef} style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      {/* Bell button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Notifications"
        style={{
          position: 'relative',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '6px',
          borderRadius: '8px',
          color: open ? '#f97316' : 'rgba(255,255,255,0.8)',
          transition: 'color 0.2s',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute',
            top: '2px',
            right: '2px',
            minWidth: '16px',
            height: '16px',
            background: '#f97316',
            borderRadius: '8px',
            fontSize: '10px',
            fontWeight: 800,
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 3px',
            lineHeight: 1,
            border: '1.5px solid #080810',
          }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          right: 0,
          width: '340px',
          maxHeight: '420px',
          background: '#0d0d1f',
          border: '1px solid rgba(249,115,22,0.25)',
          borderRadius: '14px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
          zIndex: 9999,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px 10px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: 'white' }}>
              Notifications {unreadCount > 0 && <span style={{ color: '#f97316' }}>({unreadCount} new)</span>}
            </span>
            {unreadCount > 0 && (
              <button
                onClick={dismissAll}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {notifications.length === 0 ? (
              <div style={{ padding: '24px', textAlign: 'center', color: 'rgba(255,255,255,0.35)', fontSize: '13px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                No notifications
              </div>
            ) : (
              notifications.map(n => {
                const isRead = dismissed.has(n.id);
                const style = TYPE_STYLES[n.type] ?? TYPE_STYLES.info;
                return (
                  <div
                    key={n.id}
                    style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                      background: isRead ? 'transparent' : 'rgba(249,115,22,0.04)',
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'flex-start',
                      transition: 'background 0.2s',
                    }}
                  >
                    {/* Type badge */}
                    <div style={{
                      flexShrink: 0,
                      width: '26px',
                      height: '26px',
                      borderRadius: '8px',
                      background: style.bg,
                      color: style.text,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '1px',
                    }}>
                      {style.icon}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: isRead ? 500 : 700,
                        fontSize: '13px',
                        color: isRead ? 'rgba(255,255,255,0.55)' : 'white',
                        marginBottom: '3px',
                        lineHeight: 1.3,
                      }}>
                        {n.title}
                      </div>
                      <div style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '12px',
                        color: 'rgba(255,255,255,0.45)',
                        lineHeight: 1.5,
                        marginBottom: n.link ? '6px' : 0,
                      }}>
                        {n.message}
                      </div>
                      {n.link && (
                        <a
                          href={n.link}
                          target={n.link.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '11px',
                            fontWeight: 700,
                            color: '#f97316',
                            textDecoration: 'none',
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                          }}
                        >
                          {n.linkLabel ?? 'Learn more'} <ExternalLink size={10} />
                        </a>
                      )}
                    </div>

                    {/* Dismiss */}
                    {!isRead && (
                      <button
                        onClick={() => dismiss(n.id)}
                        style={{ flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.25)', padding: '2px', borderRadius: '4px' }}
                        aria-label="Dismiss"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
