# The content every sample app shares

So a check can name the same element on each app. Agreed between the threads building the apps on 1 December 2026. Where an app cannot have something (for example a shared layout in `plain-html-css`), `build/test-environment.md` says so.

- **Site name:** Sample Shop.
- **Main navigation:** "Home" (`/`), "About" (`/about`), "Animations" (`/animations`), and "Careers", which is hidden below 768 px.
- **Home page:** the heading "Welcome back", then "Total: <strong>12</strong> items".
- **Product cards:** four, made from one element and a list of data. Each has a title, an image, padding, a "More" button that opens the detail on the same page, and a "View details" link to `/products/<slug>`. In order:

  | Title | Slug | Price |
  |---|---|---|
  | Ceramic Mug | `ceramic-mug` | $18 |
  | Linen Apron | `linen-apron` | $32 |
  | Oak Cutting Board | `oak-cutting-board` | $45 |
  | Copper Kettle | `copper-kettle` | $60 |

  The detail text of each is "Handmade in small batches."
- **Form:** headed "Create an account": Name, Email (required), Password, and the submit button "Create account".
- **Search field:** labelled "Search", placeholder "Search products".
- **Toast:** "Saved", shown with a CSS transition after the form is sent.
- **Keyframe animation:** named `pulse-dot`, on the status dot by "Store open".
- **Errors:** a button "Throw an error" whose handler throws `Error("Boom")`, and a button "Reject a promise" that rejects a promise nobody handles.
- **Sizes:** a button "Contact sales" shown only from 1024 px wide; the "Careers" link is hidden at 375 px.
- **Footer:** "© Sample Shop", locked through a `CODEOWNERS` file at the app's root.
- **Element added by script:** "Added by script after load", added with the DOM about half a second after the page loads.
- **Animation page:** `/animations`, with a 1-second keyframe animation, a transition ("Move the box"), "This message hides after 3 seconds", "Updated 5 minutes ago", a canvas drawn on each frame, a video, and "Worker ticks: n" from a timer in a worker.
