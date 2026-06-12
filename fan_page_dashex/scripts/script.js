// This is an empty javascript file. Delete this line and insert your JS!

//NAV BAR//

/*Toggle between adding and removing the "responsive" class to topnav when the user clicks on the icon */
/*function myFunction() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
} 

*/

/*
document.addEventListener("DOMContentLoaded", function () {
    /* Toggle the responsive class for the navbar 
    function myFunction() {
        var x = document.getElementById("myTopnav");
        if (x.className === "topnav") {
            x.className += " responsive";
        } else {
            x.className = "topnav";
        }
    }

*/

/* Toggle between adding and removing the "responsive" class to topnav when the user clicks on the icon */
function myFunction() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
} 



// Logo hover effect 
    let logo = document.querySelector(".logo");

    if (logo) {
        console.log("Logo element found:", logo); // Debugging log

        logo.addEventListener("mouseover", function () {
            console.log("Hover: changing logo to green");
            logo.src = "images/paw-light-green.png"; // Ensure correct path
        });

        logo.addEventListener("mouseout", function () {
            console.log("Mouse out: changing logo to white");
            logo.src = "images/paw-white.png"; // Ensure correct path
        });
    } else {
        console.log("Logo element not found! Check HTML class name.");
    }