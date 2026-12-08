// A short message that fades in and out with a CSS transition.
export function Toast({ shown, children }: { shown: boolean; children: string }) {
  return (
    <div
      role="status"
      className={`fixed bottom-6 right-6 rounded-md bg-ink px-4 py-2 text-surface transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}
    >
      {children}
    </div>
  );
}
