<<<<<<< HEAD
// ===================================
// Check Admin Login
// ===================================
if (!localStorage.getItem("adminToken")) {
    alert("Please Login First");
    window.location.href = "admin-login.html";
}

// ===================================
// Load Messages
// ===================================
async function loadMessages() {

    try {

        const response = await fetch("/api/admin/messages");

        const data = await response.json();

        const table = document.getElementById("messageTable");

        table.innerHTML = "";

        data.messages.forEach((message, index) => {

            table.innerHTML += `
                <tr>

                    <td>${message.name}</td>

                    <td>${message.email}</td>

                    <td class="message">
                        ${message.message}
                    </td>

                    <td>

                        <button
                        class="delete-btn"
                        onclick="deleteMessage('${message._id}')">

                        Delete

                        </button>

                    </td>

                </tr>
            `;

        });

    } catch (err) {

        console.log(err);

    }

}

// ===================================
// Delete Message
// ===================================
async function deleteMessage(id) {

    if (!confirm("Delete this message?")) return;

    try {

        const response = await fetch("/api/admin/messages/" + id, {

            method: "DELETE"

        });

        const data = await response.json();

        alert(data.message);

        loadMessages();

    } catch (err) {

        console.log(err);

    }

}

// ===================================
=======
// ===================================
// Check Admin Login
// ===================================
if (!localStorage.getItem("adminToken")) {
    alert("Please Login First");
    window.location.href = "admin-login.html";
}

// ===================================
// Load Messages
// ===================================
async function loadMessages() {

    try {

        const response = await fetch("/api/admin/messages");

        const data = await response.json();

        const table = document.getElementById("messageTable");

        table.innerHTML = "";

        data.messages.forEach((message, index) => {

            table.innerHTML += `
                <tr>

                    <td>${message.name}</td>

                    <td>${message.email}</td>

                    <td class="message">
                        ${message.message}
                    </td>

                    <td>

                        <button
                        class="delete-btn"
                        onclick="deleteMessage('${message._id}')">

                        Delete

                        </button>

                    </td>

                </tr>
            `;

        });

    } catch (err) {

        console.log(err);

    }

}

// ===================================
// Delete Message
// ===================================
async function deleteMessage(id) {

    if (!confirm("Delete this message?")) return;

    try {

        const response = await fetch("/api/admin/messages/" + id, {

            method: "DELETE"

        });

        const data = await response.json();

        alert(data.message);

        loadMessages();

    } catch (err) {

        console.log(err);

    }

}

// ===================================
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
loadMessages();