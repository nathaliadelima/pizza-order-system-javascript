function clientePedido(sabor) {
  alert("Você escolheu: " + sabor);
}

function numeroPedido() {
  document.getElementById("pizza1").addEventListener("click", function () {
    clientePedido("Pizza de calabresa");
  });

  document.getElementById("pizza2").addEventListener("click", function () {
    clientePedido("Pizza de quatro queijos");
  });

  document.getElementById("pizza3").addEventListener("click", function () {
    clientePedido("Pizza de frango com catupiry");
  });

  document.getElementById("pizza4").addEventListener("click", function () {
    clientePedido("Pizza de brigadeiro");
  });
}

numeroPedido();
