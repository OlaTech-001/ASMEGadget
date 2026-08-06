/* ============================================================
   ASME GADGETS — Main JavaScript File
   Features:
     1. Loading screen
     2. Mobile hamburger menu
     3. Active nav link highlighting
     4. Back-to-top button
     5. Scroll-reveal animations
   ============================================================ */

/* ---- Wait for the HTML to fully load before running our code ---- */
document.addEventListener('DOMContentLoaded', function () {

  /* ==============================================================
     1. LOADING SCREEN
     Hide the loading overlay once the page is ready
     ============================================================== */
  var loadingScreen = document.getElementById('loading-screen');

  if (loadingScreen) {
    // Wait 800ms so users briefly see the loader, then hide it
    setTimeout(function () {
      loadingScreen.classList.add('hidden'); // CSS fades it out

      // After the fade-out transition, remove it from the layout
      setTimeout(function () {
        loadingScreen.style.display = 'none';
      }, 500); // 500ms matches the CSS transition duration
    }, 800);
  }


  /* ==============================================================
     2. MOBILE HAMBURGER MENU
     Toggle the nav links open/closed on small screens
     ============================================================== */
  var hamburger = document.querySelector('.hamburger');
  var navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {

    // When the hamburger button is clicked
    hamburger.addEventListener('click', function () {
      // Toggle the 'open' class on both elements
      hamburger.classList.toggle('open');  // animates to X
      navLinks.classList.toggle('open');   // shows/hides links

      // Accessibility: tell screen readers if menu is expanded
      var isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close the menu when any nav link is clicked (for smooth scrolling)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });
  }


  /* ==============================================================
     3. ACTIVE NAVIGATION LINK HIGHLIGHTING
     Marks the link matching the current page as 'active'
     ============================================================== */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  // e.g. "phones.html", "index.html", etc.

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    // Get the filename from the href (e.g. "phones.html")
    var linkPage = link.getAttribute('href');

    // If the href matches the current page, add 'active' class
    if (linkPage === currentPage) {
      link.classList.add('active');
    }

    // Special case: mark "Home" active when on index.html or root
    if (currentPage === '' || currentPage === 'index.html') {
      if (linkPage === 'index.html') {
        link.classList.add('active');
      }
    }
  });


  /* ==============================================================
     4. BACK-TO-TOP BUTTON
     Shows the button after scrolling 300px down, hides it near top
     ============================================================== */
  var backToTop = document.getElementById('back-to-top');

  if (backToTop) {
    // Listen for scroll events
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        // Show the button
        backToTop.classList.add('visible');
      } else {
        // Hide the button
        backToTop.classList.remove('visible');
      }
    });

    // Scroll smoothly to the top when clicked
    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  /* ==============================================================
     5. SCROLL-REVEAL ANIMATIONS
     Elements with class 'reveal' fade in as they enter the viewport.
     Elements with class 'reveal-child' inside a 'reveal-parent'
     stagger in one after another.
     ============================================================== */

  // Get all elements that need to be revealed
  var revealElements = document.querySelectorAll('.reveal');

  // IntersectionObserver watches when elements enter the screen
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Element is visible — add the 'revealed' class
          entry.target.classList.add('revealed');

          // If this is a parent, also animate each child with a delay
          var children = entry.target.querySelectorAll('.reveal-child');
          children.forEach(function (child, index) {
            setTimeout(function () {
              child.classList.add('revealed');
            }, index * 100); // each child starts 100ms after the last
          });

          // Stop watching this element once it's been revealed
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,   // trigger when 10% of the element is visible
      rootMargin: '0px 0px -50px 0px' // trigger slightly before edge
    }
  );

  // Start observing each element
  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

}); // end DOMContentLoaded