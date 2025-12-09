const inputField = document.querySelector(".input-field input");
const todoLists = document.querySelector(".todoList");
const pendingNum = document.querySelector(".pending-no");
const clearButton = document.querySelector(".clear-button");

inputField.addEventListener("keyup", (e) => {
    let inputVal = inputField.value.trim();

    if (e.key === "Enter" && inputVal.length > 0) {

        let liTag = `
        <li class="list pending" onclick="handleStatus(this)">
            <input type="checkbox">
            <span class="task">${inputVal}</span>
            <i class="uil uil-trash" onclick="deleteTask(this, event)"></i>
        </li>`;

        todoLists.insertAdjacentHTML("beforeend", liTag);
        inputField.value = "";
        allTask();
    }
});

const handleStatus = (li) => {
    const checkbox = li.querySelector("input");
    checkbox.checked = !checkbox.checked;
    li.classList.toggle("pending");
    allTask();
};

const deleteTask = (icon, event) => {
    event.stopPropagation();      // stop li click
    icon.parentElement.remove();
    allTask();
};

const allTask = () => {
    let pendingTasks = document.querySelectorAll(".pending");

    pendingNum.textContent = pendingTasks.length === 0 ? " no " : pendingTasks.length + " ";

    let allList = document.querySelectorAll(".list");

    if (allList.length > 0) {
        todoLists.style.marginTop = "20px";
        clearButton.style.pointerEvents = "auto";
        return;
    }

    todoLists.style.marginTop = "0px";
    clearButton.style.pointerEvents = "none";
};

clearButton.addEventListener("click", () => {
    todoLists.innerHTML = "";
    allTask();
});
