const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){

    if(inputBox.value.trim()===""){
        alert("Please enter a task.");
        return;
    }

    let li=document.createElement("li");

    let text=document.createElement("span");
    text.innerHTML=inputBox.value;

    let icons=document.createElement("div");
    icons.className="icons";

    let check=document.createElement("i");
    check.className="fa-regular fa-circle";

    let del=document.createElement("i");
    del.className="fa-solid fa-trash";

    icons.appendChild(check);
    icons.appendChild(del);

    li.appendChild(text);
    li.appendChild(icons);

    listContainer.appendChild(li);

    inputBox.value="";

    check.addEventListener("click",function(){

        li.classList.toggle("checked");

        if(li.classList.contains("checked")){
            check.classList.remove("fa-circle");
            check.classList.add("fa-circle-check");
        }
        else{
            check.classList.remove("fa-circle-check");
            check.classList.add("fa-circle");
        }

    });

    del.addEventListener("click",function(){
        li.remove();
    });

}

inputBox.addEventListener("keypress",function(e){

    if(e.key==="Enter"){
        addTask();
    }

});