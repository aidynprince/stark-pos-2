"use strict";

function initNavBar() {
  if ($(".navbar-wrapper.navbar-fade.navbar-default").length) {
    $(".navbar-wrapper.navbar-fade").wrap(
      '<div class="navbar-placeholder"></div>'
    );
    $(".navbar-placeholder").height(
      jQuery(".navbar-wrapper.navbar-fade").outerHeight()
    );
  }
}
