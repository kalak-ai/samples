// A timer that runs in a worker: it posts a tick every second.
let ticks = 0;
setInterval(() => {
  ticks += 1;
  postMessage(ticks);
}, 1000);
