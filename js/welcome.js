jQuery(function ($) {

	'use strict';

  // Show Toast HTML element
  function showToast() {
    $('#liveToast').toast('show');
  }

  // Event when like button is clicked
  $('#liveToastBtn').click(function() {
      showToast();
  });

  // Make API request
  $('#getGoingBtn').click(function() {
    $.ajax({
      url: 'https://www.boredapi.com/api/activity/',
      method: 'GET',
      dataType: 'json',
      success: function(response) {
        console.log(response);
      }
    });
  });

});