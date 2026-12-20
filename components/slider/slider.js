for (const slider of document.querySelectorAll("[data-slider]")) {
    const track = slider.querySelector(":scope > [data-slider-track]");
    const controls = slider.querySelector(":scope > [data-slider-controls]");
    if (!controls) continue;

    const slides = [...track.children];
    const steps = [...controls.querySelectorAll("[data-slider-step]")];
    const pages = [...controls.querySelectorAll("[data-slider-page]")];
    const status = controls.querySelector("[data-slider-status]");
    let current = -1;
    let pending = null;
    let frame = 0;

    const isRtl = () => getComputedStyle(track).direction === "rtl";
    const start = (element, rtl) => {
        const bounds = element.getBoundingClientRect();
        return rtl ? bounds.right : bounds.left;
    };

    function sync() {
        frame = 0;
        if (!track.clientWidth) return;

        const rtl = isRtl();
        const origin = start(track, rtl);
        let nearest = 0;
        let distance = Infinity;
        for (const [index, slide] of slides.entries()) {
            const offset = Math.abs(start(slide, rtl) - origin);
            if (offset >= distance) continue;
            nearest = index;
            distance = offset;
        }
        if (pending === nearest && distance < 1) pending = null;
        if (current === nearest) return;

        current = nearest;
        steps[0].firstElementChild.setAttribute("aria-disabled", String(current === 0));
        steps[1].firstElementChild.setAttribute("aria-disabled", String(current === slides.length - 1));
        for (const [index, page] of pages.entries()) {
            page.setAttribute("aria-current", String(index === current));
        }
        status.textContent = `${current + 1} / ${slides.length}`;
    }

    function scheduleSync() {
        if (!frame) frame = requestAnimationFrame(sync);
    }

    function goTo(index) {
        const target = Math.min(Math.max(index, 0), slides.length - 1);
        const rtl = isRtl();
        pending = target;
        track.scrollTo({ left: track.scrollLeft + start(slides[target], rtl) - start(track, rtl) });
        scheduleSync();
    }

    for (const step of steps) {
        step.firstElementChild.addEventListener("click", () => {
            const index = pending ?? current;
            const next = index + Number(step.dataset.sliderStep);
            if (next >= 0 && next < slides.length) goTo(next);
        });
    }

    for (const [index, page] of pages.entries()) {
        page.addEventListener("click", () => goTo(index));
    }

    track.addEventListener("keydown", (event) => {
        if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const index = pending ?? current;
        const forward = isRtl() ? -1 : 1;
        switch (event.key) {
            case "ArrowLeft": goTo(index - forward); break;
            case "ArrowRight": goTo(index + forward); break;
            case "Home": goTo(0); break;
            case "End": goTo(slides.length - 1); break;
            default: return;
        }
        event.preventDefault();
    });

    track.addEventListener("pointerdown", () => { pending = null; });
    track.addEventListener("wheel", () => { pending = null; }, { passive: true });
    track.addEventListener("scroll", scheduleSync, { passive: true });
    new ResizeObserver(scheduleSync).observe(track);
    sync();
    controls.hidden = false;
}
