    function checkPswd() {
      var confirmPassword = "233";
      var password = document.getElementById("pswd").value;
      if (password == confirmPassword) {
        window.location = "Welcome.html";
      }
      if (password != confirmPassword) {
        window.location = "Deny.html";
      }
    }
