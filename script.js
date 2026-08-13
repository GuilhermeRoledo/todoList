            const input = document.getElementById("taskInput");
            const botao = document.getElementById("addBtn");
            const lista = document.getElementById("taskList");
            let tarefas = [];

            function limpaCampo(){
                input.value = ""
            };

            function salvarTarefas(){
                const salvaDados = JSON.stringify(tarefas);
                localStorage.setItem("itemTarefa", salvaDados);
            };

            function carregarTarefas() {
                const carregaDados = localStorage.getItem("itemTarefa");
                if (carregaDados) {
                    const dadosRetornados = JSON.parse(carregaDados);
                    tarefas = dadosRetornados;
                }
                renderizarTarefas();
            }

            carregarTarefas();   

            function renderizarTarefas(){
                lista.innerHTML = "";
                tarefas.forEach(function(tarefa, indice){
                    const item = document.createElement("li");
                    const nomeTarefa = document.createElement("span");
                    nomeTarefa.textContent = tarefa.nome;
                    
                    const excluiBtn = document.createElement("button");
                    excluiBtn.textContent = "Excluir";
                    excluiBtn.classList.add("btn", "btn-danger", "ml-auto");
                    
                    const checkBox = document.createElement("input");              
                    checkBox.setAttribute("type", "checkbox");
                    checkBox.checked = tarefa.conclusao;
                    if (checkBox.checked) {
                        nomeTarefa.classList.add("completed");
                    }
                    checkBox.addEventListener("change", function(){
                        tarefa.conclusao = checkBox.checked;
                        nomeTarefa.classList.toggle("completed", checkBox.checked);
                        salvarTarefas();
                    });

                    excluiBtn.addEventListener("click", function(){
                        tarefas.splice(indice, 1);
                        salvarTarefas();
                        renderizarTarefas();
                    });

                    item.classList.add("list-group-item", "d-flex", "align-items-center");
                    item.appendChild(checkBox);
                    item.appendChild(nomeTarefa);
                    item.appendChild(excluiBtn);
                    lista.appendChild(item);
                });
            };

            function adicionarTarefa(){
                const texto = input.value.trim();

                if (texto) {
                    const minhaTarefa = {
                        nome: texto,
                        conclusao: false
                    };               
                    tarefas.push(minhaTarefa);
                    salvarTarefas();
                    renderizarTarefas();
                };
                limpaCampo();
            };

            input.addEventListener("keydown", function(event){
                if(event.key === "Enter") {
                    adicionarTarefa()
                }
            });

            botao.addEventListener("click", adicionarTarefa);