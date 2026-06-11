const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

const themes = {
  light: {
    bg: '#f4f6f3',
    surface: 'rgba(255, 255, 255, 0.92)',
    text: '#112027',
    muted: '#4c5b66',
    accent: '#1f6f51',
    accentStrong: '#276449',
  },
  dark: {
    bg: '#0b1220',
    surface: 'rgba(18, 32, 56, 0.95)',
    text: '#f5f8ff',
    muted: '#b3c2d9',
    accent: '#5ec7a7',
    accentStrong: '#4bc69b',
  },
};

const applyTheme = (name) => {
  const theme = themes[name];
  root.setAttribute('data-theme', name);
  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--surface', theme.surface);
  root.style.setProperty('--text', theme.text);
  root.style.setProperty('--muted', theme.muted);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--accent-strong', theme.accentStrong);
  themeToggle.textContent = name === 'light' ? 'Тёмная тема' : 'Светлая тема';
};

const revealOnScroll = () => {
  const elements = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach((el) => observer.observe(el));
};

if (themeToggle) {
  applyTheme('light');
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
  });
}

window.addEventListener('DOMContentLoaded', revealOnScroll);
