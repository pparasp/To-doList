document.addEventListener(`DOMContentLoaded`,() =>{

    const todoInput=document.getElementById("todo-input");
    const addTaskBtn=document.getElementById("add-task-btn");
    const TodoList=document.getElementById("todo-list");

    let tasks=JSON.parse(localStorage.getItem(`tasks`))||[];
    tasks.forEach(task =>rendertask(task));


    addTaskBtn.addEventListener(`click`,() =>{

        const text=todoInput.value.trim();
        if(text==="") return;

        const taskEntered={
            newText:text,
            id:Date.now(),
            completed:false,
        }
        tasks.push(taskEntered);
        savepoint();
        rendertask(tasks)
        todoInput.value="";
        
       
})

function rendertask(task){
    const li=document.createElement(`li`);
    li.setAttribute("data-id",task.id);
    li.innerHTML=`<span>${task.newText}</span>
    <button>Delete</button>    `
    TodoList.appendChild(li);

    li.addEventListener(`click`,(e)=>{
        if(e.target.tagName==='BUTTON') return;
        li.classList.toggle('completed')
        savepoint();
    })

    li.querySelector("button").addEventListener(`click`,(e) =>{
        e.stopPropagation();
        tasks=tasks.filter((t) =>t.id!==task.id)
        li.remove();
        savepoint();
    })
}

function savepoint(){
    localStorage.setItem(`tasks`,JSON.stringify(tasks))
}
    
        

})