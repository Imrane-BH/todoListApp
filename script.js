const input = document.getElementById("input");
const tasks = document.getElementById("tasks");
const add = document.getElementById("add");

add.addEventListener("click",function addTask() {
    const value = input.value;
    if(!value){
        alert("add a task please");
    }else{
    const li = document.createElement("li");
    li.classList.add("myTask");
    const check = document.createElement("span");
    check.classList.add('check');
    li.appendChild(check);
    const prg = document.createElement("p");
    prg.classList.add('p');
    prg.textContent = value;
    li.appendChild(prg);
    tasks.appendChild(li);
    check.addEventListener("click", () => {
        prg.style.textDecoration = 'line-through';
        check.style.display = 'none';
    });
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.classList.add("del");
    li.appendChild(del);
    del.addEventListener("click", () =>{
        li.remove()
    });
    input.value = '';
    }
});




