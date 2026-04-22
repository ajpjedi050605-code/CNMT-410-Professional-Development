$(document).ready(function() {
    // Toggle Hamburger Menu
    $('#hamburger-btn').click(function() {
        $('#main-nav').toggleClass('active');
    });

    // Toggle Accordion on Mobile
    $('.accordion-header').click(function() {
        if ($(window).width() <= 480) {
            $(this).next('.accordion-content').slideToggle();
            $(this).toggleClass('open');
        }
    });

    // Reset styles on Resize
    $(window).resize(function() {
        if ($(window).width() > 480) {
            $('#main-nav').removeClass('active').css('display', '');
            $('.accordion-content').css('display', '');
            $('.accordion-header').removeClass('open');
        }
    });
});
