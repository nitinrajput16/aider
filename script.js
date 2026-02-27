document.addEventListener('DOMContentLoaded',function(){
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    status.textContent = '';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      status.textContent = 'Please fill in all fields.';
      return;
    }
    // Basic email check
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      status.textContent = 'Please provide a valid email.';
      return;
    }
    // For now use mailto fallback — replace with API integration later
    const subject = encodeURIComponent('HireFast contact from ' + name);
    const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
    window.location.href = `mailto:hello@hirefast.example?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email client...';
    form.reset();
  });
});
