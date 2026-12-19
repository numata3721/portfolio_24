$(function () {

    // カテゴリーを切り替える共通処理
    function filterWorks(category) {

        // 選択状態を変更
        $('.works-works .filter li').removeClass('active');

        $('.works-works .filter li[data-filter="' + category + '"]')
            .addClass('active');

        // 作品の表示を切り替え
        if (category == 'all') {

            $('.works-works .book').removeClass('hide');

        } else {

            $('.works-works .book').each(function () {

                var categories = $(this).data('category').split(' ');

                if (categories.includes(category)) {
                    $(this).removeClass('hide');
                } else {
                    $(this).addClass('hide');
                }

            });

        }
    }


    // フィルターをクリックしたとき
    $('.works-works .filter li').on('click', function () {

        var category = $(this).data('filter');

        filterWorks(category);

    });


    // URLからカテゴリーを取得
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');

    // カテゴリーが指定されていたら反映
    if (category) {
        filterWorks(category);
    }

});