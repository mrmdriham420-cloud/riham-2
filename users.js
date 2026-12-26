<<<<<<< HEAD
// ===================================
// Check Admin Login
// ===================================

const adminToken = localStorage.getItem("adminToken");

if (!adminToken) {

    alert("Please Login First");

    window.location.href = "admin-login.html";

}


// ===================================
// Load Users
// ===================================

async function loadUsers() {

    try {

        const response = await fetch("/api/admin/users", {
            headers: {
                "Authorization": "Bearer " + adminToken
            }
        });


        const data = await response.json();


        const table = document.getElementById("userTable");


        if (!table) {
            return;
        }


        table.innerHTML = "";


        if (!data.success || data.users.length === 0) {


            table.innerHTML = `
                <tr>
                    <td colspan="4">
                        No Users Found
                    </td>
                </tr>
            `;


            return;

        }



        data.users.forEach((user, index) => {


            table.innerHTML += `

                <tr>

                    <td>
                        ${index + 1}
                    </td>


                    <td>
                        ${user.name}
                    </td>


                    <td>
                        ${user.email}
                    </td>


                    <td>

                        <button 
                        class="delete-btn"
                        onclick="deleteUser('${user._id}')">

                            Delete

                        </button>


                    </td>


                </tr>

            `;


        });



    } catch(error) {


        console.log(error);

        alert("Failed to load users");


    }


}



// ===================================
// Delete User
// ===================================

async function deleteUser(id) {


    const confirmDelete = confirm(
        "Are you sure you want to delete this user?"
    );


    if (!confirmDelete) {

        return;

    }



    try {


        const response = await fetch(
            "/api/admin/users/" + id,
            {
                method:"DELETE",

                headers:{
                    "Authorization":
                    "Bearer " + adminToken
                }

            }
        );



        const data = await response.json();



        alert(data.message);



        loadUsers();



    } catch(error) {


        console.log(error);


        alert("Delete failed");


    }


}



// ===================================
// Logout Admin
// ===================================

function logoutAdmin(){


    localStorage.removeItem("adminToken");


    window.location.href =
    "admin-login.html";


}



// ===================================
// Page Load
// ===================================

document.addEventListener(
    "DOMContentLoaded",
    loadUsers
);
=======
// ===================================
// Check Admin Login
// ===================================

const adminToken = localStorage.getItem("adminToken");

if (!adminToken) {

    alert("Please Login First");

    window.location.href = "admin-login.html";

}


// ===================================
// Load Users
// ===================================

async function loadUsers() {

    try {

        const response = await fetch("/api/admin/users", {
            headers: {
                "Authorization": "Bearer " + adminToken
            }
        });


        const data = await response.json();


        const table = document.getElementById("userTable");


        if (!table) {
            return;
        }


        table.innerHTML = "";


        if (!data.success || data.users.length === 0) {


            table.innerHTML = `
                <tr>
                    <td colspan="4">
                        No Users Found
                    </td>
                </tr>
            `;


            return;

        }



        data.users.forEach((user, index) => {


            table.innerHTML += `

                <tr>

                    <td>
                        ${index + 1}
                    </td>


                    <td>
                        ${user.name}
                    </td>


                    <td>
                        ${user.email}
                    </td>


                    <td>

                        <button 
                        class="delete-btn"
                        onclick="deleteUser('${user._id}')">

                            Delete

                        </button>


                    </td>


                </tr>

            `;


        });



    } catch(error) {


        console.log(error);

        alert("Failed to load users");


    }


}



// ===================================
// Delete User
// ===================================

async function deleteUser(id) {


    const confirmDelete = confirm(
        "Are you sure you want to delete this user?"
    );


    if (!confirmDelete) {

        return;

    }



    try {


        const response = await fetch(
            "/api/admin/users/" + id,
            {
                method:"DELETE",

                headers:{
                    "Authorization":
                    "Bearer " + adminToken
                }

            }
        );



        const data = await response.json();



        alert(data.message);



        loadUsers();



    } catch(error) {


        console.log(error);


        alert("Delete failed");


    }


}



// ===================================
// Logout Admin
// ===================================

function logoutAdmin(){


    localStorage.removeItem("adminToken");


    window.location.href =
    "admin-login.html";


}



// ===================================
// Page Load
// ===================================

document.addEventListener(
    "DOMContentLoaded",
    loadUsers
);
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
