<<<<<<< HEAD
// ===============================
// Admin Login Check
// ===============================
const token = localStorage.getItem("adminToken");

if (!token) {
    alert("Please Login First");
    window.location.href = "admin-login.html";
}

let editId = null;
let allCourses = [];

// ===============================
// Load Courses
// ===============================
async function loadCourses() {

    try {

        const response = await fetch("/api/admin/courses");
        const data = await response.json();

        if (!data.success) {
            alert(data.message);
            return;
        }

        allCourses = data.courses;

        const table = document.getElementById("courseTable");
        table.innerHTML = "";

        data.courses.forEach(course => {

            table.innerHTML += `
                <tr>
                    <td>${course.name}</td>
                    <td>${course.teacher}</td>
                    <td>${course.credits}</td>

                    <td>

                        <button class="edit-btn"
                        onclick="editCourse('${course._id}')">
                        Edit
                        </button>

                        <button class="delete-btn"
                        onclick="deleteCourse('${course._id}')">
                        Delete
                        </button>

                    </td>
                </tr>
            `;

        });

    } catch (err) {

        console.log(err);
        alert("Failed to load courses.");

    }

}

// ===============================
// Add / Update Course
// ===============================
document.getElementById("courseForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const course = {

        name: document.getElementById("name").value,
        teacher: document.getElementById("teacher").value,
        credits: document.getElementById("credits").value,
        description: document.getElementById("description").value

    };

    try {

        let response;

        if (editId) {

            response = await fetch("/api/admin/courses/" + editId, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(course)

            });

        } else {

            response = await fetch("/api/admin/courses", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(course)

            });

        }

        const data = await response.json();

        alert(data.message);

        editId = null;

        document.getElementById("courseForm").reset();

        loadCourses();

    } catch (err) {

        console.log(err);

    }

});

// ===============================
// Edit Course
// ===============================
function editCourse(id) {

    const course = allCourses.find(c => c._id === id);

    if (!course) return;

    document.getElementById("name").value = course.name;
    document.getElementById("teacher").value = course.teacher;
    document.getElementById("credits").value = course.credits;
    document.getElementById("description").value = course.description;

    editId = id;

}

// ===============================
// Delete Course
// ===============================
async function deleteCourse(id) {

    if (!confirm("Delete this course?")) return;

    try {

        const response = await fetch("/api/admin/courses/" + id, {

            method: "DELETE"

        });

        const data = await response.json();

        alert(data.message);

        loadCourses();

    } catch (err) {

        console.log(err);

    }

}

// ===============================
=======
// ===============================
// Admin Login Check
// ===============================
const token = localStorage.getItem("adminToken");

if (!token) {
    alert("Please Login First");
    window.location.href = "admin-login.html";
}

let editId = null;
let allCourses = [];

// ===============================
// Load Courses
// ===============================
async function loadCourses() {

    try {

        const response = await fetch("/api/admin/courses");
        const data = await response.json();

        if (!data.success) {
            alert(data.message);
            return;
        }

        allCourses = data.courses;

        const table = document.getElementById("courseTable");
        table.innerHTML = "";

        data.courses.forEach(course => {

            table.innerHTML += `
                <tr>
                    <td>${course.name}</td>
                    <td>${course.teacher}</td>
                    <td>${course.credits}</td>

                    <td>

                        <button class="edit-btn"
                        onclick="editCourse('${course._id}')">
                        Edit
                        </button>

                        <button class="delete-btn"
                        onclick="deleteCourse('${course._id}')">
                        Delete
                        </button>

                    </td>
                </tr>
            `;

        });

    } catch (err) {

        console.log(err);
        alert("Failed to load courses.");

    }

}

// ===============================
// Add / Update Course
// ===============================
document.getElementById("courseForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const course = {

        name: document.getElementById("name").value,
        teacher: document.getElementById("teacher").value,
        credits: document.getElementById("credits").value,
        description: document.getElementById("description").value

    };

    try {

        let response;

        if (editId) {

            response = await fetch("/api/admin/courses/" + editId, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(course)

            });

        } else {

            response = await fetch("/api/admin/courses", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(course)

            });

        }

        const data = await response.json();

        alert(data.message);

        editId = null;

        document.getElementById("courseForm").reset();

        loadCourses();

    } catch (err) {

        console.log(err);

    }

});

// ===============================
// Edit Course
// ===============================
function editCourse(id) {

    const course = allCourses.find(c => c._id === id);

    if (!course) return;

    document.getElementById("name").value = course.name;
    document.getElementById("teacher").value = course.teacher;
    document.getElementById("credits").value = course.credits;
    document.getElementById("description").value = course.description;

    editId = id;

}

// ===============================
// Delete Course
// ===============================
async function deleteCourse(id) {

    if (!confirm("Delete this course?")) return;

    try {

        const response = await fetch("/api/admin/courses/" + id, {

            method: "DELETE"

        });

        const data = await response.json();

        alert(data.message);

        loadCourses();

    } catch (err) {

        console.log(err);

    }

}

// ===============================
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
loadCourses();