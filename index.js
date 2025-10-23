function ensureModalRoot() {
  let root = document.getElementById('product-modal-root');
  if (root) return root;

  root = document.createElement('div');
  root.id = 'product-modal-root';
  Object.assign(root.style, {
    position: 'fixed',
    inset: '0',
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0,0,0,0.55)',
    zIndex: '9999'
  });
  document.body.appendChild(root);

  root.addEventListener('click', (e) => {
    if (e.target === root) closeModal();
  });

  if (!root.dataset.escBound) {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    }, { passive: true });
    root.dataset.escBound = '1';
  }

  return root;
}

function closeModal() {
  const root = document.getElementById('product-modal-root');
  if (root) root.style.display = 'none';
}
