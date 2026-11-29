document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      window.alert('Thank you! Form submission validated (demo mode).');
      form.reset();
    });
  });
});
