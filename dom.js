 const input=document.body.querySelector("#taskinput");
const addbtn=document.body.querySelector("#btnadd");
const tasklist=document.body.querySelector("#tasklist");
 addbtn.addEventListener("click",()=>{
    const tasktext =input.value; 
    if(tasktext===""){
        alert("Veuillez entrer une tache!");
        return;
    }

 const li=document.createElement("li");
li.textContent=tasktext;
 const donebtn=document.createElement("button");
donebtn.textcontent="✓";
 donebtn.addEventListener("click",()=>{
    li.classList.toggle("done");
});
 li.appendChild(donebtn);
 tasklist.appendChild(li);
input.value="";
});