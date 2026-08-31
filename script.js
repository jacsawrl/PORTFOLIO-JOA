const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const navLinks = document.querySelectorAll('.nav a');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.getElementById('closeModal');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
};

const preferredTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(preferredTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

const updateActiveNav = () => {
  const sections = [...document.querySelectorAll('section[id]')];
  let current = 'about';

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < top + height) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    const linkSection = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', linkSection === current);
  });
};

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

const imageTriggers = document.querySelectorAll('[data-image]');
imageTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (modal && modalImage) {
      modalImage.src = trigger.dataset.image;
      modal.classList.add('open');
    }
  });
});

if (closeModal) {
  closeModal.addEventListener('click', () => modal.classList.remove('open'));
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('open');
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal) {
    modal.classList.remove('open');
  }
});

const decodeContactData = () => {
  const email = atob('am9hLmhzLjIwMDhAZ21haWwuY29t');
  const phone = atob('Njg1NTM3MzEw');
  const emailEl = document.getElementById('emailDisplay');
  const phoneEl = document.getElementById('phoneDisplay');

  if (emailEl) emailEl.textContent = email;
  if (phoneEl) phoneEl.textContent = phone;
};

decodeContactData();

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const formData = new FormData(contactForm);

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Enviando...';
    }

    try {
      const response = await fetch('https://formspree.io/f/mrbjvpqd', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('No se pudo enviar');
      }

      formStatus.textContent = '¡Mensaje enviado correctamente! Te responderé pronto.';
      formStatus.className = 'form-status status-success';
      contactForm.reset();
    } catch (error) {
      formStatus.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo.';
      formStatus.className = 'form-status status-error';
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = 'Enviar mensaje';
      }
    }
  });
}
