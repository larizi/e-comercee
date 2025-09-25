(() => {
      'use strict'
      const form = document.getElementById('loginForm');
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        } else {
          event.preventDefault();
          alert('Formulário enviado com sucesso!');
       
          form.reset();
          form.classList.remove('was-validated');
        }
        form.classList.add('was-validated');
      }, false)
    })();

 
    const cartaoInput = document.getElementById('cartao');
    cartaoInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0,16);
      v = v.replace(/(\d{4})(?=\d)/g, '$1 ');
      e.target.value = v;
    });

    const cpfInput = document.getElementById('cpf');
    cpfInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0,11);
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      e.target.value = v;
    });

      document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // evita o envio padrão do formulário
    // Aqui você pode adicionar validação se quiser
    window.location.href = 'index.html'; // redireciona para index.html
  });
