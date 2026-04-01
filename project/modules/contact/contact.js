export function initContact() {
  console.log("Contact module initialized");
  const btn = document.getElementById('cfSubmit');
  if (btn) {
    btn.addEventListener('click', () => {
      alert("Form submitted! (Demo)");
    });
  }
}
