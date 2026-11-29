try {
  if (localStorage.getItem('portfolio-theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
  }
} catch {
  // Dark is the default when storage is unavailable.
}
