/** Checkbox that switches to Google Photorealistic 3D Tiles. */
export function PhotorealToggle({ checked, loading, onChange }) {
  return (
    <label className="toggle">
      <input
        type="checkbox"
        checked={checked}
        disabled={loading}
        onChange={(event) => onChange(event.target.checked)}
      />
      Photorealistic 3D (Google tiles)
      {loading && <span className="toggle__hint">loading…</span>}
    </label>
  );
}
