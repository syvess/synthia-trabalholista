const form = document.getElementById("form-tarefa");
    const input = document.getElementById("nova-tarefa");
    const lista = document.getElementById("lista-tarefas");

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const texto = input.value;
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = texto;

      const btnConcluir = document.createElement("button");
      btnConcluir.textContent = "Concluir";
      btnConcluir.onclick = () => {
        span.classList.toggle("concluida");
      };

      const btnExcluir = document.createElement("button");
      btnExcluir.textContent = "Excluir";
      btnExcluir.onclick = () => {
        lista.removeChild(li);
      };

      li.appendChild(span);
      li.appendChild(btnConcluir);
      li.appendChild(btnExcluir);

      lista.appendChild(li);
      input.value = "";
    });