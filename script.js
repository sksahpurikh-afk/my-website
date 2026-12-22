function updateclock(){
    const now=new Date();
    document.getElementById("clock").textContent=now.toLocaleTimeString();
}
setInterval(updateclock,1000);
updateclock();
document.getElementById("themeBtn").addEventListener("click",()=>{
document.body.classlist.toggle("light");
});
const taskinput=document.getElementById("taskinput");
const addBtn=document.getElementById("addBtn");
const tasklist=document.getElementById("tasklist");

function addtask(){
    const text=taskinput.value.trim();
    if(text==="")return;

    const li=document.createElement("li");
    li.innerHTML=`<span>${text}</span><button class="del-btn>delete</button>`;
    li.querySelector(".del-btn").addEventListener("click",()=>li.remove());
    TextTracklist.appendchild(li);
    taskinput.value="";
}
addBtn.addEventListener("click",addtask);
taskinput.addEventListener("keypress",(e)=>{
    if(e.key==="Enter")addtask();

});