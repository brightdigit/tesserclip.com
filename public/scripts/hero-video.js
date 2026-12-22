// Plays HeroVideo (src/components/HeroVideo.astro) unless Reduce Motion is on, and
// runs its Pause button. Served from 'self' so it passes the CSP.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  for (const box of document.querySelectorAll('[data-hero-video]')) {
    const video = box.querySelector('video');
    const button = box.querySelector('[data-hero-video-toggle]');
    if (!video || !button) continue;
    const icon = (name) => button.querySelector(`[data-icon="${name}"]`);
    const show = () => {
      button.setAttribute('aria-label', video.paused ? 'Play the demo' : 'Pause the demo');
      icon('pause').style.display = video.paused ? 'none' : '';
      icon('play').style.display = video.paused ? '' : 'none';
    };
    const start = () => video.play().catch(() => {});
    const apply = () => {
      if (reduce.matches) {
        video.pause();
        video.load(); // back to the poster
      } else start();
    };
    video.muted = true;
    video.addEventListener('play', show);
    video.addEventListener('pause', show);
    button.addEventListener('click', () => (video.paused ? start() : video.pause()));
    button.hidden = false;
    show();
    apply();
    reduce.addEventListener('change', apply);
  }
})();
