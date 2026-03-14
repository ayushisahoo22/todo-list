let input_area=document.getElementById("entry");
let btn=document.getElementById("add");
let task_list=document.getElementById("lists");
let p=document.getElementById("nothing");
let completed=document.getElementById("c");
let completeCount=0;
let remainingCount=0;
let remaining=document.getElementById("r");
let totalCount=task_list.children.length;
let total=document.getElementById("t");

const button_click=()=>{
    if(input_area.value.trim()===""){
        p.textContent="Input Valid Tasks!!!"
    }else{
        p.textContent="";
        let L=document.createElement("li");     
        totalCount++;   
        total.textContent=`Total:${totalCount}`;
        let checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.addEventListener("change",()=>{
            if(checkbox.checked){
                completeCount++;
                textArea.classList.add("completed-task");
            }else{
                completeCount--;
                textArea.classList.remove("completed-task");
            }
            remainingCount=totalCount-completeCount;
            completed.textContent=`Completed:${completeCount}`;
            remaining.textContent=`Remaining:${remainingCount}`;
        })
        let del=document.createElement("button");
        del.textContent="Delete";
        del.type="button";
        del.classList.add("del-btn");
        del.addEventListener("click",()=>{
            L.remove()
            totalCount--;
            if(checkbox.checked){
                completeCount--;
            }
            remainingCount=totalCount-completeCount;
            total.textContent=`Total:${totalCount}`;
            completed.textContent=`Completed:${completeCount}`;
            remaining.textContent=`Remaining:${remainingCount}`;
        });
        let textArea=document.createElement("span");
        textArea.textContent=input_area.value;
        textArea.classList.add("list-text");
        L.append(checkbox);
        L.append(textArea);
        L.append(del);
        task_list.append(L);
        input_area.value="";
    }
}

input_area.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        button_click();
    }
});
btn.addEventListener("click",button_click);
