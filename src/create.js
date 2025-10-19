// Ensure there's only one .start-button on the page and wire its click handler.
document.addEventListener('DOMContentLoaded', () => {
  // Remove duplicate start-button elements if any (leave the first)
  const startButtons = Array.from(document.querySelectorAll('.start-button'));
  if (startButtons.length > 1) {
    startButtons.slice(1).forEach(b => b.remove());
  }

  // Find existing start button or create one inside <main> if missing
  let button = document.querySelector('.start-button');
  if (!button) {
    const container = document.querySelector('main') || document.body;
    button = document.createElement('button');
    button.className = 'start-button';
    button.textContent = 'Lets do this';
    // Basic centering styles (can be overridden by CSS)
    button.style.fontSize = '1.25rem';
    button.style.padding = '12px 24px';
    button.style.borderRadius = '8px';
    button.style.border = 'none';
    button.style.cursor = 'pointer';
    button.style.background = '#0b74de';
    button.style.color = '#fff';
    // Append to the main area
    container.appendChild(button);
  }

  // Attach a single click handler (remove existing duplicates of listener by cloning)
  const newButton = button.cloneNode(true);
  button.parentNode.replaceChild(newButton, button);
  newButton.addEventListener('click', () => {
    window.location.href = 'profile.html';
  });
});