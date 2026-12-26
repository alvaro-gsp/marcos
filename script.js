const toggleAllBtn = document.getElementById('toggleAllBtn');
const printBtn = document.getElementById('printBtn');
let expanded = false;

toggleAllBtn.addEventListener('click', () => {
  expanded = !expanded;
  document.querySelectorAll('details').forEach((d) => {
    d.open = expanded;
  });
  toggleAllBtn.textContent = expanded
    ? 'Ocultar todas las respuestas'
    : 'Mostrar todas las respuestas';
});

printBtn.addEventListener('click', () => {
  window.print();
});
