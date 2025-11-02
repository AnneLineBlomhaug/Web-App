function updateDetails() {
    // Ask the user for information and store it in variables
    const telephone_number = prompt("Enter your telephone number:");
    const email_address = prompt("Enter your email address:");
  
    // Validate the data
    const phoneNumberRegex = /^\d+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!phoneNumberRegex.test(telephone_number) || !emailRegex.test(email_address)) {
      alert("Invalid input! Please enter a valid telephone number and email address.");
      return;
    }
  
    // Update the contact information on the webpage using jQuery selectors
    $(".top-info-box .info-box .info-box-content .info-box-subtitle").first().text(telephone_number);
    $(".top-info-box .info-box .info-box-content .info-box-subtitle").last().text(email_address);
  
    // Print the data to the console
    console.log("Contact: " + telephone_number);
    console.log("Address: " + email_address);
  }
  
  // Add a click event listener to the "Update Contact detail" button
  $(document).ready(function () {
    $("#update-contact").on("click", function () {
      updateDetails();
    });
});
  