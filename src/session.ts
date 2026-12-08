// The sign-in token and name are kept in page storage.
export function readSignedIn(): string {
  return localStorage.getItem("authToken") ? (localStorage.getItem("userName") ?? "") : "";
}

export function signIn(name: string) {
  localStorage.setItem("authToken", `token-${Date.now()}`);
  localStorage.setItem("userName", name);
  window.dispatchEvent(new Event("signed-in"));
}
