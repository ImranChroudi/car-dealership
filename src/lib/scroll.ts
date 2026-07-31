declare global {
  interface Window {
    __lenis?: {
      scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void;
      raf: (time: number) => void;
      destroy: () => void;
      stop: () => void;
      start: () => void;
    };
  }
}

export function scrollToId(id: string) {
  if (window.__lenis) {
    window.__lenis.scrollTo(id, { offset: -80, duration: 1.4 });
  } else {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (window.__lenis) {
    window.__lenis.scrollTo(0, { duration: 1.2 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
