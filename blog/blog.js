(function () {
    var bar = document.querySelector(".read-progress");
    if (!bar) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ticking = false;

    function update() {
        ticking = false;
        var doc = document.documentElement;
        var body = document.body;
        var scrollable = Math.max(doc.scrollHeight, body.scrollHeight) - window.innerHeight;
        var y = window.scrollY || doc.scrollTop || 0;
        var progress = scrollable > 0 ? (y / scrollable) * 100 : 0;
        bar.style.width = Math.max(0, Math.min(100, progress)).toFixed(2) + "%";
    }

    function onScroll() {
        if (reduce) {
            update();
            return;
        }
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
})();
