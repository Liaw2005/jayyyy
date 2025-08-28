document.addEventListener("DOMContentLoaded", () => {
  const halalFilter = document.getElementById("filter-halal");
  const spicyFilter = document.getElementById("filter-spicy");
  const items = document.querySelectorAll(".food-item");

  function filterFood() {
    let halal = halalFilter.value;
    let spicy = spicyFilter.value;

    items.forEach(item => {
      let halalMatch = (halal === "all") || item.classList.contains(halal);
      let spicyMatch = (spicy === "all") || item.classList.contains(spicy);

      item.style.display = (halalMatch && spicyMatch) ? "block" : "none";
    });
  }

  if(halalFilter && spicyFilter){
    halalFilter.addEventListener("change", filterFood);
    spicyFilter.addEventListener("change", filterFood);
  }
});


const filterButtons = document.querySelectorAll(".filter-btn");
const foodItems = document.querySelectorAll(".food-item");

let activeFilters = [];

// Toggle filters on click
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
    const filter = button.getAttribute("data-filter");

    if (activeFilters.includes(filter)) {
      activeFilters = activeFilters.filter(f => f !== filter);
    } else {
      activeFilters.push(filter);
    }

    filterFood();
  });
});

function filterFood() {
  foodItems.forEach(item => {
    let show = true;

    activeFilters.forEach(filter => {
      if (!item.classList.contains(filter)) {
        show = false;
      }
    });

    item.style.display = show ? "block" : "none";
  });
}





let index = 0;
const slides = document.getElementById('slides');
const totalSlides = slides.children.length;

function showSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    index = (index + 1) % totalSlides;
    showSlide();
}

function prevSlide() {
    index = (index - 1 + totalSlides) % totalSlides;
    showSlide();
}

// Optional: Auto slide every 5 seconds
setInterval(nextSlide, 5000);



document.addEventListener("DOMContentLoaded", function() {
  const loginBtn = document.getElementById("loginBtn");
  const userMenu = document.getElementById("userMenu");
  const userName = document.getElementById("userName");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const logoutBtn = document.getElementById("logoutBtn");
  const message = document.getElementById("message");

  // Check if user is logged in
  const loggedInUser = localStorage.getItem("loggedInUser");

  if (loggedInUser) {
    loginBtn.style.display = "none";
    userMenu.style.display = "inline-block";
    userName.textContent = "Hi, " + loggedInUser;

    // Show "login successfully" only when redirected from login.html
    if (document.referrer.includes("login.html")) {
      message.textContent = "Log In successfully!";
    }
  }

  // Dropdown toggle on hover
  userName.addEventListener("mouseenter", function() {
    dropdownMenu.style.display = "block";
  });
  userMenu.addEventListener("mouseleave", function() {
    dropdownMenu.style.display = "none";
  });

  // Logout
  logoutBtn.addEventListener("click", function(e) {
    e.preventDefault();
    localStorage.removeItem("loggedInUser");
    userMenu.style.display = "none";
    loginBtn.style.display = "inline-block";
    message.textContent = "Log Out successfully!";
  });
});

function showLoginSuccess() {
  const msg = document.getElementById("message");
  msg.style.display = "block";

  // Auto hide after 2 seconds
  setTimeout(() => {
    msg.style.display = "none";
  }, 2000);
}

// Example: call this after login success
// showLoginSuccess();



  document.addEventListener("DOMContentLoaded", function () {
    const loginBtn = document.getElementById("loginBtn");
    const userMenu = document.getElementById("userMenu");
    const userName = document.getElementById("userName");
    const dropdownMenu = document.getElementById("dropdownMenu");
    const logoutBtn = document.getElementById("logoutBtn");
    const message = document.getElementById("message");

    // 1. Check login state
    const storedName = localStorage.getItem("username");
    if (storedName) {
      loginBtn.style.display = "none";
      userMenu.style.display = "inline-block";
      userName.textContent = "Hi, " + storedName;
    }

    // 2. Flash message (after login/logout)
    const flashMessage = localStorage.getItem("flashMessage");
    if (flashMessage) {
      message.textContent = flashMessage;
      localStorage.removeItem("flashMessage"); // clear so it doesn’t repeat
    }

    // 3. Dropdown toggle
    userName.addEventListener("mouseover", () => {
      dropdownMenu.style.display = "block";
    });
    userMenu.addEventListener("mouseleave", () => {
      dropdownMenu.style.display = "none";
    });

    // 4. Logout
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("username");
      localStorage.setItem("flashMessage", "Log Out successfully!");
      window.location.href = "index.html"; // reload to update UI
    });
  });

  


