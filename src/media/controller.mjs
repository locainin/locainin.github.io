export function initMedia(document, browser, playSheet) {
  const preference = browser.matchMedia('(prefers-reduced-motion: reduce)');
  const players = new Map();
  // One observer handles every player and does no work between viewport changes
  const observer = typeof browser.IntersectionObserver === 'function'
    ? new browser.IntersectionObserver((entries) => {
      for (const entry of entries) players.get(entry.target)?.visibility(entry.isIntersecting);
    }) : null;

  // Measure every stage before changing controls or media sources
  const stages = Array.from(document.querySelectorAll('[data-media-loop]'), figure => {
    const stage = figure.querySelector('.project-media-stage, video:not([data-project-video]), svg') ?? figure;
    return { figure, stage, rect: observer && stage.getBoundingClientRect() };
  });
  for (const { figure, stage, rect } of stages) {
    const video = figure.querySelector('video');
    const picture = figure.querySelector('picture');
    const image = figure.querySelector('img');
    const button = figure.querySelector('[data-loop-toggle]');
    const sources = picture ? picture.querySelectorAll('source') : [];
    // The GIF stays available as the fallback when a browser cannot play VP9
    const gif = image ? { animation: image.getAttribute('src'), poster: sources[0]?.getAttribute('srcset') } : null;
    const projectVideo = Boolean(video?.hasAttribute('data-project-video') && image);
    const videoSource = video?.getAttribute('src');
    let useSheet = projectVideo && Boolean(playSheet);
    let stopSheet;
    let resumeTime = 0;
    let optimized = Boolean(projectVideo && videoSource && typeof video.canPlayType === 'function'
      && video.canPlayType(video.getAttribute('data-video-type') ?? ''));
    let inView = !rect || (rect.bottom > 0 && rect.top < browser.innerHeight && rect.right > 0 && rect.left < browser.innerWidth);
    let requested = !preference.matches;
    let active = true;
    // A pending play request can be stopped just like a playing video
    let running = false;
    let firstFrameCallback = null;
    let playbackGeneration = 0;

    // Plain videos keep the loop control and pause at their current frame
    const plainVideo = Boolean(video && !projectVideo);
    const render = () => {
      // The visual entrance follows the observer that also pauses and releases media
      if (projectVideo) figure.toggleAttribute('data-media-outside', !inView || document.hidden);
      // Inline diagrams use CSS and have no video or image source to swap
      if (!video && !image) figure.toggleAttribute('data-playing', running);
      const label = plainVideo
        ? (running ? 'Pause loop' : 'Play loop')
        : (running ? 'Stop animation' : 'Play animation');
      if (button.textContent !== label) button.textContent = label;
    };
    const showPoster = () => {
      if (picture) picture.hidden = false;
      if (image && gif.poster && image.getAttribute('src') !== gif.poster) image.setAttribute('src', gif.poster);
    };
    const invalidatePlayback = () => {
      // A stopped or replaced startup must never reveal a late decoded frame
      playbackGeneration++;
      if (firstFrameCallback !== null) {
        video.cancelVideoFrameCallback(firstFrameCallback);
        firstFrameCallback = null;
      }
    };
    const releaseVideo = () => {
      if (projectVideo) video.hidden = true;
      video.pause();
      if (video.hasAttribute('src')) {
        if (plainVideo) resumeTime = video.currentTime;
        video.removeAttribute('src');
        video.load();
      }
    };
    const pause = () => {
      stopSheet?.();
      stopSheet = undefined;
      invalidatePlayback();
      running = false;
      if (plainVideo) {
        // A manual pause holds the frame. Out of sight, keep only the timestamp
        if (!inView || document.hidden) releaseVideo();
        else video.pause();
      } else {
        // Removing the source releases the preview while its still poster is visible
        if (projectVideo) releaseVideo();
        showPoster();
      }
      render();
    };
    const sync = async () => {
      if (!active || !requested || !inView || document.hidden) {
        pause();
        return;
      }
      // Repeated observer notifications share the current startup or playback
      if (running) return;
      running = true;
      render();
      // Decode only a single sheet. Keep the video and GIF as independent fallbacks
      if (useSheet) {
        stopSheet = playSheet(picture, () => {
          useSheet = false;
          pause();
          void sync();
        });
        if (stopSheet) return;
        useSheet = false;
      }
      if (!plainVideo && !optimized) {
        if (image) image.setAttribute('src', gif.animation);
        return;
      }

      const generation = ++playbackGeneration;
      if (videoSource && !video.hasAttribute('src')) {
        video.setAttribute('src', videoSource);
        video.load();
        if (resumeTime) video.currentTime = resumeTime;
      }
      if (optimized) {
        // The grid keeps the poster above a renderable video during startup
        showPoster();
        video.hidden = false;
        if (typeof video.requestVideoFrameCallback === 'function'
            && typeof video.cancelVideoFrameCallback === 'function') {
          firstFrameCallback = video.requestVideoFrameCallback(() => {
            if (generation !== playbackGeneration) return;
            firstFrameCallback = null;
            picture.hidden = true;
          });
        }
      }
      video.muted = true;
      try {
        await video.play();
        if (generation !== playbackGeneration) return;
        // Older browsers hand off after playback starts instead of a frame callback
        if (optimized && firstFrameCallback === null) picture.hidden = true;
      } catch {
        if (generation !== playbackGeneration) return;
        pause();
      }
    };
    const toggle = () => {
      requested = !running;
      void sync();
    };
    const failedImage = () => {
      // A broken poster must not stop a video that can still play
      if (image.getAttribute('src') === gif.animation) { requested = false; pause(); }
    };
    const failedProjectVideo = () => {
      // Decode failures fall back to the original GIF with its normal controls
      if (!optimized || !video.hasAttribute('src')) return;
      optimized = false;
      pause();
      void sync();
    };
    const interrupted = () => {
      // Native playback can pause independently when the browser interrupts media
      // Ignore queued pause events from a source that has already been restarted
      if (!video.paused || !running) return;
      pause();
    };

    if (video) {
      video.addEventListener('pause', interrupted);
      if (projectVideo) {
        video.hidden = true;
        if (useSheet || !optimized) releaseVideo();
        video.addEventListener('error', failedProjectVideo);
      }
    }
    if (image) {
      image.addEventListener('error', failedImage);
      // Select the poster before releasing sources so the GIF does not start by accident
      showPoster();
      for (const source of sources) source.media = 'not all';
    }
    button.addEventListener('click', toggle);
    button.hidden = false;
    // Keep native playback available until the custom control has been installed
    if (plainVideo) video.controls = false;
    void sync();

    players.set(stage, {
      sync,
      visibility(visible) {
        if (visible === inView) return;
        inView = visible;
        void sync();
      },
      preferenceChanged() {
        if (preference.matches) { requested = false; void sync(); }
      },
      dispose() {
        active = false;
        pause();
        figure.removeAttribute('data-media-outside');
        if (video) {
          video.removeEventListener('pause', interrupted);
          if (projectVideo) video.removeEventListener('error', failedProjectVideo);
        }
        if (image) image.removeEventListener('error', failedImage);
        button.removeEventListener('click', toggle);
        // Native controls remain usable if the custom player is removed
        if (plainVideo) {
          if (videoSource && !video.hasAttribute('src')) video.setAttribute('src', videoSource);
          video.controls = true;
        }
        if (!image) button.hidden = true;
      },
    });
    observer?.observe(stage);
  }

  // Shared page listeners preserve each player's independent manual pause state
  const visibility = () => { for (const player of players.values()) void player.sync(); };
  const changed = () => { for (const player of players.values()) player.preferenceChanged(); };
  document.addEventListener('visibilitychange', visibility);
  preference.addEventListener('change', changed);
  return () => {
    observer?.disconnect();
    document.removeEventListener('visibilitychange', visibility);
    preference.removeEventListener('change', changed);
    for (const player of players.values()) player.dispose();
    players.clear();
  };
}
