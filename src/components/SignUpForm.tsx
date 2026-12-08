import { type FormEvent, useState } from "react";
import { signIn } from "../session";
import { Button } from "./Button";
import { Toast } from "./Toast";

export function SignUpForm() {
  const [saved, setSaved] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    signIn(String(data.get("name") || data.get("email")));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const field = "mt-1 block w-full rounded-md border border-line px-3 py-2 text-ink";
  return (
    <form onSubmit={submit} className="max-w-md space-y-4" aria-labelledby="sign-up-heading">
      <h2 id="sign-up-heading" className="text-2xl font-semibold">Create an account</h2>
      <label className="block">Name<input name="name" className={field} /></label>
      <label className="block">Email<input name="email" type="email" required className={field} /></label>
      <label className="block">Password<input name="password" type="password" className={field} /></label>
      <Button type="submit">Create account</Button>
      <Toast shown={saved}>Saved</Toast>
    </form>
  );
}
