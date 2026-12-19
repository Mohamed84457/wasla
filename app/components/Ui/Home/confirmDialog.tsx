interface IConfirmDialog {
  open: boolean;
  label: string;
  description?: string;
  onClick: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  label,
  description,
  onClick,
  onCancel,
}: IConfirmDialog) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Dialog */}
      <div
        role="alertdialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl"
      >
        <h2 className="text-lg font-semibold">{label}</h2>

        {description && (
          <p className="mt-2 text-sm text-secondary-text">{description}</p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-border px-5 py-2.5 transition hover:bg-secondary"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onClick}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-white transition hover:bg-red-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
