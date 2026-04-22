"Use strict"
$(function () {
  // Hamburger toggle
  $('.hamburger').on('click', function () {
    var expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !expanded);
    $('#mobile-menu').toggleClass('open');
    $('#mobile-menu').attr('aria-hidden', expanded);
  });

  // Accordion toggle for site index
  $('.accordion-toggle').on('click', function () {
    var expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !expanded);
    var panel = $('#' + $(this).attr('aria-controls'));
    if (expanded) {
      panel.attr('hidden', true);
    } else {
      panel.removeAttr('hidden');
    }
  });

  // Optional: close mobile menu when clicking outside
  $(document).on('click', function (e) {
    if (!$(e.target).closest('.site-header').length) {
      $('.mobile-nav').removeClass('open').attr('aria-hidden', 'true');
      $('.hamburger').attr('aria-expanded', 'false');
    }
  });
});