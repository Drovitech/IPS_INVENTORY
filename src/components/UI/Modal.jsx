export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl p-4 shadow-lg z-10">
        <div className="max-h-[80vh] overflow-auto">{children}</div>
      </div>
    </div>
  );
}
