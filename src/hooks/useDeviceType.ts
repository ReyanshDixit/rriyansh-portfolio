import { useState, useEffect } from "react";

export function useDeviceType() {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  useEffect(() => {
    const detect = () => {
      const width = window.innerWidth;
      const userAgent = navigator.userAgent;
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
      const isTablet = /iPad|tablet|(Android(?!.*Mobile))/i.test(userAgent);

      if (isTablet || width < 1024 && width >= 768) {
        setDevice("tablet");
      } else if (isMobile || width < 768) {
        setDevice("mobile");
      } else {
        setDevice("desktop");
      }
    };

    detect();
    window.addEventListener("resize", detect);
    return () => window.removeEventListener("resize", detect);
  }, []);

  return {
    device,
    isDesktop: device === "desktop",
    isTablet: device === "tablet",
    isMobile: device === "mobile",
  };
}
