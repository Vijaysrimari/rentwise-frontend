import { useEffect, useRef } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX  = 0;
    let ringY  = 0;
    let dotScale = 1;
    let animId = null;

    const renderDot = () => {
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(${dotScale})`;
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      renderDot();
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      animId = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      dotScale = 2.5;
      renderDot();
      ring.style.width = "56px";
      ring.style.height = "56px";
      ring.style.opacity = "0.25";
      ring.style.marginLeft = "-28px";
      ring.style.marginTop = "-28px";
    };

    const onLeave = () => {
      dotScale = 1;
      renderDot();
      ring.style.width = "36px";
      ring.style.height = "36px";
      ring.style.opacity = "1";
      ring.style.marginLeft = "-18px";
      ring.style.marginTop = "-18px";
    };

    const hoverSelector =
      "a, button, [role='button'], input, select, textarea, label, span[onclick], div[onclick]";

    const attachHover = () => {
      document.querySelectorAll(hoverSelector).forEach((el) => {
        if (el.dataset.cursorBound === "1") return;
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
        el.dataset.cursorBound = "1";
      });
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    animId = requestAnimationFrame(animate);
    attachHover();

    const observer = new MutationObserver(attachHover);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animId);
      observer.disconnect();

      document.querySelectorAll(`${hoverSelector}[data-cursor-bound='1']`).forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        delete el.dataset.cursorBound;
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="rw-cursor" />
      <div ref={ringRef} className="rw-cursor-ring" />
    </>
  );
}
