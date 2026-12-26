<<<<<<< HEAD
// ===============================
// Admin Login Check
// ===============================

const token = localStorage.getItem("adminToken");

if (!token) {

    alert("Please Login First");

    window.location.href = "admin-login.html";

}


// ===============================
// Load Dashboard Data
// ===============================

async function loadDashboard() {

    try {


        // Total Users
        const userRes = await fetch("/api/admin/users/count", {

            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }

        });


        const userData = await userRes.json();


        if (userData.success) {

            document.getElementById("users").innerText =
                userData.totalUsers;

        } 
        else {

            document.getElementById("users").innerText = 0;

        }



        // Total Courses
        const courseRes = await fetch("/api/admin/courses/count", {

            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }

        });


        const courseData = await courseRes.json();



        if (courseData.success) {

            document.getElementById("courses").innerText =
                courseData.totalCourses;

        }
        else {

            document.getElementById("courses").innerText = 0;

        }




        // Total Messages
        const messageRes = await fetch("/api/admin/messages/count", {

            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }

        });


        const messageData = await messageRes.json();



        if (messageData.success) {

            document.getElementById("messages").innerText =
                messageData.totalMessages;

        }
        else {

            document.getElementById("messages").innerText = 0;

        }



    } catch(error) {


        console.error("Dashboard Error:", error);


        document.getElementById("users").innerText = 0;

        document.getElementById("courses").innerText = 0;

        document.getElementById("messages").innerText = 0;


    }

}



// ===============================
// Logout
// ===============================

function logoutAdmin() {


    localStorage.removeItem("adminToken");


    alert("Logged Out Successfully");


    window.location.href = "admin-login.html";


}



// ===============================
// Start Dashboard
// ===============================

loadDashboard();
=======
// ===============================
// Admin Login Check
// ===============================

const token = localStorage.getItem("adminToken");

if (!token) {

    alert("Please Login First");

    window.location.href = "admin-login.html";

}


// ===============================
// Load Dashboard Data
// ===============================

async function loadDashboard() {

    try {


        // Total Users
        const userRes = await fetch("/api/admin/users/count", {

            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }

        });


        const userData = await userRes.json();


        if (userData.success) {

            document.getElementById("users").innerText =
                userData.totalUsers;

        } 
        else {

            document.getElementById("users").innerText = 0;

        }



        // Total Courses
        const courseRes = await fetch("/api/admin/courses/count", {

            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }

        });


        const courseData = await courseRes.json();



        if (courseData.success) {

            document.getElementById("courses").innerText =
                courseData.totalCourses;

        }
        else {

            document.getElementById("courses").innerText = 0;

        }




        // Total Messages
        const messageRes = await fetch("/api/admin/messages/count", {

            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }

        });


        const messageData = await messageRes.json();



        if (messageData.success) {

            document.getElementById("messages").innerText =
                messageData.totalMessages;

        }
        else {

            document.getElementById("messages").innerText = 0;

        }



    } catch(error) {


        console.error("Dashboard Error:", error);


        document.getElementById("users").innerText = 0;

        document.getElementById("courses").innerText = 0;

        document.getElementById("messages").innerText = 0;


    }

}



// ===============================
// Logout
// ===============================

function logoutAdmin() {


    localStorage.removeItem("adminToken");


    alert("Logged Out Successfully");


    window.location.href = "admin-login.html";


}



// ===============================
// Start Dashboard
// ===============================

loadDashboard();
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
