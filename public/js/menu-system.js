// Submenu Toggle
$(document).ready(function(){
    $('.menu-submenu-sc a').click(function(){
        $(this).next().toggleClass('active')
    })
});

// Responsive Menu Toggle
$(document).ready(function() {
  $('.responsive-menu').on('click', function() {
    $(this).toggleClass('active');
    $('.burger-menu').toggleClass('active');
    
    // Toggle body scroll - scrollbar visible but scroll disabled
    if ($(this).hasClass('active')) {
      $('body').css({
        'overflow-y': 'hidden',
        'overflow-x': 'hidden'
      });
    } else {
      $('body').css({
        'overflow-y': 'auto',
        'overflow-x': 'hidden'
      });
    }
  });
});


$(document).ready(function() {
  const $menuItem = $('.has-sub-menu');
  const $subMenu = $('.sub-menu');
  
  if ($menuItem.length && $subMenu.length) {
    // Show sub-menu when hovering the menu item
    $menuItem.on('mouseenter', function() {
      $subMenu.addClass('show');
    });
    
    // Hide sub-menu when leaving both menu item and sub-menu
    $menuItem.on('mouseleave', function(e) {
      // Check if mouse is moving to sub-menu
      if (!$(e.relatedTarget).closest('.sub-menu').length) {
        $subMenu.removeClass('show');
      }
    });
    
    // Keep sub-menu visible when hovering it
    $subMenu.on('mouseenter', function() {
      $(this).addClass('show');
    });
    
    // Hide sub-menu when leaving it
    $subMenu.on('mouseleave', function() {
      $(this).removeClass('show');
    });
  }
});