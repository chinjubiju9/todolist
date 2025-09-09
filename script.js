function addTask()
{
    task=taskInput.value
    console.log(task);
    if(task=="")

        {
            alert("pls fil it")
        }
    else{
        let li=document.createElement('li')
        li.innerHTML=`
        <div class="flex justify-evenly items-center mt-6 ">
         <img src="https://tse4.mm.bing.net/th/id/OIP.htmQirPqa0L53CjsKrLFxgHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3" width=20px>
        ${task}
        <button type="button" onclick="editTask(this)"><img src="https://tse1.mm.bing.net/th/id/OIP.qUvZYku6SjpeNMnlP1ovgwHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3" width="40px"></button>
        <button type="button" onclick="deleteTask(this)"><img src="https://tse1.mm.bing.net/th/id/OIP.NCOtHJMMF9fe2GH-b2p8IwHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3" width="40px"></button>
        </div>
       `
        taskList.appendChild(li)
        taskInput.value=" "
    }
}
function editTask(button)
{
    console.log(button);
    li=button.parentNode
    console.log(li);
    console.log(li.childNodes[2]);
    currentText=li.childNodes[2].textContent
    console.log(currentText);
    newText= prompt("enter "+currentText)
    if(newText) 
    {
        li.childNodes[2].textContent=newText
    }
}

function deleteTask(button)
{
    console.log(button);
    console.log(button.closest("li"));
    let li=button.closest("li")
    li.remove()
    
    
}