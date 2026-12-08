// The project's icon element. Every icon is an SVG file in src/icons/.
const icons = import.meta.glob<string>("../icons/*.svg", { eager: true, query: "?raw", import: "default" });

export function Icon({ name, label }: { name: string; label?: string }) {
  const svg = icons[`../icons/${name}.svg`];
  return (
    <span
      className="inline-block size-5"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: svg ?? "" }}
    />
  );
}
