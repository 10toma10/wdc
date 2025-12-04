$(window).on('load', function () {
    $("#MenuIcon").click(function (e) {
        $("#CloseIcon").toggle();
        $("#OpenIcon").toggle();
        $(".header_nav").toggleClass('show');
    });
});