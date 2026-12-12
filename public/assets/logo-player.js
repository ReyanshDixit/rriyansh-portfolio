const logoVideo = document.querySelector("video");
const reducedLogoMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (logoVideo && !reducedLogoMotion.matches) {
  logoVideo.muted = true;
  logoVideo.play().catch(() => { /* The player controls remain available. */ });
}
reducedLogoMotion.addEventListener("change", () => {
  if (reducedLogoMotion.matches) logoVideo?.pause();
});
