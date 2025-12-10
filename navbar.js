document.addEventListener('DOMContentLoaded', () => {
  const html = `
  <div class="navbar" id="navbar">
    <div class="brand">
      <div class="logo">YC</div>
      <h1>YC'S POWERHOUSE</h1>
    </div>
    <div class="nav-links">
      <a href="index.html">Home</a>
      <a href="classes.html">Classes</a>
      <a href="trainers.html">Trainers</a>
      <a href="pricing.html">Pricing</a>
      <a href="contact.html">Contact</a>
      <a class="cta" href="#" onclick="openJoin()">Join</a>
    </div>
    <div class="hamburger" id="hamb">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff">
        <path stroke-width="2" d="M3 7h18M3 12h18M3 17h18"/>
      </svg>
    </div>
  </div>
  <div class="mobile-menu" id="mobileMenu">
    <a href="index.html">Home</a>
    <a href="classes.html">Classes</a>
    <a href="trainers.html">Trainers</a>
    <a href="pricing.html">Pricing</a>
    <a href="contact.html">Contact</a>
    <a href="#" onclick="openJoin()">Join</a>
  </div>
  `;
  document.body.insertAdjacentHTML('afterbegin', html);

  const hamb = document.getElementById('hamb');
  const mobileMenu = document.getElementById('mobileMenu');
  hamb?.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });

  // Redirect logo click to homepage OR scroll to top if already there
  const logo = document.querySelector('.navbar .logo');
  logo?.addEventListener('click', () => {
    if(window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
      // Already on homepage -> scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Redirect to homepage
      window.location.href = 'index.html';
    }
  });

  // Scroll Navbar show/hide
  let lastScroll = 0;
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if(current > 50){ navbar.classList.add('scrolled'); }
    else { navbar.classList.remove('scrolled'); }
    if(current > lastScroll){ navbar.classList.add('hidden'); }
    else { navbar.classList.remove('hidden'); }
    lastScroll = current;
  });
});
