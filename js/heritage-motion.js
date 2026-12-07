(function () {
  const entrances = [
    [".hero-media", "image"], [".hero-inner > .kicker", "line"],
    [".hero-inner > h1", "heading"], [".hero-inner > .lead", "lead"],
    [".hero-inner > .actions > :nth-child(1)", "action"],
    [".hero-inner > .actions > :nth-child(2)", "action-next"]
  ];
  const reveals = [
    [".heading > h2", "title"], [".heading > p:not(.kicker)", "up"],
    [".split-copy > h2", "left"], [".sand .heading > h2", "down"],
    [".sample-post", "scale"], [".split.reverse .split-copy > h2", "right"], [".split > .frame", "editorial"],
    [".features > .feature", "stagger"], [".grid > .card", "stagger"],
    [".grid .gallery-button img", "image"]
  ];
  const isStudioOwned = node => node.closest("[data-studio-custom]") ||
    window.StudioDesign?.ownsMotion?.(node);

  const studioControlsParent = node => {
    const parent = node.parentElement;
    return parent?.matches(".heading, .hero-inner, .split-copy") && isStudioOwned(parent);
  };

  function initialize() {
    if (!window.matchMedia || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    for (const [selector, entrance] of entrances) {
      for (const node of document.querySelectorAll(selector)) {
        if (!isStudioOwned(node) && !studioControlsParent(node)) node.dataset.heritageEntrance = entrance;
      }
    }

    if ("IntersectionObserver" in window) {
      const candidates = new Map();
      for (const [selector, variant] of reveals) {
        for (const node of document.querySelectorAll("main " + selector)) {
          if (!isStudioOwned(node) && !studioControlsParent(node)) candidates.set(node, variant);
        }
      }
      // Content stays visible at rest. Entering the observer starts a single, short reveal.
      const observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.classList.add("in");
          observer.unobserve(target);
        }
      }, { rootMargin: "0px 0px 28px", threshold: .06 });
      for (const [node, variant] of candidates) {
        node.dataset.heritageView = variant;
        if (variant === "stagger") {
          const index = Array.prototype.indexOf.call(node.parentNode.children, node);
          node.style.setProperty("--reveal-order", index % 4);
        }
        observer.observe(node);
      }
    }

    for (const node of document.querySelectorAll(".primary-nav, .nav-dropdown > ul, dialog, .accordion > div, #global-status, .btn")) {
      if (!isStudioOwned(node)) node.setAttribute("data-heritage-component", "");
    }

    if ("MutationObserver" in window && "animate" in Element.prototype) {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      const active = new Map();
      const observer = new MutationObserver(records => {
        if (reduced.matches) return;
        for (const record of records) {
          const { target, addedNodes } = record;
          const filtering = record.type === "attributes";
          if (filtering ? target.hidden || !target.classList.contains("in") : !addedNodes.length) continue;
          const surface = target.id === "quiz-root" ? target.querySelector(".quiz-choices") : target;
          if (!surface || isStudioOwned(surface) || surface.contains(document.activeElement)) continue;
          active.get(surface)?.cancel();
          if (surface.getAnimations().some(animation => animation.playState === "running")) continue;
          const animation = surface.animate([{ opacity: .9 }, { opacity: 1 }], {
            duration: 240,
            easing: "cubic-bezier(.22, 1, .36, 1)"
          });
          active.set(surface, animation);
          animation.finished.catch(() => {}).finally(() => {
            if (active.get(surface) === animation) active.delete(surface);
          });
        }
      });
      const refresh = () => {
        observer.disconnect();
        for (const animation of active.values()) animation.cancel();
        active.clear();
        if (reduced.matches) return;
        const updates = document.querySelectorAll("#timeline-detail, #partner-detail, #guide-answers, #plan-output, #certificate-output, #hotspot-detail, #quiz-root, #lightbox-caption, [data-map-info]");
        for (const node of updates) observer.observe(node, { childList: true });
        for (const node of document.querySelectorAll("[data-items]")) {
          observer.observe(node, { attributes: true, attributeFilter: ["hidden"] });
        }
      };
      reduced.addEventListener("change", refresh);
      refresh();
    }
  }

  window.HeritageMotion = { initialize };
})();
