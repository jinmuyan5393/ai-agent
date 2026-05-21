import { InputComposer } from "../shared/input-composer";

export function SupportShell() {
  return (
    <main className="page-shell page-shell--support">
      <section className="hero-card hero-card--support">
        <p className="eyebrow">Internal operator console</p>
        <h1>Support Operator Workspace</h1>
        <p className="hero-copy">
          Review the customer timeline, cite platform rules, and draft the next
          safe response.
        </p>
      </section>

      <section className="conversation-grid">
        <article className="panel-card notes-card">
          <div className="panel-header">
            <h2>Operator notes</h2>
            <span className="status-chip">Dispute ready</span>
          </div>
          <ul className="notes-list">
            <li>Lead with the relevant refund or ban policy before free text.</li>
            <li>Collect screenshots, timestamps, and prior order context.</li>
            <li>Escalate emotional or payment-security cases immediately.</li>
          </ul>
        </article>

        <aside className="panel-card">
          <div className="panel-header">
            <h2>Draft a reply</h2>
            <span className="status-chip status-chip--cool">Operator assist</span>
          </div>
          <InputComposer submitLabel="Create draft" />
        </aside>
      </section>
    </main>
  );
}
