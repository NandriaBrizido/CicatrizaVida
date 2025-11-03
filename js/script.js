// masks and HTML5 validation for CicatrizaVida
document.addEventListener('DOMContentLoaded', function(){
  const cpfInput = document.getElementById('cpf');
  const telInput = document.getElementById('telefone');
  const cepInput = document.getElementById('cep');
  const form = document.getElementById('cadastroForm');

  function maskCPF(v){ v = v.replace(/\D/g,'').slice(0,11); v = v.replace(/(\d{3})(\d)/,'$1.$2'); v = v.replace(/(\d{3})(\d)/,'$1.$2'); v = v.replace(/(\d{3})(\d{1,2})$/,'$1-$2'); return v; }
  function maskTel(v){ v = v.replace(/\D/g,'').slice(0,11); if(v.length > 10){ v = v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3'); } else { v = v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3'); } return v; }
  function maskCEP(v){ v = v.replace(/\D/g,'').slice(0,8); v = v.replace(/(\d{5})(\d{1,3})/,'$1-$2'); return v; }

  if(cpfInput){ cpfInput.addEventListener('input', e=>{ e.target.value = maskCPF(e.target.value); }); cpfInput.addEventListener('blur', e=>{ if(e.target.value && !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(e.target.value)){ e.target.setCustomValidity('CPF em formato inválido.'); } else { e.target.setCustomValidity(''); } }); }
  if(telInput){ telInput.addEventListener('input', e=>{ e.target.value = maskTel(e.target.value); }); }
  if(cepInput){ cepInput.addEventListener('input', e=>{ e.target.value = maskCEP(e.target.value); }); cepInput.addEventListener('blur', e=>{ if(e.target.value && !/^\d{5}-\d{3}$/.test(e.target.value)){ e.target.setCustomValidity('CEP em formato inválido.'); } else { e.target.setCustomValidity(''); } }); }

  if(form){
    form.addEventListener('submit', function(e){
      if(!form.checkValidity()){
        e.preventDefault();
        form.reportValidity();
      } else {
        e.preventDefault();
        alert('Cadastro recebido. Em ambiente real, os dados seriam enviados ao servidor.');
      }
    });
  }
});