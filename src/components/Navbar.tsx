import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readSignedIn } from "../session";
import { Button } from "./Button";
import { Icon } from "./Icon";

export function Navbar() {
  const [name, setName] = useState(readSignedIn);

  useEffect(() => {
    const update = () => setName(readSignedIn());
    window.addEventListener("storage", update);
    window.addEventListener("signed-in", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("signed-in", update);
    };
  }, []);

  return (
    <header className="border-b border-line">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-4">
        <img src="/images/logo.svg" alt="" width="32" height="32" className="-mr-4" />
        <Link to="/" className="text-lg font-bold">Sample Shop</Link>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/animations">Animations</Link>
        <a href="/careers" className="hidden md:inline">Careers</a>
        <span className="ml-auto flex items-center gap-4">
          {name && <span className="text-sm">Signed in as {name}</span>}
          <button type="button" className="p-2">
            <Icon name="share" />
          </button>
          <Icon name="cart" label="Cart" />
          <span className="hidden lg:inline-flex">
            <Button>Contact sales</Button>
          </span>
        </span>
      </nav>
    </header>
  );
}
