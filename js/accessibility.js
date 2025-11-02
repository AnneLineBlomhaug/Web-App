function toggleTableColors() {
    const isToggleOn = $("#accessToggle").prop("checked");
  
    if (isToggleOn) {
      // If Toggle Switch is 'On', change background to black and text color to white
      $(".table").css("background-color", "black");
      $(".table").css("color", "white");
    } else {
      // If Toggle Switch is 'Off', revert background to white and text color to black
      $(".table").css("background-color", "white");
      $(".table").css("color", "black");
    }
}  

// Add a click event listener to the Toggle Switch
$(document).ready(function () {
    $("#accessToggle").on("change", function () {
      toggleTableColors();
    });
});