/**
 * AgentPage — Free Hosted AI Agent
 * Public page at /agent/:agentSlug
 * Shows a live working chatbot for the generated agent.
 * Includes: transfer CTA, embed code, "Powered by Better Business Partners" footer.
 */
import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Bot, Send, Copy, Check, ExternalLink, ArrowRight, Zap, Globe, Phone } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AgentPage() {
  const params = useParams<{ agentSlug: string }>();
  const agentSlug = params.agentSlug;

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "embed">("chat");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: agent, isLoading, error } = trpc.agentBuilder.getAgent.useQuery(
    { agentSlug: agentSlug || "" },
    { enabled: !!agentSlug }
  );

  const chatMutation = trpc.agentBuilder.chat.useMutation();

  // Set greeting as first message when agent loads
  useEffect(() => {
    if (agent && messages.length === 0) {
      setMessages([{ role: "assistant", content: agent.greeting }]);
    }
  }, [agent]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping || !agentSlug) return;
    const userMsg = input.trim();
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setIsTyping(true);
    try {
      const result = await chatMutation.mutateAsync({
        agentSlug,
        messages: newMessages,
      });
      setMessages([...newMessages, { role: "assistant", content: result.reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "I'm sorry, I had trouble responding. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const hostedUrl = typeof window !== "undefined"
    ? `${window.location.origin}/agent/${agentSlug}`
    : `/agent/${agentSlug}`;

  const embedCode = `<!-- ${agent?.agentName || "AI Agent"} by Better Business Partners -->
<script>
  (function() {
    var s = document.createElement('script');
    s.src = '${typeof window !== "undefined" ? window.location.origin : ""}/embed.js';
    s.setAttribute('data-agent', '${agentSlug}');
    s.setAttribute('data-color', '${agent?.primaryColor || "#F97316"}');
    document.head.appendChild(s);
  })();
</script>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopiedEmbed(true);
    setTimeout(() => setCopiedEmbed(false), 2000);
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(hostedUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const primaryColor = agent?.primaryColor || "#F97316";

  if (isLoading) {
    return (
      <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", border: `3px solid ${primaryColor}`, borderTopColor: "transparent", animation: "spin 0.8s linear infinite", margin: "0 auto 20px" }} />
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", color: "rgba(255,255,255,0.5)", fontSize: 15 }}>Loading your AI agent...</p>
        </div>
      </div>
    );
  }

  if (error || !agent) {
    return (
      <div style={{ background: "#080810", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", maxWidth: 400 }}>
          <Bot size={48} color="rgba(255,255,255,0.2)" style={{ margin: "0 auto 20px" }} />
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 24, color: "white", margin: "0 0 12px" }}>Agent Not Found</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.5)", margin: "0 0 24px" }}>This agent may have expired or the link is incorrect.</p>
          <Link href="/tools/icp-scanner" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#F97316", borderRadius: 10, padding: "12px 24px", color: "white", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            Create Your Own Agent <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#080810", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        .msg-bubble { animation: fadeIn 0.25s ease; }
        .send-btn:hover { opacity: 0.85; }
        .tab-btn { transition: all 0.2s; }
        .suggested-q:hover { background: rgba(255,255,255,0.08) !important; }
      `}</style>

      {/* ── Header ── */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "rgba(8,8,16,0.95)", backdropFilter: "blur(12px)", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}99)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 20px ${primaryColor}40` }}>
            <Bot size={20} color="white" />
          </div>
          <div>
            <p style={{ fontWeight: 800, fontSize: 16, color: "white", margin: 0 }}>{agent.agentName}</p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", margin: 0 }}>
              <span style={{ width: 7, height: 7, background: "#22C55E", borderRadius: "50%", display: "inline-block", marginRight: 5, animation: "pulse 2s infinite" }} />
              AI Agent for {agent.businessName}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={copyUrl}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "8px 14px", color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            {copiedUrl ? <Check size={14} color="#22C55E" /> : <Copy size={14} />}
            {copiedUrl ? "Copied!" : "Copy Link"}
          </button>
          <a
            href="/request?service=ai-agent&source=hosted-agent"
            style={{ display: "flex", alignItems: "center", gap: 6, background: primaryColor, border: "none", borderRadius: 8, padding: "8px 16px", color: "white", fontSize: 13, fontWeight: 700, cursor: "pointer", textDecoration: "none" }}
          >
            <Zap size={14} />
            Get This on My Site
          </a>
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: "1fr 380px", gap: 28 }} className="agent-layout">
        <style>{`
          @media (max-width: 768px) {
            .agent-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>

        {/* ── Chat Panel ── */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, overflow: "hidden", display: "flex", flexDirection: "column", height: 600 }}>
          {/* Chat header */}
          <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 8, height: 8, background: "#22C55E", borderRadius: "50%", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>Live Chat — {agent.agentName}</span>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: 14 }}>
            {messages.map((msg, i) => (
              <div key={i} className="msg-bubble" style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", gap: 10 }}>
                {msg.role === "assistant" && (
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}99)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    <Bot size={16} color="white" />
                  </div>
                )}
                <div style={{
                  maxWidth: "75%",
                  background: msg.role === "user" ? primaryColor : "rgba(255,255,255,0.06)",
                  border: msg.role === "user" ? "none" : "1px solid rgba(255,255,255,0.08)",
                  borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  padding: "12px 16px",
                  fontSize: 14,
                  lineHeight: 1.55,
                  color: "white",
                  fontWeight: 400,
                }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="msg-bubble" style={{ display: "flex", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}99)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Bot size={16} color="white" />
                </div>
                <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "18px 18px 18px 4px", padding: "14px 18px", display: "flex", gap: 5, alignItems: "center" }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: 7, height: 7, background: "rgba(255,255,255,0.4)", borderRadius: "50%", animation: `pulse 1.2s ease ${i * 0.2}s infinite` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested questions */}
          {messages.length === 1 && agent.suggestedQuestions.length > 0 && (
            <div style={{ padding: "0 20px 12px", display: "flex", flexWrap: "wrap", gap: 8 }}>
              {agent.suggestedQuestions.slice(0, 3).map((q: string, i: number) => (
                <button
                  key={i}
                  className="suggested-q"
                  onClick={() => { setInput(q); inputRef.current?.focus(); }}
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "6px 14px", color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: 10 }}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
              style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 16px", color: "white", fontSize: 14, outline: "none", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
            />
            <button
              className="send-btn"
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              style={{ width: 46, height: 46, borderRadius: 12, background: input.trim() ? primaryColor : "rgba(255,255,255,0.06)", border: "none", cursor: input.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}
            >
              <Send size={18} color="white" />
            </button>
          </div>
        </div>

        {/* ── Right Panel ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* About this agent */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px" }}>
            <h3 style={{ fontWeight: 800, fontSize: 15, color: "white", margin: "0 0 6px" }}>About This Agent</h3>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", margin: "0 0 14px", lineHeight: 1.5 }}>
              This AI agent was built specifically for <strong style={{ color: "rgba(255,255,255,0.8)" }}>{agent.businessName}</strong>. It's trained to answer questions, qualify leads, and guide visitors toward taking action.
            </p>
            {agent.businessUrl && (
              <a href={agent.businessUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: primaryColor, textDecoration: "none", fontWeight: 600 }}>
                <Globe size={13} /> Visit {agent.businessName}
              </a>
            )}
          </div>

          {/* Tabs: Embed Code */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              {[
                { id: "chat", label: "Share Link" },
                { id: "embed", label: "Embed Code" },
              ].map(tab => (
                <button
                  key={tab.id}
                  className="tab-btn"
                  onClick={() => setActiveTab(tab.id as "chat" | "embed")}
                  style={{ flex: 1, padding: "12px", background: activeTab === tab.id ? "rgba(255,255,255,0.05)" : "none", border: "none", borderBottom: activeTab === tab.id ? `2px solid ${primaryColor}` : "2px solid transparent", color: activeTab === tab.id ? "white" : "rgba(255,255,255,0.4)", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer" }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div style={{ padding: "16px" }}>
              {activeTab === "chat" ? (
                <div>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", margin: "0 0 10px" }}>Share this agent with anyone — it works on any device.</p>
                  <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", wordBreak: "break-all" }}>{hostedUrl}</span>
                    <button onClick={copyUrl} style={{ background: "none", border: "none", cursor: "pointer", color: copiedUrl ? "#22C55E" : "rgba(255,255,255,0.4)", flexShrink: 0 }}>
                      {copiedUrl ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>
                  <a href={hostedUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, fontSize: 12, color: primaryColor, textDecoration: "none", fontWeight: 600 }}>
                    <ExternalLink size={12} /> Open in new tab
                  </a>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", margin: "0 0 10px" }}>Paste this code into your website to add the agent as a floating chat widget.</p>
                  <div style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "12px", position: "relative" }}>
                    <pre style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-all", lineHeight: 1.6 }}>{embedCode}</pre>
                    <button
                      onClick={copyEmbed}
                      style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 6, padding: "4px 8px", color: copiedEmbed ? "#22C55E" : "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: 11, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}
                    >
                      {copiedEmbed ? <Check size={11} /> : <Copy size={11} />}
                      {copiedEmbed ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Transfer CTA */}
          <div style={{ background: `linear-gradient(135deg, ${primaryColor}18, rgba(139,92,246,0.1))`, border: `1px solid ${primaryColor}30`, borderRadius: 16, padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Zap size={16} color={primaryColor} />
              <h3 style={{ fontWeight: 800, fontSize: 15, color: "white", margin: 0 }}>Want This on Your Site?</h3>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", margin: "0 0 14px", lineHeight: 1.5 }}>
              This agent is hosted free by Better Business Partners. When you're ready, we'll transfer it to your own domain — fully branded, no code needed.
            </p>
            <a
              href={`/request?service=ai-agent&source=hosted-agent&business=${encodeURIComponent(agent.businessName)}`}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: primaryColor, borderRadius: 10, padding: "12px", color: "white", fontWeight: 700, fontSize: 14, textDecoration: "none" }}
            >
              Transfer to My Site — Free Consultation <ArrowRight size={15} />
            </a>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, justifyContent: "center" }}>
              <Phone size={12} color="rgba(255,255,255,0.3)" />
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>Or text us: 801-624-8688</span>
            </div>
          </div>

          {/* Powered by */}
          <div style={{ textAlign: "center", padding: "8px 0" }}>
            <Link href="/" style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", textDecoration: "none", fontWeight: 600 }}>
              Powered by Better Business Partners LLC
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
