export function MhdModulePlaceholderPage({ label }: { label: string }) {
  return (
    <div className="home">
      <div className="th">
        <h1>{label}</h1>
      </div>
      <p className="sub">This module is being rebuilt in the new design.</p>
    </div>
  );
}
