const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

//seleciona os elementos da lista
const expenseList = document.querySelector("ul");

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

form.onsubmit = (event) => {
  //previne o comportamento padrão do formulário, que é recarregar a página
  event.preventDefault();

  // Cria um objeto com os dados do novo gasto
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  };
//chama a função para adicionar o novo gasto
  expenseAdd(newExpense);
}

function expenseAdd(newExpense) {
  try{
    //Cria o elemento li para o novo gasto
const expenseItem = document.createElement("li");
expenseItem.classList.add("expense");

const expenseIcon = document.createElement("img");
expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
expenseIcon.setAttribute("alt", newExpense.category_name);

//Adiciona as informações do gasto ao elemento li
expenseItem.append(expenseIcon);
//Adiciona o item na lista de gastos
expenseList.append(expenseItem);
  }catch(error){
    alert("Erro ao adicionar gasto: " + error.message);
    console.log(error.message);
  }
}

