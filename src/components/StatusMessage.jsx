/** Small notice for loading states and errors. Renders nothing without a message. */
export function StatusMessage({ message }) {
  if (!message) return null;

  return <p className="status">{message}</p>;
}
