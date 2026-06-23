const amount = document.getElementById("amount");

amount.oninput = ()=>{
 let value = amount.value.replace(/\D/g, '');

 // Convertendo o valor para centavos
 value = Number(value) / 100;

 amount.value = formatCurrencyBRL(value);
}

//Formatando o valor para moeda brasileira
function formatCurrencyBRL(value) {
  value = value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
  return value;
}