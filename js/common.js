// ==================================
// セクションスクロール
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("main section");

    let isScrolling = false;

    // スムーズスクロール
    function smoothScroll(target, duration = 1000) {

        isScrolling = true;

        const start = window.scrollY;
        const distance = target - start;
        const startTime = performance.now();

        function animation(currentTime) {

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const ease = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            window.scrollTo(0, start + distance * ease);

            if (progress < 1) {
                requestAnimationFrame(animation);
            } else {
                isScrolling = false;
            }
        }

        requestAnimationFrame(animation);
    }

    // マウスホイール
    window.addEventListener("wheel", (event) => {

        if (isScrolling) {
            event.preventDefault();
            return;
        }

        if (event.ctrlKey) return;

        const currentY = window.scrollY;
        const direction = event.deltaY > 0 ? 1 : -1;

        let currentIndex = 0;

        sections.forEach((section, index) => {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            if (currentY >= sectionTop - 5) {
                currentIndex = index;
            }
        });

        const currentSection = sections[currentIndex];

        const sectionTop =
            currentSection.getBoundingClientRect().top + window.scrollY;

        const sectionBottom =
            sectionTop + currentSection.offsetHeight;

        // 縦に長いセクションの中では通常スクロール
        if (direction > 0 &&
            currentY < sectionBottom - window.innerHeight - 5) {
            return;
        }

        if (direction < 0 && currentY > sectionTop + 5) {
            return;
        }

        // 次のセクションへ
        const targetIndex = currentIndex + direction;

        if (targetIndex < 0 || targetIndex >= sections.length) {
            return;
        }

        event.preventDefault();

        const target =
            sections[targetIndex].getBoundingClientRect().top + window.scrollY;

        smoothScroll(target, 1000);

    }, { passive: false });

});


// ==================================
// スクロール位置の保存・復元
// ==================================

history.scrollRestoration = "manual";

let isRestoring = true;

// ページごとの保存キー
const scrollKey =
    "scrollY:" + window.location.pathname + window.location.search;


// ページ読み込み後に位置を復元
window.addEventListener("load", function () {

    // ハッシュがある場合は指定位置を優先
    if (window.location.hash) {
        isRestoring = false;
        return;
    }

    const savedPosition = sessionStorage.getItem(scrollKey);

    if (savedPosition !== null) {

        requestAnimationFrame(function () {
            window.scrollTo(0, Number(savedPosition));
            isRestoring = false;
        });

    } else {
        isRestoring = false;
    }

});


// スクロール位置を保存
window.addEventListener("scroll", function () {

    if (isRestoring) return;

    sessionStorage.setItem(scrollKey, window.scrollY);

}, { passive: true });


// ==================================
// 別ページへの移動時
// 移動先の保存位置をリセット
// ==================================

document.addEventListener("click", function (event) {

    const link = event.target.closest("a");

    if (!link) return;

    if (link.target === "_blank" || link.hasAttribute("download")) {
        return;
    }

    const url = new URL(link.href, window.location.href);

    // 同じサイト内の別ページへの移動だけ処理
    if (url.origin !== window.location.origin) return;

    // ページが変わる場合
    if (
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search
    ) {

        const destinationKey =
            "scrollY:" + url.pathname + url.search;

        sessionStorage.removeItem(destinationKey);
    }

});

