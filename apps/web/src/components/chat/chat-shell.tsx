import { InputComposer } from "../shared/input-composer";

export function ChatShell() {
  return (
    <main className="page-shell page-shell--chat">
      <section className="hero-card">
        <p className="eyebrow">24/7 player help</p>
        <h1>Customer Service Assistant</h1>
        <p className="hero-copy">
          Ask about rentals, upload screenshots, or send a voice note for
          after-sales help.
        </p>
      </section>

      <section className="conversation-grid">
        <article className="panel-card transcript-card">
          <div className="panel-header">
            <h2>Recent guidance</h2>
            <span className="status-chip">Knowledge-first</span>
          </div>
          <div className="message-stack">
            <div className="message-bubble message-bubble--agent">
              I can help with presale questions, login issues, or dispute
              collection before a human handoff.
            </div>
            <div className="message-bubble message-bubble--user">
              The rental account was squeezed offline. What evidence should I
              prepare?
            </div>
            <div className="message-bubble message-bubble--agent">
              Share the order details, the exact timestamp, and any ban or
              login screenshot so the support team can triage it quickly.
            </div>
          </div>
        </article>

        <aside className="panel-card">
          <div className="panel-header">
            <h2>Start a case</h2>
            <span className="status-chip status-chip--warm">Multi-modal</span>
          </div>
          <InputComposer submitLabel="Send request" />
        </aside>
      </section>
    </main>
  );
}
