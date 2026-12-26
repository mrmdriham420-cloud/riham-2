<<<<<<< HEAD
console.log("✅ adminFrontend.js Loaded");


async function loginAdmin() {


    console.log("🔥 Login button clicked");


    const email =
    document.getElementById("email").value.trim();


    const password =
    document.getElementById("password").value.trim();



    if(!email || !password){

        alert("Please enter email and password");

        return;

    }



    try{


        const response = await fetch(
            "http://localhost:5000/api/admin/login",
            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },


                body:JSON.stringify({

                    email,
                    password

                })

            }
        );



        const data = await response.json();



        console.log(data);



        if(response.ok){


            localStorage.setItem(
                "adminToken",
                data.token
            );


            localStorage.setItem(
                "adminEmail",
                data.admin.email
            );



            alert("Login Successful");



            // Correct Dashboard Page
            window.location.href =
            "dashboard.html";



        }else{


            alert(data.message);


        }



    }catch(error){


        console.error(error);


        alert("Server Error");


    }


}
=======
console.log("✅ adminFrontend.js Loaded");


async function loginAdmin() {


    console.log("🔥 Login button clicked");


    const email =
    document.getElementById("email").value.trim();


    const password =
    document.getElementById("password").value.trim();



    if(!email || !password){

        alert("Please enter email and password");

        return;

    }



    try{


        const response = await fetch(
            "http://localhost:5000/api/admin/login",
            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },


                body:JSON.stringify({

                    email,
                    password

                })

            }
        );



        const data = await response.json();



        console.log(data);



        if(response.ok){


            localStorage.setItem(
                "adminToken",
                data.token
            );


            localStorage.setItem(
                "adminEmail",
                data.admin.email
            );



            alert("Login Successful");



            // Correct Dashboard Page
            window.location.href =
            "dashboard.html";



        }else{


            alert(data.message);


        }



    }catch(error){


        console.error(error);


        alert("Server Error");


    }


}
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
