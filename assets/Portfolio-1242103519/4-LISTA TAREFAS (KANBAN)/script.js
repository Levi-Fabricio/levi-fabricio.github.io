const listas = [...document.querySelectorAll(".task-list")];

function moverTarefa(task, list) {
    list.querySelector(".task-container").appendChild(task);
    task.style.backgroundColor = list.dataset.color;
    task.querySelector("select").value = list.id;
}

function addTask() {
    const taskInput = document.getElementById("taskInput")
    const taskText = taskInput.value.trim()

    if (taskText) {
        const task = document.createElement("div")
        task.className = "task"
        task.textContent = taskText
        task.draggable = true
        task.addEventListener("dragstart", dragStart)
        task.addEventListener("dragend", dragEnd)

        const destino = document.createElement("select");
        destino.setAttribute("aria-label", "Mover tarefa: " + taskText);
        listas.forEach(list => {
            destino.add(new Option(list.querySelector(".list-header").textContent, list.id));
        });
        destino.addEventListener("change", () => {
            moverTarefa(task, document.getElementById(destino.value));
            destino.focus();
        });
        task.appendChild(destino);
        moverTarefa(task, listas[0]);
        taskInput.value = ""
    }
}

function dragStart(event) {
    event.dataTransfer.setData("text", event.target.textContent);
    event.target.classList.add("dragging")
}

function dragEnd(event) {
    event.target.classList.remove("dragging")
}

listas.forEach(list => {
    list.addEventListener("dragover", event => {
        event.preventDefault()
    });

    list.addEventListener("drop", event => {
        event.preventDefault()
        const task = document.querySelector(".dragging")

        if (task) {
            moverTarefa(task, list);
        }
    });
});
