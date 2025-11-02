$(document).ready(function() {
    // Function to update the 'About Us' content with your personal information
    function updateAboutUsContent() {
      const aboutUsElement = $('.footer-about p');
      if (aboutUsElement.length) {
        aboutUsElement.text("I'm an adventurous person who loves to travel and explore new places. When I'm not traveling, I enjoy spending time with my cat, Rufus. Living life to the fullest!");
      }
    }
  
    // Function to change background and font color on click
    function changeColorsOnClick() {
      const aboutUsElement = $('.footer-about p');
      if (aboutUsElement.length) {
        aboutUsElement.on('click', function() {
          aboutUsElement.css('background-color', 'powderblue');
          aboutUsElement.css('color', 'white');
        });
      }
    }
  
    // Function to run when the page loads
    function onPageLoad() {
      updateAboutUsContent();
      changeColorsOnClick();
    }
  
    onPageLoad();
});