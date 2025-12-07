/* --------------------------------------------
   MOBILE NAVBAR TOGGLE
-------------------------------------------- */

const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

/* --------------------------------------------
   AOS INIT
-------------------------------------------- */
AOS.init({
  duration: 1200,
  once: false,
});

/* --------------------------------------------
   SMOOTH SCROLL
-------------------------------------------- */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

/* --------------------------------------------
   SIMPLE LOGIN VALIDATION
-------------------------------------------- */

function validateLogin() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;

  if (email === "" || pass === "") {
    alert("Please fill all fields!");
    return false;
  }

  alert("Login Successful!");
  return true;
}
