// Reveal animations
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold:0.1 });
reveals.forEach(r => observer.observe(r));

// Join modal function (for demo)
function openJoin(){
  if(document.getElementById('joinModal')) return;
  const modal = document.createElement('div');
  modal.id = 'joinModal';
  modal.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);display:flex;justify-content:center;align-items:center;z-index:10000;";
  modal.innerHTML = `
    <div class="join-container">
      <h3>Join YC'S POWERHOUSE</h3>
      <div style="text-align:center;margin-bottom:12px;">Choose a plan later — get your first session free.</div>
      <input class="input" placeholder="Phone or Email">
      <input class="input" placeholder="Password" type="password">
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn-primary" onclick="alert('Demo signup')">Send</button>
        <button class="btn-secondary" onclick="document.getElementById('joinModal').remove()">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}
