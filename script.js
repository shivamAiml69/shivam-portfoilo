// Typing effect for hero section
const roles = ["Developer", "Innovator", "Tech Enthusiast"];
let roleIndex = 0, charIndex = 0, typing = true;
const typed = document.getElementById('typed');
function typeRole() {
  if (!typed) return;
  if (typing) {
    if (charIndex < roles[roleIndex].length) {
      typed.textContent += roles[roleIndex][charIndex++];
      setTimeout(typeRole, 90);
    } else {
      typing = false;
      setTimeout(typeRole, 1200);
    }
  } else {
    if (charIndex > 0) {
      typed.textContent = roles[roleIndex].substring(0, --charIndex);
      setTimeout(typeRole, 40);
    } else {
      typing = true;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 400);
    }
  }
}
typeRole();

// Responsive navbar toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});
// Sticky nav active link
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
// Skills bar animation
const skillBars = document.querySelectorAll('.bar-fill');
window.addEventListener('scroll', () => {
  skillBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      bar.style.width = bar.style.getPropertyValue('--percent');
      bar.classList.add('animate');
    }
  });
});
// Projects data
const projects = [
  { title: 'Hand Detection Model', desc: 'Real-time hand detection using deep learning and computer vision.', details: 'AI/ML', category: 'ai' },
  { title: 'AI Chatbot (Jarvis)', desc: 'An intelligent AI chatbot inspired by Jarvis from Iron Man.', details: 'AI/ML', category: 'ai' },
  { title: 'Dog & Cat Classification', desc: 'A neural network model that classifies images as dogs or cats.', details: 'AI/ML', category: 'ai' },
  { title: 'Portfolio Website', desc: 'A modern, responsive portfolio website.', details: 'Web', category: 'web' },
  { title: 'Weather App', desc: 'A simple weather app using HTML, CSS, and JavaScript.', details: 'Web', category: 'web' }
];
// Render projects
const projectsGrid = document.querySelector('.projects-grid');
function renderProjects(filter) {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = '';
  projects.filter(p => filter === 'all' || p.category === filter).forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `<h3>${proj.title}</h3><p>${proj.desc}</p>`;
    card.addEventListener('click', () => openModal(idx));
    projectsGrid.appendChild(card);
  });
}
renderProjects('all');
// Project filters
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});
// Modal popup for project details
const modal = document.getElementById('projectModal');
const modalBody = document.querySelector('.modal-body');
const closeModalBtn = document.querySelector('.close-modal');
function openModal(idx) {
  modal.classList.add('active');
  modalBody.innerHTML = `<h3>${projects[idx].title}</h3><p>${projects[idx].desc}</p><p>Category: ${projects[idx].details}</p>`;
}
if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
}
window.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});
// Contact form feedback
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      form.reset();
      alert('Thank you for contacting me! I will get back to you soon.');
    }, 1200);
  });
}
