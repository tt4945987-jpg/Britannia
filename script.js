document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent('Britannia Training Hub enquiry: ' + data.get('topic'));
      const body = encodeURIComponent(
        'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') +
        '\nTopic: ' + data.get('topic') + '\n\n' + data.get('message')
      );
      const note = document.getElementById('formNote');
      note.textContent = 'Your email draft is ready. If your email app did not open, please copy your message and send it to the training team.';
      window.location.href = 'mailto:?subject=' + subject + '&body=' + body;
    });
  }
});