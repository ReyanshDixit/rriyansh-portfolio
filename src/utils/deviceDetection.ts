export function detectDeviceType(): "desktop" | "tablet" | "mobile" {
  if (typeof window === "undefined") return "desktop";

  const userAgent = navigator.userAgent;
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
  const isTablet = /iPad|tablet|(Android(?!.*Mobile))/i.test(userAgent);
  const width = window.innerWidth;

  if (isTablet || (width < 1024 && width >= 768)) {
    return "tablet";
  }
  if (isMobile || width < 768) {
    return "mobile";
  }
  return "desktop";
}

export function isDesktop(): boolean {
  return detectDeviceType() === "desktop";
}
