function createCountdown(seconds, onTick, onComplete) {
  let remaining = seconds;
  let startTime = Date.now();
  let timerId = null;
  let paused = false;
  let pauseTime = null;

  function tick() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    remaining = seconds - elapsed;

    if (remaining <= 0) {
      clearInterval(timerId);
      onTick(0);
      onComplete();
      return;
    }

    onTick(remaining);
  }

  timerId = setInterval(tick, 1000);

  return {
    pause() {
      if (!paused) {
        paused = true;
        pauseTime = Date.now();
        clearInterval(timerId);
      }
    },
    resume() {
      if (paused) {
        paused = false;
        startTime += Date.now() - pauseTime;
        timerId = setInterval(tick, 1000);
      }
    }
  };
}