import { useEffect, useRef, useState } from "react";

/**
 * Continuous bidirectional scroll-scrub lock hook.
 * Locks the viewport at sectionRef while scrubbing `progress` smoothly in [0, maxProgress].
 * Stopping scroll mid-gesture pauses the animation right at that exact progress.
 */
export function useScrollScrubLock({ sectionRef, maxProgress = 4, sensitivity = 0.0016 }) {
  const [progress, setProgress] = useState(0);

  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const rafRef = useRef(0);

  const isFrozenRef = useRef(false);
  const unlockCooldownRef = useRef(0);
  const touchStartYRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const edgeHoldRef = useRef(0);

  useEffect(() => {
    const startLoop = () => {
      if (rafRef.current) return;
      const tick = () => {
        const diff = targetRef.current - currentRef.current;
        if (Math.abs(diff) < 0.0005) {
          currentRef.current = targetRef.current;
          setProgress(currentRef.current);
          rafRef.current = 0;
          return;
        }
        currentRef.current += diff * 0.14;
        setProgress(currentRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    const unlockScroll = () => {
      isFrozenRef.current = false;
      edgeHoldRef.current = 0;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      unlockCooldownRef.current = Date.now();
    };

    const lockScrollAtSection = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const targetTop = window.scrollY + rect.top;
      window.scrollTo({ top: targetTop, behavior: "auto" });
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      isFrozenRef.current = true;
      edgeHoldRef.current = 0;
    };

    const advanceProgress = (deltaY, unlockDirection) => {
      const next = Math.max(0, Math.min(maxProgress, targetRef.current + deltaY * sensitivity));
      const atEnd = deltaY > 0 && targetRef.current >= maxProgress - 0.001;
      const atStart = deltaY < 0 && targetRef.current <= 0.001;

      if (atEnd || atStart) {
        edgeHoldRef.current += Math.abs(deltaY);
        if (edgeHoldRef.current > 45) {
          unlockScroll();
          window.scrollBy({ top: unlockDirection * 120, behavior: "smooth" });
        }
        return;
      }

      edgeHoldRef.current = 0;
      targetRef.current = next;
      startLoop();
    };

    const handleScroll = () => {
      if (isFrozenRef.current || !sectionRef.current) return;
      if (Date.now() - unlockCooldownRef.current < 450) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const prevScrollY = lastScrollYRef.current;
      lastScrollYRef.current = currentScrollY;

      if (
        prevScrollY <= currentScrollY &&
        rect.top <= 10 &&
        rect.bottom >= window.innerHeight * 0.25 &&
        targetRef.current < maxProgress
      ) {
        lockScrollAtSection();
        return;
      }

      if (
        prevScrollY >= currentScrollY &&
        rect.top <= 10 &&
        rect.bottom >= window.innerHeight * 0.35 &&
        targetRef.current > 0
      ) {
        lockScrollAtSection();
      }
    };

    const handleWheel = (e) => {
      if (!sectionRef.current) return;

      if (!isFrozenRef.current) {
        if (Date.now() - unlockCooldownRef.current < 450) return;
        const rect = sectionRef.current.getBoundingClientRect();

        if (e.deltaY > 0 && rect.top <= 120 && rect.bottom >= window.innerHeight * 0.3 && targetRef.current < maxProgress) {
          e.preventDefault();
          lockScrollAtSection();
          return;
        }

        if (e.deltaY < 0 && rect.bottom >= window.innerHeight * 0.3 && rect.top <= 80 && targetRef.current > 0) {
          e.preventDefault();
          lockScrollAtSection();
          return;
        }
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      if (e.deltaY > 0) {
        advanceProgress(e.deltaY, 1);
      } else if (e.deltaY < 0) {
        advanceProgress(e.deltaY, -1);
      }
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!sectionRef.current) return;

      const touchY = e.touches[0].clientY;
      const diff = touchStartYRef.current - touchY;

      if (!isFrozenRef.current) {
        if (Date.now() - unlockCooldownRef.current < 450) return;
        const rect = sectionRef.current.getBoundingClientRect();

        if (diff > 0 && rect.top <= 100 && rect.bottom >= window.innerHeight * 0.3 && targetRef.current < maxProgress) {
          lockScrollAtSection();
        }
        if (diff < 0 && rect.bottom >= window.innerHeight * 0.3 && rect.top <= 80 && targetRef.current > 0) {
          lockScrollAtSection();
        }
        return;
      }

      e.preventDefault();
      touchStartYRef.current = touchY;
      if (diff > 0) {
        advanceProgress(diff * 1.4, 1);
      } else if (diff < 0) {
        advanceProgress(diff * 1.4, -1);
      }
    };

    const handleKeyDown = (e) => {
      if (!isFrozenRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        advanceProgress(180, 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        advanceProgress(-180, -1);
      } else if (e.key === "Escape") {
        unlockScroll();
      }
    };

    const handleUnlockEvent = () => unlockScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handleUnlockEvent);
    window.addEventListener("adrexks:unlock", handleUnlockEvent);

    return () => {
      unlockScroll();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handleUnlockEvent);
      window.removeEventListener("adrexks:unlock", handleUnlockEvent);
    };
  }, [sectionRef, maxProgress, sensitivity]);

  return { progress };
}
