const inputTarefa = document.getElementById("tarefa");
const btnAdicionarTarefa = document.getElementById("btn-adicionar-tarefa");
const listaDeTarefas = document.getElementById("lista-tarefas");
let tarefas = localStorage.getItem("tarefas") || [];

btnAdicionarTarefa.addEventListener("click", (e) => {
    e.preventDefault();

    if (inputTarefa.value !== "") {
        criaNovaTarefa(inputTarefa.value, "tarefa-nova");
    }
});

if (tarefas.length > 0) {
    tarefas = tarefas.split(",");

    tarefas.forEach((tarefa) => {
        criaNovaTarefa(tarefa);
    });
}

function criaNovaTarefa(nomeTarefa, statusTarefa) {
    const novoItem = document.createElement("li");
    const novoSpan = document.createElement("span");
    const novoBotao = document.createElement("button");
    const novoIcone = document.createElement("i");

    novoItem.classList.add("tarefa-item");
    novoSpan.classList.add("tarefa-item__texto");
    novoBotao.classList.add("btn-remover-tarefa");
    novoIcone.classList.add("fa-solid");
    novoIcone.classList.add("fa-trash");

    novoSpan.textContent = nomeTarefa;

    novoItem.addEventListener("click", (e) => {
        e.target.classList.toggle("concluido");
    })

    novoBotao.addEventListener("click", (e) => {
        for(let i = 0; i< tarefas.length; i++) {
            if (tarefas[i] === e.target.parentElement.previousElementSibling.textContent) {
                tarefas.splice(i, 1);
            }
        }

        localStorage.setItem("tarefas", tarefas);
        
        e.target.parentElement.parentElement.remove();
    });

    if (statusTarefa) {
        tarefas.push(nomeTarefa);
        localStorage.setItem("tarefas", tarefas);
    }

    novoBotao.appendChild(novoIcone);
    novoItem.append(novoSpan, novoBotao);
    listaDeTarefas.appendChild(novoItem);

    inputTarefa.value = "";
}
