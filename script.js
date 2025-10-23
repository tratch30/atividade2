// Menu responsivo
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav ul');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });

  // Máscaras de input
  if (typeof $ !== 'undefined') {
    $('#cpf').mask('000.000.000-00');
    $('#telefone').mask('(00) 00000-0000');
    $('#cep').mask('00000-000');
  }

  // Feedback visual no envio
  const form = document.getElementById('formCadastro');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('msgSucesso').style.display = 'block';
      form.reset();
    });
  }
});
