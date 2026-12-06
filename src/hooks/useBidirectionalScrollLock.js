import { useEffect, useRef, useState } from "react";

/**
 * Bidirectional scroll-lock hook for step-driven showcase sections.
 * Locks viewport at sectionRef while advancing (0 -> maxStep) on scroll down
 * and reversing (maxStep -> 0) on scroll up.
 */
export function useBidirectionalScrollLock({ sectionRef, maxStep }) {
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  stepRef.current = step;

  const isFrozenRef = useRef(false);
  const unlockCooldownRef = useRef(0);
  const cooldownRef = useRef(0);
  const deltaAccumulatorRef = useRef(0);
  const touchStartYRef = useRef(0);
  const lastScrollYRef = useRef(0);

  const unlockScroll = () => {
    isFrozenRef.current = false;
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    unlockCooldownRef.current = Date.now();
  };

  useEffect(() => {
    const lockScrollAtSection = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const targetTop = window.scrollY + rect.top;
      window.scrollTo({ top: targetTop, behavior: "auto" });
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      isFrozenRef.current = true;
    };

    const handleScroll = () => {
      if (isFrozenRef.current || !sectionRef.current) return;
      if (Date.now() - unlockCooldownRef.current < 450) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const prevScrollY = lastScrollYRef.current;
      lastScrollYRef.current = currentScrollY;

      if (prevScrollY <= currentScrollY && rect.top <= 10 && rect.bottom >= window.innerHeight * 0.25 && stepRef.current < maxStep) {
        lockScrollAtSection();
        return;
      }

      if (prevScrollY >= currentScrollY && rect.top <= 10 && rect.bottom >= window.innerHeight * 0.35 && stepRef.current > 0) {
        lockScrollAtSection();
      }
    };

    const handleWheel = (e) => {
      if (!sectionRef.current) return;

      if (!isFrozenRef.current) {
        if (Date.now() - unlockCooldownRef.current < 450) return;
        const rect = sectionRef.current.getBoundingClientRect();

        if (e.deltaY > 0 && rect.top <= 120 && rect.bottom >= window.innerHeight * 0.3 && stepRef.current < maxStep) {
          e.preventDefault();
          lockScrollAtSection();
          return;
        }

        if (e.deltaY < 0 && rect.bottom >= window.innerHeight * 0.3 && rect.top <= 80 && stepRef.current > 0) {
          e.preventDefault();
          lockScrollAtSection();
          return;
        }
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const currentStep = stepRef.current;
      const delta = e.deltaY;
      const now = Date.now();

      if (delta > 0) {
        if (now - cooldownRef.current < 320) return;
        deltaAccumulatorRef.current += delta;
        if (currentStep < maxStep && deltaAccumulatorRef.current > 25) {
          deltaAccumulatorRef.current = 0;
          cooldownRef.current = now;
          setStep((prev) => Math.min(prev + 1, maxStep));
        } else if (currentStep >= maxStep && deltaAccumulatorRef.current > 35) {
          deltaAccumulatorRef.current = 0;
          cooldownRef.current = now;
          unlockScroll();
          window.scrollBy({ top: 120, behavior: "smooth" });
        }
        return;
      }

      if (delta < 0) {
        if (now - cooldownRef.current < 320) return;
        deltaAccumulatorRef.current += delta;
        if (currentStep > 0 && deltaAccumulatorRef.current < -25) {
          deltaAccumulatorRef.current = 0;
          cooldownRef.current = now;
          setStep((prev) => Math.max(prev - 1, 0));
        } else if (currentStep <= 0 && deltaAccumulatorRef.current < -35) {
          deltaAccumulatorRef.current = 0;
          cooldownRef.current = now;
          unlockScroll();
          window.scrollBy({ top: -120, behavior: "smooth" });
        }
      }
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!sectionRef.current) return;

      if (!isFrozenRef.current) {
        if (Date.now() - unlockCooldownRef.current < 450) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const touchY = e.touches[0].clientY;
        const diff = touchStartYRef.current - touchY;

        if (diff > 0 && rect.top <= 100 && rect.bottom >= window.innerHeight * 0.3 && stepRef.current < maxStep) {
          lockScrollAtSection();
        }
        if (diff < 0 && rect.bottom >= window.innerHeight * 0.3 && rect.top <= 80 && stepRef.current > 0) {
          lockScrollAtSection();
        }
        return;
      }

      e.preventDefault();
      const touchY = e.touches[0].clientY;
      const diff = touchStartYRef.current - touchY;
      const currentStep = stepRef.current;
      const now = Date.now();

      if (diff > 25 && now - cooldownRef.current > 330) {
        cooldownRef.current = now;
        touchStartYRef.current = touchY;
        if (currentStep < maxStep) {
          setStep((prev) => Math.min(prev + 1, maxStep));
        } else {
          unlockScroll();
          window.scrollBy({ top: 100, behavior: "smooth" });
        }
      } else if (diff < -25 && now - cooldownRef.current > 330) {
        cooldownRef.current = now;
        touchStartYRef.current = touchY;
        if (currentStep > 0) {
          setStep((prev) => Math.max(prev - 1, 0));
        } else {
          unlockScroll();
          window.scrollBy({ top: -100, behavior: "smooth" });
        }
      }
    };

    const handleKeyDown = (e) => {
      if (!isFrozenRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        if (stepRef.current < maxStep) {
          setStep((prev) => Math.min(prev + 1, maxStep));
        } else {
          unlockScroll();
          window.scrollBy({ top: 120, behavior: "smooth" });
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        if (stepRef.current > 0) {
          setStep((prev) => Math.max(prev - 1, 0));
        } else {
          unlockScroll();
          window.scrollBy({ top: -120, behavior: "smooth" });
        }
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
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handleUnlockEvent);
      window.removeEventListener("adrexks:unlock", handleUnlockEvent);
    };
  }, [sectionRef, maxStep]);

  return { step, setStep, unlockScroll };
}
