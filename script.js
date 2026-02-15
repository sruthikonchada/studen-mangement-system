let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;
    const index = document.getElementById("index").value;

    if (index === "") {
        students.push({ name, age, course });
    } else {
        students[index] = { name, age, course };
        document.getElementById("index").value = "";
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    displayStudents();
});

function displayStudents() {
    table.innerHTML = "";

    students.forEach((student, i) => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.course}</td>
                <td>
                    <button class="action-btn" onclick="editStudent(${i})">Edit</button>
                    <button class="action-btn" onclick="deleteStudent(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editStudent(index) {
    document.getElementById("name").value = students[index].name;
    document.getElementById("age").value = students[index].age;
    document.getElementById("course").value = students[index].course;
    document.getElementById("index").value = index;
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

displayStudents();
