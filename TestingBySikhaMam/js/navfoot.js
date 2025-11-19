document.addEventListener("DOMContentLoaded", function () {

  // Load navbar
  fetch("../includes/navbar.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("navbar-placeholder").innerHTML = data;
    });

  // Load footer
  fetch("../includes/footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer-placeholder").innerHTML = data;
    });

});



