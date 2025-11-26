let todoArray=[
  { task: "Wake up & get ready", time: "6:30 AM" },
  { task: "Study important subject", time: "7:00 AM" },
  { task: "Attend classes", time: "10:00 AM" },
  { task: "Lunch break", time: "1:00 PM" },
  { task: "Complete assignments", time: "3:00 PM" },
]
function display(){
    let trs="";
    for(let ind in todoArray){
        trs+=`
            <tr>
                <td>${todoArray[ind].task}</td>
                <td>${todoArray[ind].time}</td>
                <td>
                    <button onclick="deleteTask(${ind});">Delete</button>
                </td>
            </tr>
        `
    }
    let table=`
        <table border="1px">
            ${trs}
        </table>
    `
    // console.log(table)
    let refElem=document.getElementById("ref");
    refElem.innerHTML=table;
}


display();


function deleteTask(i){
    let res=confirm("want to  delete???");
    if(res==true){
        todoArray.splice(i,1);
        display();
    }
}


function addTask(e){
    e.preventDefault();
    let allForms=document.forms;
    let myForm=allForms.addForm;
    let taskTextBoxElem=myForm.taskTextBox;
    let timeTextBoxElem = myForm.timeTextBox;
    let obj={
        task: taskTextBoxElem.value,
        time: timeTextBoxElem.value
    }


    todoArray.push(obj);
    display();
}
