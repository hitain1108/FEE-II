(function(){
    const todos=[];
    const todocontainer=document.getElementById("todo");
    todocontainer.classList.add("container");

    const inputtask=document.createElement("input");
    inputtask.placeholder="Enter task...";
    inputtask.type="text";
    inputtask.classList.add("task-input");

    const addbtn=document.createElement("button");
    addbtn.textContent="Add";
    addbtn.classList.add("add-btn");

    const inputrow=document.createElement("div");
    inputrow.classList.add("input-row");
    inputrow.append(inputtask,addbtn);

    const todolist=document.createElement("div");
    todolist.classList.add("todo-list");

    todocontainer.append(inputrow,todolist);

    function renderTask(task){
        const todoitem=document.createElement("div");
        todoitem.classList.add("todo-item");

        const p=document.createElement("p");
        p.textContent=task;
        p.classList.add("todo-text");

        const deletebtn=document.createElement("button");
        deletebtn.textContent="Delete";
        deletebtn.classList.add("delete-btn");

        const editbtn=document.createElement("button");
        editbtn.textContent="Edit";
        editbtn.classList.add("edit-btn");

        editbtn.addEventListener("click",function(){
            const editinput=document.createElement("input");
            editinput.classList.add("edit-input");
            const savebtn=document.createElement("button");
            savebtn.textContent="Save";
            savebtn.classList.add("save-btn");
            todoitem.prepend(editinput,savebtn);
            editinput.value=task;
            editinput.focus();
            savebtn.addEventListener("click",function(){
                const updatedtask=editinput.value;
                if(!updatedtask){
                    return;
                }
                p.textContent=updatedtask;
                const index=todos.indexOf(task);
                todos[index]=updatedtask;
                task=updatedtask;
                editinput.remove();
                savebtn.remove();
            });
        });

        deletebtn.addEventListener("click",function(){
            todoitem.classList.add("removing");
            todoitem.addEventListener("animationend",function(){
                todoitem.remove();
                const index=todos.indexOf(task);
                todos.splice(index,1);
            });
        });

        todoitem.append(p,editbtn,deletebtn);
        todolist.prepend(todoitem);
    }

    function addtodo(){
        const task=inputtask.value.trim();
        if(!task){
            return;
        }
        todos.unshift(task);
        renderTask(task);
        inputtask.value="";
        inputtask.focus();
    }

    addbtn.addEventListener("click",addtodo);
    inputtask.addEventListener("keydown",function(e){
        if(e.key==="Enter"){
            addtodo();
        }
    });
})()