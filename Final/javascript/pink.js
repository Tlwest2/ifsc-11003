const toggleButton = document.getElementById('ir-toggle');

toggleButton.addEventListener('click', () => {
  const isInfrared = document.body.classList.toggle('infrared-mode');
  toggleButton.setAttribute('aria-pressed', isInfrared);
  toggleButton.textContent = isInfrared
    ? 'Switch to Regular Mode'
    : 'Enable Infrared Mode';
});
