document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("flipbook");

    if (!container || !window.St || !St.PageFlip) {
        console.error("PageFlip library did not load.");
        return;
    }

    const pageFlip = new St.PageFlip(container, {
        width: 460,
        height: 640,
        size: "stretch",
        minWidth: 320,
        maxWidth: 1100,
        minHeight: 420,
        maxHeight: 900,
        drawShadow: true,
        flippingTime: 1100,
        maxShadowOpacity: 0.3,
        showCover: true,
        usePortrait: true,
        startPage: 0,
        mobileScrollSupport: false
    });

    pageFlip.loadFromHTML(document.querySelectorAll(".page"));

    pageFlip.on("init", () => {
        const lastIndex = pageFlip.getPageCount() - 1;
        if (lastIndex >= 0) {
            pageFlip.getPage(0)?.setDensity?.("soft");
            if (lastIndex !== 0) {
                pageFlip.getPage(lastIndex)?.setDensity?.("soft");
            }
        }
    });

    window.addEventListener("resize", () => {
        pageFlip.update();
    });
});
