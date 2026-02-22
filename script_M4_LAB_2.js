let employees = [
    [12345678, "Krish SOni", 1234, "mark@company.com", "Engineering"],
    [23456789, "Isha Soni", 2345, "sarah@company.com", "Marketing"],
    [34567890, "Mukesh Soni", 3456, "james@company.com", "Administrative"],
    [45678901, "Emily Davis", 4567, "emily@company.com", "Executive"],
    [56789012, "Daniel King", 5678, "daniel@company.com", "Sales"]
];


if (localStorage.getItem("employees")) {
    employees = JSON.parse(localStorage.getItem("employees"));
}


const form = document.getElementById("addForm");
const empTable = document.getElementById("employees");
const empCount = document.getElementById("empCount");


document.addEventListener("DOMContentLoaded", buildGrid);


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById("id").value;
    const name = document.getElementById("name").value;
    const extension = document.getElementById("extension").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;

    const newEmployee = [id, name, extension, email, department];

    employees.push(newEmployee);

    buildGrid();

    form.reset();
    document.getElementById("id").focus();
});


empTable.addEventListener('click', (e) => {

    if (e.target.tagName === "BUTTON") {

        if (confirm("Are you sure you want to delete this employee?")) {

            let rowIndex = e.target.parentNode.parentNode.rowIndex - 1;

            employees.splice(rowIndex, 1);

            buildGrid();
        }
    }
});


function buildGrid() {

   
    let oldTbody = empTable.getElementsByTagName("tbody")[0];
    if (oldTbody) {
        empTable.removeChild(oldTbody);
    }

   
    let tbody = document.createElement("tbody");

   
    employees.forEach((employee, index) => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee[0]}</td>
            <td>${employee[1]}</td>
            <td>${employee[2]}</td>
            <td>${employee[3]}</td>
            <td>${employee[4]}</td>
            <td><button class="btn btn-danger btn-sm">X</button></td>
        `;

        tbody.appendChild(row);
    });

    
    empTable.appendChild(tbody);

    
    empCount.textContent = employees.length;

    
    localStorage.setItem("employees", JSON.stringify(employees));
}
