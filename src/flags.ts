// Feature flags, read from environment variables (Q-059, fixture need F-8). A flag is on when its variable is "on".
export const flags = {
  newBadge: import.meta.env.VITE_FLAG_NEW_BADGE === "on",
};
