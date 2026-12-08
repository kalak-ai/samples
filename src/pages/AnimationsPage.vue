<script setup>
import GUI from 'lil-gui';
import { onBeforeUnmount, onMounted, ref } from 'vue';

const messageShown = ref(true);
const slid = ref(false);
const workerTicks = ref(0);
const frames = ref(null);
const overlay = ref(null);
const panelPlace = ref(null);
const postedAt = Date.now() - 5 * 60 * 1000;
const ago = ref('');

let worker;
let frame;
let hideTimer;
let relabelTimer;
let panel;

function minutesAgo() {
  const minutes = Math.round((Date.now() - postedAt) / 60000);
  return `${minutes} minutes ago`;
}

onMounted(() => {
  ago.value = minutesAgo();
  relabelTimer = setInterval(() => {
    ago.value = minutesAgo();
  }, 30000);
  hideTimer = setTimeout(() => {
    messageShown.value = false;
  }, 3000);

  worker = new Worker(new URL('../clock-worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = (event) => {
    workerTicks.value = event.data;
  };

  // The overlay's own control panel, made with lil-gui. Its handlers set the overlay's custom properties.
  const settings = { speed: 2, color: '#7c3aed' };
  panel = new GUI({ container: panelPlace.value, title: 'Overlay' });
  panel.add(settings, 'speed', 0.5, 10, 0.5).onChange((value) => {
    overlay.value.style.setProperty('--overlay-speed', `${value}s`);
  });
  panel.addColor(settings, 'color').onChange((value) => {
    overlay.value.style.setProperty('--overlay-color', value);
  });

  const canvas = frames.value;
  const context = canvas.getContext('2d');
  let count = 0;
  const draw = (time) => {
    count += 1;
    canvas.dataset.frames = String(count);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#c47f3d';
    const x = (Math.sin(time / 500) + 1) * ((canvas.width - 20) / 2);
    context.fillRect(x, 20, 20, 20);
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
});

onBeforeUnmount(() => {
  clearTimeout(hideTimer);
  clearInterval(relabelTimer);
  cancelAnimationFrame(frame);
  worker?.terminate();
  panel?.destroy();
});
</script>

<template>
  <div class="page animations">
    <h1>Animations</h1>
    <section>
      <h2>A keyframe animation</h2>
      <div class="spinner" aria-label="Loading"></div>
    </section>
    <section>
      <h2>A transition</h2>
      <button class="button" type="button" @click="slid = !slid">Move the box</button>
      <div class="slide-box" :class="{ 'slide-box--moved': slid }"></div>
    </section>
    <section>
      <h2>A timer</h2>
      <p v-if="messageShown" class="timed-message">This message hides after 3 seconds</p>
      <p>Updated <span class="ago">{{ ago }}</span></p>
      <p>Worker ticks: <span class="worker-ticks">{{ workerTicks }}</span></p>
    </section>
    <section>
      <h2>A canvas drawn on every frame</h2>
      <canvas ref="frames" class="frames" width="240" height="60" data-frames="0"></canvas>
    </section>
    <section>
      <h2>An overlay with its own controls</h2>
      <div class="overlay-stage">
        <div ref="overlay" class="overlay"></div>
      </div>
      <div ref="panelPlace" class="overlay-panel"></div>
    </section>
    <section>
      <h2>A video</h2>
      <video src="/media/sample.webm" autoplay muted loop playsinline width="320" height="180"></video>
    </section>
  </div>
</template>

<style scoped>
.animations section {
  margin-block-end: var(--space-6);
}

.spinner {
  width: 32px;
  height: 32px;
  border: 4px solid var(--color-border);
  border-top-color: var(--color-text);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.slide-box {
  width: 48px;
  height: 48px;
  margin-block-start: var(--space-3);
  background: var(--color-muted);
  transition: transform 300ms ease-in-out;
}

.overlay-stage {
  position: relative;
  width: 240px;
  height: 120px;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

/* The overlay's speed and colour are custom properties, set live by the panel. */
.overlay {
  --overlay-speed: 2s;
  --overlay-color: #7c3aed;
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--overlay-color), transparent);
  opacity: 0.6;
  animation: overlay-sweep var(--overlay-speed) linear infinite;
}

.overlay-panel {
  margin-block-start: var(--space-3);
  max-width: 280px;
}

.slide-box--moved {
  transform: translateX(120px);
}
</style>

<!-- Not scoped, so the animation keeps its own name in the page. -->
<style>
@keyframes overlay-sweep {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
