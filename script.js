function adicionarTarefa() {
    const input = document.getElementById("tarefa");
    const texto = input.value.trim();
  
    if (texto === "") {
      alert("Digite uma tarefa!");
      return;
    }
  
    // Criar item da lista
    const li = document.createElement("li");
  
    // Texto da tarefa
    const span = document.createElement("span");
    span.textContent = texto;
  
    // Botão remover
    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "X";
    botaoRemover.classList.add("remove");
  
    botaoRemover.onclick = function () {
      li.remove();
    };
  
    // Marcar tarefa como concluída
    span.onclick = function () {
      span.classList.toggle("concluida");
    };
  
    li.appendChild(span);
    li.appendChild(botaoRemover);
  
    document.getElementById("lista").appendChild(li);
  
    // Limpar input
    input.value = "";
  }