/** One button per camera preset. */
export function ViewpointList({ viewpoints, onSelect }) {
  return (
    <div className="viewpoint-list">
      {viewpoints.map((viewpoint) => (
        <button
          key={viewpoint.id}
          type="button"
          className="button"
          onClick={() => onSelect(viewpoint)}
        >
          {viewpoint.label}
        </button>
      ))}
    </div>
  );
}
