<<<<<<< HEAD
// Check Login
if (!localStorage.getItem("adminToken")) {
    alert("Please Login First");
    window.location.href = "admin-login.html";
}

document.getElementById("settingsForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = localStorage.getItem("adminEmail");

    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {
        alert("New Password and Confirm Password do not match.");
        return;
    }

    try {

        const response = await fetch("/api/admin/change-password", {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                currentPassword,
                newPassword
            })

        });

        const data = await response.json();

        alert(data.message);

        if (data.success) {
            document.getElementById("settingsForm").reset();
        }

    } catch (err) {

        console.log(err);

        alert("Server Error");

    }

});

function logoutAdmin(){

    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");

    window.location.href="admin-login.html";

=======
// Check Login
if (!localStorage.getItem("adminToken")) {
    alert("Please Login First");
    window.location.href = "admin-login.html";
}

document.getElementById("settingsForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = localStorage.getItem("adminEmail");

    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {
        alert("New Password and Confirm Password do not match.");
        return;
    }

    try {

        const response = await fetch("/api/admin/change-password", {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                currentPassword,
                newPassword
            })

        });

        const data = await response.json();

        alert(data.message);

        if (data.success) {
            document.getElementById("settingsForm").reset();
        }

    } catch (err) {

        console.log(err);

        alert("Server Error");

    }

});

function logoutAdmin(){

    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");

    window.location.href="admin-login.html";

>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
}