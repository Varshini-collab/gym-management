let members = JSON.parse(localStorage.getItem("gymMembers")) || [];
let attendance = Number(localStorage.getItem("attendance")) || 0;
let chart;

// LOGIN

function login() {

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234") {

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        updateDashboard();

    } else {

        document.getElementById("loginError").innerHTML =
        "❌ Invalid Username or Password";

    }
}

// LOGOUT

function logout() {

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

}

// ADD MEMBER

function addMember() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let plan = document.getElementById("plan").value;
    let amount = document.getElementById("amount").value;

    if(name === "" || age === "" || amount === "") {

        alert("⚠ Fill all fields");
        return;

    }

    members.push({
        name,
        age,
        plan,
        amount
    });

    saveData();

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("amount").value = "";

    updateDashboard();

}

// SAVE DATA

function saveData() {

    localStorage.setItem(
        "gymMembers",
        JSON.stringify(members)
    );

    localStorage.setItem(
        "attendance",
        attendance
    );

}

// DISPLAY MEMBERS

function displayMembers() {

    let table =
    document.getElementById("memberTable");

    let search =
    document.getElementById("search")
    .value
    .toLowerCase();

    table.innerHTML = "";

    members.forEach((member,index)=>{

        if(
            member.name.toLowerCase()
            .includes(search)
        ){

            table.innerHTML += `

            <tr>

            <td>${member.name}</td>

            <td>${member.age}</td>

            <td>${member.plan}</td>

            <td>₹${member.amount}</td>

            <td>

            <button
            class="attBtn"
            onclick="markAttendance()">
            🔥 Attendance
            </button>

            <button
            onclick="editMember(${index})">
            ✏ Edit
            </button>

            <button
            class="deleteBtn"
            onclick="deleteMember(${index})">
            🗑 Delete
            </button>

            </td>

            </tr>

            `;
        }

    });

}

// DELETE

function deleteMember(index){

    let confirmDelete =
    confirm("Delete this member?");

    if(confirmDelete){

        members.splice(index,1);

        saveData();

        updateDashboard();

    }

}

// EDIT MEMBER

function editMember(index){

    let member = members[index];

    let newName =
    prompt("Edit Name", member.name);

    let newAge =
    prompt("Edit Age", member.age);

    let newPlan =
    prompt("Edit Plan", member.plan);

    let newAmount =
    prompt("Edit Amount", member.amount);

    if(newName){

        members[index] = {

            name:newName,
            age:newAge,
            plan:newPlan,
            amount:newAmount

        };

        saveData();

        updateDashboard();

    }

}

// ATTENDANCE

function markAttendance(){

    attendance++;

    saveData();

    updateDashboard();

    alert("✅ Attendance Marked");

}

// UPDATE DASHBOARD

function updateDashboard(){

    document.getElementById("totalMembers")
    .innerHTML = members.length;

    let revenue = 0;

    members.forEach(member=>{

        revenue += Number(member.amount);

    });

    document.getElementById("revenue")
    .innerHTML = "₹" + revenue;

    document.getElementById("attendanceCount")
    .innerHTML = attendance;

    displayMembers();

    createChart(revenue);

}

// CHART

function createChart(revenue){

    let ctx =
    document.getElementById("gymChart");

    if(chart){

        chart.destroy();

    }

    chart = new Chart(ctx,{

        type:"bar",

        data:{

            labels:[
                "👥 Members",
                "💰 Revenue",
                "🔥 Attendance"
            ],

            datasets:[{

                label:"Gym Analytics",

                data:[
                    members.length,
                    revenue,
                    attendance
                ],

                backgroundColor:[
                    "#ff6b6b",
                    "#4ecdc4",
                    "#ffd93d"
                ]

            }]

        },

        options:{
            responsive:true
        }

    });

}

// DARK MODE

function toggleDarkMode(){

    document.body.classList.toggle("dark");

}

// LOAD DATA

window.onload = function(){

    updateDashboard();

}