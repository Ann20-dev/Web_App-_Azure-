async function refreshHealth() {
  try {
    const response = await fetch("/api/health");
    const health = await response.json();
    document.documentElement.dataset.status = health.status;
  } catch {
    document.documentElement.dataset.status = "unavailable";
  }
}

refreshHealth();
