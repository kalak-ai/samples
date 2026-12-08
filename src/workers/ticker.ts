// A timer that runs in a worker and reports each tick to the page.
let ticks = 0;
setInterval(() => {
  ticks += 1;
  postMessage(ticks);
}, 1000);
