import { Badge } from "../components/Badge";
import { Icon } from "../components/Icon";

export function About() {
  return (
    <section className="max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">About</h1>
      <p>Sample Shop sells kitchen goods made in small batches.</p>
      <p className="flex items-center gap-2">
        <Icon name="star-filled" /> Rated by our customers <Badge>Since 2020</Badge>
      </p>
    </section>
  );
}
