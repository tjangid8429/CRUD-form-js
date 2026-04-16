
// document.getElementById("subbtn").addEventListener("keypress",function(e){
//   if(e.key === "Enter"){
//     e.preventDefault();
//     this.saveData()
//   }
// })
let msg = document.getElementById("success-msg")
let editId = null;

function genrateId(){
  let id = parseInt(localStorage.getItem("idCounter")) || 0;
  id++;
  localStorage.setItem("idCounter",id);
  return id;
}

function saveData() {
  let name = document.getElementById("name").value;
  let gmail = document.getElementById("gmail").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;
  
  if (!name || !gmail || !subject || !message) {
    alert("Fill all the field");
    return; 
  }
  
  let allData = JSON.parse(localStorage.getItem("formData")) || [];
  
  if(editId){

    let oldData = allData.find(item => item.id===editId);
    
    if(oldData.name === name && 
      oldData.gmail === gmail && 
      oldData. subject === subject && 
      oldData.message === message){
      alert("No changes detected!");
      return;
    }

    allData = allData.map(item => {      
      if (item.id === editId){
        return{...item, name, gmail, subject, message};
      }
      return item;
    });
    editId = null;
    document.querySelector("button").innerText = "Submit";
    
    msg.style.display="block";
    msg.innerHTML = "Form Updated successfully!";
    setTimeout(() => {
      msg.style.display ="none";
    }, 2500);
  } else {
    let data = {
      id: genrateId(), 
      name: name,
      gmail: gmail,
      subject: subject,
      message: message
    };
    allData.push(data);
    
    msg.style.display="block";
    msg.innerHTML = "Form Submited successfully!";
    setTimeout(() => {
      msg.style.display ="none";
    }, 2500);
  }
  localStorage.setItem("formData", JSON.stringify(allData));
  document.querySelector("form").reset();
  
  showData(); 
  
}




function showData() {
  let table = document.querySelector("table");

  let rows = table.querySelectorAll("tr");
  rows.forEach((row, index) => {
    if (index !== 0) row.remove();
  });

  let allData = JSON.parse(localStorage.getItem("formData")) || [];

  allData.forEach((item, index) => {
    let row = table.insertRow();

    row.insertCell(0).innerText = index + 1;
    row.insertCell(1).innerText = item.name;
    row.insertCell(2).innerText = item.gmail;
    row.insertCell(3).innerText = item.subject;
    row.insertCell(4).innerText = item.message;
    
    let action = row.insertCell(5);
    action.innerHTML = `<button class="delete-btn" onclick="deleteData(${item.id})">Delete</button> 
                        <button class="edit-btn" onclick="editData(${item.id})">Edit</button>` ;
    
  });
}

window.onload = showData;


function deleteData(id) {
  if (confirm("Are you sure! You want to delet.")){
    let allData = JSON.parse(localStorage.getItem("formData")) || [];

    let updatedData = allData.filter(item => item.id !== id);

    localStorage.setItem("formData", JSON.stringify(updatedData));

    
    msg.style.display="block";
    msg.style.background="red";
    msg.innerHTML = "Form Deleted successfully!";
    setTimeout(() => {
      msg.style.display ="none";
    }, 2500);

    showData();
  }
} 

function editData(id){
    let allData = JSON.parse(localStorage.getItem("formData")) || [];
    let selectedData = allData.find(item => item.id == id);
    
    document.getElementById("name").value = selectedData.name;
    document.getElementById("gmail").value = selectedData.gmail;
    document.getElementById("subject").value = selectedData.subject;
    document.getElementById("message").value = selectedData.message;

    editId = id;
    document.querySelector("button").innerText = "Update";
}