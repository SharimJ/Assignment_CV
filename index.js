   function showImage() {
      document.getElementById("profile-img").style.display = "block" ;
    }

    function toggleExtra(id) {
      let section = document.getElementById(id);
      section.style.display = (section.style.display === "block") ? "none" : "block";
    }

    document.getElementById("cvForm").addEventListener("submit", function(e) {
      e.preventDefault();
      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let phone = document.getElementById("phone").value.trim();

      if (!name || !email || !phone) {
        alert("Please fill all the fields before submitting!");
      } else {
        alert("Form submitted successfully!");
      }
    });