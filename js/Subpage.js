
document.addEventListener("DOMContentLoaded", () => {

    const gallery = document.querySelector(".horizontal-gallery");
    const sticky = document.querySelector(".horizontal-sticky");
    const track = document.querySelector(".horizontal-track");

    if (!gallery || !sticky || !track) return;

    let distance = 0;

    // 横移動できる距離を計算
    function updateGallery() {

        const trackWidth = track.getBoundingClientRect().width;

        distance = Math.max(
            0,
            trackWidth - sticky.clientWidth
        );

        gallery.style.height =
            (window.innerHeight + distance) + "px";

        moveGallery();
    }

    // 縦スクロールに合わせて横移動
    function moveGallery() {

        const galleryTop =
            gallery.getBoundingClientRect().top + window.scrollY;

        const scrollDistance =
            window.scrollY - galleryTop;

        const progress = distance > 0
            ? Math.max(0, Math.min(1, scrollDistance / distance))
            : 0;

        track.style.transform =
            `translateX(${-distance * progress}px)`;
    }

    // 画像の読み込み完了後に計算
    window.addEventListener("load", updateGallery);

    // スクロール時
    window.addEventListener("scroll", moveGallery);

    // 画面サイズ変更時
    window.addEventListener("resize", updateGallery);

    // 画像の読み込み後にも再計算
    const images = track.querySelectorAll("img");

    images.forEach(img => {
        if (!img.complete) {
            img.addEventListener("load", updateGallery);
        }
    });

});
