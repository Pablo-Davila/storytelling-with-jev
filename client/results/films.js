// The main features' demos play, muted, while they are on screen, and pause when scrolled away (not for readers who ask for
// less motion). Their controls stay, to replay or go full screen.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(
    entries => {
      for (const { target: video, isIntersecting } of entries) {
        if (isIntersecting && !video.ended) video.play().catch(() => {});
        else if (!isIntersecting) video.pause();
      }
    },
    { threshold: 0.6 },
  );
  for (const video of document.querySelectorAll('.features video')) seen.observe(video);
}
