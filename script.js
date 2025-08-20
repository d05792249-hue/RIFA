// script.js

const gradeEl = document.getElementById("grade");
const qtdSelecionadosEl = document.getElementById("qtdSelecionados");
const valorTotalEl = document.getElementById("valorTotal");
const btnPagamento = document.getElementById("btnPagamento");

let numeros = [];
let selecionados = [];

// Valor do número
const VALOR_NUMERO = 3.5;

// URL do backend
const BACKEND_URL = "https://rifa-terceir-o-backend.onrender.com";

// Função para carregar os números do backend
async function carregarNumeros() {
  try {
    const res = await fetch(`${BACKEND_URL}/numeros`);
    numeros = await res.json();
    renderizarGrade();
  } catch (err) {
    console.error("Erro ao carregar números:", err);
    gradeEl.innerHTML = "<p>Não foi possível carregar os números. Tente novamente mais tarde.</p>";
  }
}

// Função para renderizar os números
function renderizarGrade() {
  gradeEl.innerHTML = "";
  numeros.forEach((n) => {
    const numEl = document.createElement("div");
    numEl.classList.add("numero");
    numEl.textContent = n.numero;

    // Define cor inicial
    if (n.status === "vendido") {
      numEl.style.backgroundColor = "red";
      numEl.style.color = "white";
    } else {
      numEl.style.backgroundColor = "green";
      numEl.style.color = "white";
      numEl.style.cursor = "pointer";

      // Seleção do número
      numEl.addEventListener("click", () => {
        if (selecionados.includes(n.numero)) {
          // Deselecionar
          selecionados = selecionados.filter(x => x !== n.numero);
          numEl.style.backgroundColor = "green";
        } else {
          // Selecionar
          selecionados.push(n.numero);
          numEl.style.backgroundColor = "blue";
        }
        atualizarTotais();
      });
    }

    gradeEl.appendChild(numEl);
  });
}

// Atualiza totais na interface
function atualizarTotais() {
  qtdSelecionadosEl.textContent = selecionados.length;
  valorTotalEl.textContent = `R$ ${(selecionados.length * VALOR_NUMERO).toFixed(2)}`;
}

// Botão de pagamento
btnPagamento.addEventListener("click", () => {
  if (selecionados.length === 0) {
    alert("Selecione pelo menos um número!");
    return;
  }

  // Salvar selecionados temporariamente no sessionStorage para pegar na página de pagamento
  sessionStorage.setItem("numerosSelecionados", JSON.stringify(selecionados));
  sessionStorage.setItem("valorTotal", (selecionados.length * VALOR_NUMERO).toFixed(2));

  // Redirecionar para página de pagamento
  window.location.href = "pagamento.html";
});

// Inicializa
carregarNumeros();
