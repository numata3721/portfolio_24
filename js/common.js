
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

    // マウスホイールでsectionを切り替える
    window.addEventListener("wheel", (event) => {

        if (isScrolling) {
            event.preventDefault();
            return;
        }

        if (event.ctrlKey) return;

        const currentY = window.scrollY;

        let currentIndex = 0;

        sections.forEach((section, index) => {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            if (currentY >= sectionTop - 5) {
                currentIndex = index;
            }
        });

        const direction = event.deltaY > 0 ? 1 : -1;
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

// 保存位置を復元する関数
function restoreScrollPosition() {

    // URLにハッシュがある場合は復元しない
    if (window.location.hash) {
        console.log("【ハッシュ移動を優先】", window.location.hash);
        return;
    }

    const savedPosition = sessionStorage.getItem("scrollY");

    console.log("【復元する位置】", savedPosition);

    if (savedPosition !== null) {
        window.scrollTo(0, Number(savedPosition));
    }

    console.log("【復元後】", window.scrollY);
}

// ページ読み込み時
window.addEventListener("load", function () {

    restoreScrollPosition();

    // 300ミリ秒後にも復元
    setTimeout(function () {
        restoreScrollPosition();

        isRestoring = false;

        console.log("【保存開始】", window.scrollY);

    }, 300);

});

// スクロール位置を保存
window.addEventListener("scroll", function () {

    if (isRestoring) return;

    if (window.scrollY === 0) return;

    sessionStorage.setItem("scrollY", window.scrollY);

}, { passive: true });


setTimeout(function () {
    console.log("【1秒後】", window.scrollY);
}, 1000);

setTimeout(function () {
    console.log("【3秒後】", window.scrollY);
}, 3000);
window.addEventListener("scroll", function () {
    console.log("【スクロール変化】", window.scrollY);
});
const originalScrollTo = window.scrollTo;

window.scrollTo = function (...args) {
    console.trace("【scrollTo実行元】", args);
    return originalScrollTo.apply(window, args);
};
window.addEventListener("scroll", function () {

    if (window.scrollY === 0) {
        console.trace("【スクロールが0になった原因調査】");
    }

}, { passive: true });

// ページ再読み込みの確認
document.addEventListener("DOMContentLoaded", function () {
    console.log("【確認】DOMContentLoaded 発生");
});

window.addEventListener("load", function () {
    console.log("【確認】load 発生");
});

let previousHeight = document.documentElement.scrollHeight;

setInterval(function () {
    const currentHeight = document.documentElement.scrollHeight;

    if (currentHeight !== previousHeight) {
        console.log("【ページ高さの変化】", {
            変更前: previousHeight,
            変更後: currentHeight,
            スクロール位置: window.scrollY
        });

        previousHeight = currentHeight;
    }
}, 100);