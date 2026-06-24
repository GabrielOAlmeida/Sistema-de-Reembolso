const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

//seleciona os elementos da lista
const expenseList = document.querySelector("ul");
const expenseQuantity = document.querySelector("aside header p span")
const expenseTotal = document.querySelector("aside header h2")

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

//cria o icone do gasto com base na categoria selecionada
const expenseIcon = document.createElement("img");
expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
expenseIcon.setAttribute("alt", newExpense.category_name);

//Cria a informação do gasto
const expenseInfo = document.createElement("div");
expenseInfo.classList.add("expense-info");

//Cria o nome da despesa
const expenseName = document.createElement("strong");
expenseName.textContent = newExpense.expense;

//Cria a categoria da despesa
const expenseCategory = document.createElement("span");
expenseCategory.textContent = newExpense.category_name;

//Adiciona nome e categoria na div das informações do gasto
expenseInfo.append(expenseName, expenseCategory);

//Cria o valor do gasto
const expenseAmount = document.createElement("span");
expenseAmount.classList.add("expense-amount");
expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`;

//Criando o icone de remover gasto
const removeIcon = document.createElement("img");
removeIcon.classList.add("remove-icon");
removeIcon.setAttribute("src", "img/remove.svg");
removeIcon.setAttribute("alt", "Remover");

//Adiciona as informações do gasto ao elemento li
expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

//Adiciona o item na lista de gastos
expenseList.append(expenseItem);

//Atualiza os totais de gastos
updateTotals();
  }catch(error){
    alert("Erro ao adicionar gasto: " + error.message);
    console.log(error.message);
  }
}

//Atualiza os totais de gastos
function updateTotals() {
try{
const items = expenseList.children;

expenseQuantity.textContent = `${items.length} ${items.length >1 ? "despesas" : "despesa"}`;

let total = 0;
//Percorre cada item da lista e soma ao final o valor do gasto
for(let item = 0; item < items.length; item++){
  const itemAmount = items[item].querySelector(".expense-amount")

  // Remove caracteres não numéricos e substitui vírgula por ponto para conversão correta
  let value = itemAmount.textContent
    .replace(/[^0-9,]/g, '')
    .replace(',', '.');

  // Convertendo o valor para float
  value = parseFloat(value);
  
  // Verifica se o valor é um número válido antes de somar
  if (isNaN(value)) {
    alert("Não foi possível calcular o total");
    return;
  }

  total += value;
}

expenseTotal.textContent = formatCurrencyBRL(total);
}catch(error){
  console.log(error)
  alert("Não foi possível atualizar os totais de despesas");
}
}

//Evento de clique para remover um gasto
expenseList.addEventListener("click", (event) => {
  // Verifica se o elemento clicado é o ícone de remover
  if(event.target.classList.contains("remove-icon")) {
    const item = event.target.closest(".expense");
    item.remove();
    updateTotals();
  }
});

function formClear() {
  // Limpa os campos do formulário
  expense.value = "";
  category.value = "";
  amount.value = "";

  expense.focus();
}