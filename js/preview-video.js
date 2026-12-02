/* Play the decorative preview once, for less than five seconds. */
(() => {
    const video = document.querySelector("[data-preview-video]");
    if (!video || !("IntersectionObserver" in window)) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let started = false;
    let stopTimer;

    function stopPlayback() {
        clearTimeout(stopTimer);
        video.pause();
    }

    function syncPlayback() {
        if (motion.matches || !inView || document.hidden) {
            stopPlayback();
        } else if (!started) {
            started = true;
            video.play().catch(stopPlayback);
        }
    }

    video.addEventListener("playing", () => {
        if (motion.matches || !inView || document.hidden) {
            stopPlayback();
            return;
        }
        stopTimer = setTimeout(stopPlayback, 4500);
    }, { once: true });
    document.addEventListener("visibilitychange", syncPlayback);
    motion.addEventListener("change", syncPlayback);

    const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
    }, { threshold: 0.15 });
    observer.observe(video);
})();
