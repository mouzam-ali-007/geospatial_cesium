/** Floating side panel that holds all the controls. */
export function ControlPanel({ title, subtitle, children }) {
  return (
    <aside className="panel">
      <header className="panel__header">
        <h1 className="panel__title">{title}</h1>
        <p className="panel__subtitle">{subtitle}</p>
      </header>

      {children}
    </aside>
  );
}
