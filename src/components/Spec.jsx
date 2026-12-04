export default function Spec({ label, children }) {
  return (
    <div className="row">
      <span className="k">{label}</span>
      <span>{children}</span>
    </div>
  );
}
