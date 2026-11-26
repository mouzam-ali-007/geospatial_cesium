/** A titled group of controls inside the panel. */
export function PanelSection({ title, children }) {
  return (
    <section className="panel-section">
      {title && <h2 className="panel-section__title">{title}</h2>}
      {children}
    </section>
  );
}
