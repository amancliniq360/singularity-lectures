// The reserve form has no backend: it composes a seat request in the
// visitor's own mail client, so nothing is silently pretended to be sent.
(function () {
  var form = document.getElementById('reserve');
  if (!form) return;

  var msg = form.querySelector('.form-msg');
  var nameField = form.elements.name;
  var emailField = form.elements.email;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = nameField.value.trim();
    var email = emailField.value.trim();
    var mode = form.elements.mode.value;

    if (!name || !email) {
      show('Add your name and email, then try again.', true);
      (!name ? nameField : emailField).focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      show('That email address does not look complete.', true);
      emailField.focus();
      return;
    }

    var subject = 'Seat request — 15 December, A Singularity Workshop Lectures';
    var body = [
      'Name: ' + name,
      'Email: ' + email,
      'Attending: ' + mode,
      '',
      'Please reserve one seat for the lecture on 15 December 2026.'
    ].join('\n');

    window.location.href = 'mailto:lectures@singularity.workshop'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);

    show('Opening your mail app with the request filled in.', false);
  });

  function show(text, isError) {
    msg.textContent = text;
    msg.hidden = false;
    msg.classList.toggle('is-error', !!isError);
  }
})();
