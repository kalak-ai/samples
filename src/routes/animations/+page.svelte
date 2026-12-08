<script>
  import { onMount } from 'svelte';

  let messageShown = $state(true);
  let moved = $state(false);
  let workerTicks = $state(0);
  let ago = $state('');
  let frames;

  const postedAt = Date.now() - 5 * 60 * 1000;

  onMount(() => {
    const relabel = () => {
      ago = `${Math.round((Date.now() - postedAt) / 60000)} minutes ago`;
    };
    relabel();
    const relabelTimer = setInterval(relabel, 30000);

    const hideTimer = setTimeout(() => {
      messageShown = false;
    }, 3000);

    const worker = new Worker(new URL('../../lib/clock-worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = (event) => {
      workerTicks = event.data;
    };

    const context = frames.getContext('2d');
    let count = 0;
    let frame;
    const draw = (time) => {
      count += 1;
      frames.dataset.frames = String(count);
      context.clearRect(0, 0, frames.width, frames.height);
      context.fillStyle = '#c47f3d';
      const x = (Math.sin(time / 500) + 1) * ((frames.width - 20) / 2);
      context.fillRect(x, 20, 20, 20);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      clearTimeout(hideTimer);
      clearInterval(relabelTimer);
      cancelAnimationFrame(frame);
      worker.terminate();
    };
  });
</script>

<div class="animations">
  <h1>Animations</h1>
  <section>
    <h2>A keyframe animation</h2>
    <div class="spinner" aria-label="Loading"></div>
  </section>
  <section>
    <h2>A transition</h2>
    <button class="button" type="button" onclick={() => (moved = !moved)}>Move the box</button>
    <div class="slide-box" class:slide-box--moved={moved}></div>
  </section>
  <section>
    <h2>A timer</h2>
    {#if messageShown}
      <p class="timed-message">This message hides after 3 seconds</p>
    {/if}
    <p>Updated <span class="ago">{ago}</span></p>
    <p>Worker ticks: <span class="worker-ticks">{workerTicks}</span></p>
  </section>
  <section>
    <h2>A canvas drawn on every frame</h2>
    <canvas bind:this={frames} class="frames" width="240" height="60" data-frames="0"></canvas>
  </section>
  <section>
    <h2>A video</h2>
    <video src="/media/sample.webm" autoplay muted loop playsinline width="320" height="180"></video>
  </section>
</div>

<style lang="scss">
  @use '../../lib/styles/variables' as *;

  section {
    margin-block-end: $space-6;
  }

  .spinner {
    width: 32px;
    height: 32px;
    border: 4px solid $color-border;
    border-top-color: $color-text;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  .slide-box {
    width: 48px;
    height: 48px;
    margin-block-start: $space-3;
    background: $color-muted;
    transition: transform 300ms ease-in-out;
  }

  .slide-box--moved {
    transform: translateX(120px);
  }
</style>
