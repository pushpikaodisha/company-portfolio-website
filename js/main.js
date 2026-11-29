document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeBtn = document.querySelector('.theme-toggle');
  const syncTheme = (t) => {
    if (themeBtn) themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  };
  syncTheme(root.getAttribute('data-theme') || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      syncTheme(next);
    });
  }

  const menuBtn = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      const open = navMenu.classList.toggle('active');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  const progress = document.querySelector('.scroll-progress');
  const topBtn = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    if (progress && maxScroll > 0) {
      progress.style.width = `${(window.scrollY / maxScroll) * 100}%`;
    }
    if (topBtn) {
      topBtn.classList.toggle('visible', window.scrollY > 300);
    }
  }, { passive: true });

  if (topBtn) {
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const typing = document.querySelector('.typing-text');
  if (typing) {
    const strings = (typing.getAttribute('data-strings') || '').split(',').map((s) => s.trim()).filter(Boolean);
    let index = 0;
    if (strings.length) {
      typing.textContent = strings[0];
      setInterval(() => {
        index = (index + 1) % strings.length;
        typing.textContent = strings[index];
      }, 2600);
    }
  }

  // Interactive Project Cost Estimator on services.html
  if (window.location.pathname.endsWith('services.html')) {
    const main = document.getElementById('main-content') || document.querySelector('main');
    if (main && !document.getElementById('cost-estimator')) {
      const section = document.createElement('section');
      section.id = 'cost-estimator';
      section.className = 'container';
      section.innerHTML = `
        <div class="card">
          <h2>Interactive Project Cost Estimator</h2>
          <p class="hero-description" style="margin:0.5rem 0 1.25rem;">Estimate a ballpark project budget based on scope and timeline.</p>
          <div class="services-grid">
            <div class="form-group">
              <label for="est-service">Service Type</label>
              <select id="est-service">
                <option value="1200">Corporate Website ($1,200)</option>
                <option value="2500">Custom Web Application ($2,500)</option>
                <option value="3200">E-Commerce Platform ($3,200)</option>
                <option value="1800">UI/UX Design System ($1,800)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="est-pages">Number of Pages / Modules</label>
              <input type="number" id="est-pages" value="5" min="1" max="50">
            </div>
            <div class="form-group">
              <label for="est-speed">Delivery Timeline</label>
              <select id="est-speed">
                <option value="1">Standard (4-6 Weeks)</option>
                <option value="1.25">Accelerated (+25%)</option>
              </select>
            </div>
          </div>
          <div style="margin-top:1rem;font-size:1.15rem;">
            Estimated Range: <strong id="est-output">$1,950 - $2,400</strong>
          </div>
        </div>
      `;
      main.appendChild(section);
      const calcEst = () => {
        const base = parseFloat(document.getElementById('est-service').value) || 1200;
        const pages = Math.max(1, parseInt(document.getElementById('est-pages').value, 10) || 1);
        const speed = parseFloat(document.getElementById('est-speed').value) || 1;
        const low = Math.round((base + pages * 150) * speed);
        const high = Math.round(low * 1.25);
        document.getElementById('est-output').textContent = `$${low.toLocaleString()} - $${high.toLocaleString()}`;
      };
      ['est-service', 'est-pages', 'est-speed'].forEach((id) => {
        document.getElementById(id)?.addEventListener('input', calcEst);
        document.getElementById(id)?.addEventListener('change', calcEst);
      });
      calcEst();
    }
  }
});
