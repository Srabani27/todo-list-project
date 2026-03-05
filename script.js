let count = 1;

function addTask(){

let task = document.getElementById("taskInput").value;
let reminder = document.getElementById("reminderInput").value;

if(task === ""){
alert("Please enter a task");
return;
}

let container = document.getElementById("taskContainer");

let row = document.createElement("div");
row.className = "row";

let reminderTime = new Date(reminder).getTime();
let currentTime = new Date().getTime();

let delay = reminderTime - currentTime;

if(delay > 0){
setTimeout(function(){
alert("Reminder: " + task);
}, delay);
}

row.innerHTML = `
<div>${count}</div>
<div class="task">${task}</div>
<div class="status" onclick="toggleStatus(this)">Pending</div>
<div class="reminder">${reminder}</div>
<div class="action">
<span class="edit" onclick="editTask(this)">✏️</span>
<span class="delete" onclick="removeTask(this)">🗑️</span>
</div>
`;

container.appendChild(row);

count++;

document.getElementById("taskInput").value = "";
document.getElementById("reminderInput").value = "";

}

function editTask(element){

let row = element.parentElement.parentElement;

let taskCell = row.children[1];
let statusCell = row.children[2];
let reminderCell = row.children[3];

let newTask = prompt("Edit Task:", taskCell.innerText);
let newStatus = prompt("Edit Status:", statusCell.innerText);
let newReminder = prompt("Edit Reminder:", reminderCell.innerText);

if(newTask){
taskCell.innerText = newTask;
}

if(newStatus){
statusCell.innerText = newStatus;
}

if(newReminder){

reminderCell.innerText = newReminder;

let reminderTime = new Date(newReminder).getTime();
let currentTime = new Date().getTime();

let delay = reminderTime - currentTime;

if(delay > 0){
setTimeout(function(){
alert("Reminder: " + taskCell.innerText);
}, delay);
}

}

}

function toggleStatus(element){

if(element.innerText === "Pending"){

element.innerText = "Completed";
element.style.color = "green";

element.parentElement.querySelector(".task").style.textDecoration="line-through";

}
else{

element.innerText = "Pending";
element.style.color = "black";

element.parentElement.querySelector(".task").style.textDecoration="none";

}

}

function removeTask(element){

let row = element.parentElement.parentElement;
row.remove();

}