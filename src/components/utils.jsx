import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export function useInView(threshold = 0.12) {
  const [visible, setVisible] = useState({});
  const refs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((p) => ({ ...p, [entry.target.dataset.section]: true }));
          }
        });
      },
      { threshold }
    );
    const currentRefs = Object.values(refs.current);
    currentRefs.forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, [threshold]);

  const registerRef = (name) => (el) => {
    if (el) {
      el.dataset.section = name;
      refs.current[name] = el;
    }
  };

  return { visible, registerRef, isVisible: (name) => visible[name] };
}
