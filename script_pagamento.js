async function finalizarCompra() {
  const numerosSelecionados = getNumerosSelecionados(); // função no script.js
  const valorTotal = numerosSelecionados.length * 3.5;

  const res = await fetch("https://rifa-terceir-o-backend.onrender.com/create_payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numerosSelecionados, valorTotal })
  });

  const data = await res.json();
  document.getElementById("codigoPix").innerText = data.codigoPix;
}

document.getElementById("btnFinalizar").addEventListener("click", finalizarCompra);
