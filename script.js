<<<<<<< HEAD
// =========================================
// SmartLearning - script.js
// Clean Fixed Version Part 1
// =========================================

console.log("✅ SmartLearning Script Loaded");

// ===============================
// DOM READY
// ===============================

document.addEventListener("DOMContentLoaded",()=>{

    initMobileMenu();

    updateNavbar();

    revealOnScroll();

    if(document.querySelector(".profile-card")){
        loadProfile();
    }

});

// ===============================
// MOBILE MENU
// ===============================

function initMobileMenu(){

    const hamburger =
    document.querySelector(".hamburger");

    const navLinks =
    document.querySelector(".nav-links");

    if(!hamburger || !navLinks) return;

    hamburger.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}

// ===============================
// NAVBAR UPDATE
// ===============================

function updateNavbar(){

    const nav =
    document.querySelector(".nav-links");

    if(!nav) return;

    const token =
    localStorage.getItem("token");

    nav.innerHTML = `

    <li>
        <a href="index.html">
        Home
        </a>
    </li>

    <li>
        <a href="about.html">
        About
        </a>
    </li>

    <li>
        <a href="courses.html">
        Courses
        </a>
    </li>

    <li>
        <a href="contact.html">
        Contact
        </a>
    </li>

    `;

    if(token){

        nav.innerHTML += `

        <li>
            <a href="profile.html">
            <i class="fas fa-user-circle"></i>
            Profile
            </a>
        </li>

        <li>
            <a href="#" id="logoutBtn">
            <i class="fas fa-sign-out-alt"></i>
            Logout
            </a>
        </li>

        `;

        const logoutBtn =
        document.getElementById("logoutBtn");

        if(logoutBtn){
            logoutBtn.onclick = logoutUser;
        }

    }

    else{

        nav.innerHTML += `

        <li>
            <a href="register.html">
            Register
            </a>
        </li>

        <li>
            <a href="login.html">
            Login
            </a>
        </li>

        `;

    }

}

// ===============================
// LOGOUT
// ===============================

function logoutUser(e){

    e.preventDefault();

    localStorage.removeItem("token");

    alert("Logout Successful");

    window.location.href="index.html";

}

// ===============================
// PROFILE LOAD
// ===============================

function loadProfile(){

    const token =
    localStorage.getItem("token");

    if(!token){

        window.location.href="login.html";

        return;

    }

    try{

        const user =
        JSON.parse(
            atob(token.split(".")[1])
        );

        const name =
        document.getElementById(
        "profile-name"
        );

        const email =
        document.getElementById(
        "profile-email"
        );

        if(name){
            name.innerText =
            user.name || "Student";
        }

        if(email){
            email.innerText =
            user.email || "";
        }

    }

    catch(error){

        console.log(error);

        localStorage.removeItem("token");

        window.location.href="login.html";

    }

}
// =========================================
// SmartLearning - script.js
// Clean Fixed Version Part 2
// Courses System
// =========================================


// ===============================
// LOAD ALL COURSES
// ===============================

async function loadCourses(){

    const container =
    document.querySelector(".course-container");

    if(!container) return;

    container.innerHTML = `
        Loading Courses...
    `;

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/courses"
        );

        const courses =
        await response.json();

        console.log(
            "Courses:",
            courses
        );

        container.innerHTML = "";

        if(!courses.length){

            container.innerHTML = `
                No Courses Available
            `;

            return;

        }

        courses.forEach(course=>{

            container.innerHTML += `

                <div class="course-card">

                    <h3>${course.name}</h3>

                    <p>
                        Teacher:
                        ${course.teacher}
                    </p>

                    <p>
                        Credits:
                        ${course.credits}
                    </p>

                    <p>
                        👨‍🎓
                        ${course.enrolledStudents || 0}
                        Students
                    </p>

                    <p>
                        ⭐
                        ${course.averageRating || 0}
                    </p>

                    <button
                        onclick="openCourse('${course._id}')">
                        View Details
                    </button>

                </div>

            `;

        });

    }

    catch(error){

        console.log(error);

        container.innerHTML = `
            Failed To Load Courses
        `;

    }

}


// ===============================
// OPEN COURSE DETAILS
// ===============================

function openCourse(id){

    window.location.href =
    `course-details.html?id=${id}`;

}


// ===============================
// SEARCH COURSE
// ===============================

function filterCourses(){

    const input =
    document.getElementById(
        "search-input"
    );

    if(!input) return;

    const search =
    input.value.toLowerCase();

    const cards =
    document.querySelectorAll(
        ".course-card"
    );

    cards.forEach(card=>{

        const text =
        card.innerText.toLowerCase();

        if(text.includes(search)){

            card.style.display =
            "block";

        }

        else{

            card.style.display =
            "none";

        }

    });

}


// ===============================
// COURSE PAGE CONNECT
// ===============================

document.addEventListener(
"DOMContentLoaded",
()=>{

    const search =
    document.getElementById(
        "search-input"
    );

    if(search){

        search.addEventListener(
            "input",
            filterCourses
        );

    }

    if(
        document.querySelector(
            ".course-container"
        )
    ){

        loadCourses();

    }

});


// ===============================
// LOAD SINGLE COURSE DETAILS
// ===============================

async function loadCourseDetails(){

    const id =
    new URLSearchParams(
        window.location.search
    ).get("id");

    if(!id){

        console.error(
            "Course ID not found in URL"
        );

        return;

    }

    try{

        const response =
        await fetch(
            `http://localhost:5000/api/courses/${id}`
        );

        const course =
        await response.json();

        if(!response.ok){

            throw new Error(
                course.message || "Course Not Found"
            );

        }

        const name =
        document.getElementById(
            "course-name"
        );

        const teacher =
        document.getElementById(
            "course-teacher"
        );

        const credits =
        document.getElementById(
            "course-credits"
        );

        const description =
        document.getElementById(
            "course-description"
        );

        const studentCount =
        document.getElementById(
            "student-count"
        );

        if(name)
            name.innerText =
            course.name || "";

        if(teacher)
            teacher.innerText =
            "Teacher : " + (course.teacher || "");

        if(credits)
            credits.innerText =
            "Credits : " + (course.credits ?? "");

        if(description)
            description.innerText =
            course.description || "";

        if(studentCount){

            studentCount.innerText =
            "👥 Enrolled Students : " +
            (course.enrolledStudents || 0);

        }

    }

    catch(error){

        console.error(error);

        const message =
        document.getElementById(
            "enroll-message"
        );

        if(message){

            message.innerText =
            error.message || "Course Not Found";

        }

    }

}
// =========================================
// SmartLearning - script.js
// Part 3: Authentication & Contact
// =========================================


// ===============================
// LOGIN USER
// ===============================

async function loginUser(event){

    event.preventDefault();

    const email =
    document.getElementById(
        "login-email"
    ).value.trim();

    const password =
    document.getElementById(
        "login-password"
    ).value.trim();

    if(!email || !password){

        alert(
            "Please enter Email and Password"
        );

        return;

    }

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/auth/login",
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

        const data =
        await response.json();

        if(response.ok && data.token){

            localStorage.setItem(
                "token",
                data.token
            );

            alert(
                "Login Successful"
            );

            window.location.href =
            "index.html";

        }

        else{

            alert(
                data.message ||
                "Login Failed"
            );

        }

    }

    catch(error){

        console.log(error);

        alert(
            "Server Error"
        );

    }

}


// ===============================
// REGISTER USER
// ===============================

async function registerUser(event){

    event.preventDefault();

    const name =
    document.getElementById(
        "register-name"
    ).value.trim();

    const email =
    document.getElementById(
        "register-email"
    ).value.trim();

    const password =
    document.getElementById(
        "register-password"
    ).value.trim();

    if(!name || !email || !password){

        alert(
            "Please fill all fields"
        );

        return;

    }

    if(password.length < 6){

        alert(
            "Password must be at least 6 characters"
        );

        return;

    }

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/auth/register",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    name,
                    email,
                    password
                })
            }
        );

        const data =
        await response.json();

        if(response.ok){

            alert(
                "Registration Successful"
            );

            window.location.href =
            "login.html";

        }

        else{

            alert(
                data.message ||
                "Registration Failed"
            );

        }

    }

    catch(error){

        console.log(error);

        alert(
            "Server Error"
        );

    }

}


// ===============================
// CONTACT FORM
// ===============================

async function sendMessage(event){

    event.preventDefault();

    const name =
    document.getElementById(
        "contact-name"
    ).value.trim();

    const email =
    document.getElementById(
        "contact-email"
    ).value.trim();

    const message =
    document.getElementById(
        "contact-message"
    ).value.trim();

    if(!name || !email || !message){

        alert(
            "Please fill all fields"
        );

        return;

    }

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/contact",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    name,
                    email,
                    message
                })
            }
        );

        const data =
        await response.json();

        if(response.ok){

            alert(
                data.message ||
                "Message Sent Successfully"
            );

            const form =
            document.getElementById(
                "contactForm"
            );

            if(form){

                form.reset();

            }

        }

        else{

            alert(
                data.message ||
                "Message Failed"
            );

        }

    }

    catch(error){

        console.log(error);

        alert(
            "Server Error"
        );

    }

}


// ===============================
// AUTO FORM CONNECT
// ===============================

document.addEventListener(
"DOMContentLoaded",
()=>{

    const loginForm =
    document.getElementById(
        "loginForm"
    );

    if(loginForm){

        loginForm.addEventListener(
            "submit",
            loginUser
        );

    }


    const registerForm =
    document.getElementById(
        "registerForm"
    );

    if(registerForm){

        registerForm.addEventListener(
            "submit",
            registerUser
        );

    }


    const contactForm =
    document.getElementById(
        "contactForm"
    );

    if(contactForm){

        contactForm.addEventListener(
            "submit",
            sendMessage
        );

    }

});
// =========================================
// SmartLearning - script.js
// Part 4: Enroll, Rating & Animation
// =========================================


// ===============================
// ENROLL COURSE
// ===============================

async function enrollCourse(){

    const token =
    localStorage.getItem("token");

    if(!token){

        alert("Please Login First");

        window.location.href =
        "login.html";

        return;

    }

    const id =
    new URLSearchParams(
        window.location.search
    ).get("id");

    if(!id){

        alert("Course ID Not Found");

        return;

    }

    const button =
    document.getElementById("enroll-btn");

    const message =
    document.getElementById("enroll-message");

    if(button){

        button.disabled = true;

        button.innerText = "Enrolling...";

    }

    if(message){

        message.innerText = "";

    }

    try{

        const response =
        await fetch(
            `http://localhost:5000/api/courses/enroll/${id}`,
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json",
                    "Authorization": token
                }
            }
        );

        const data =
        await response.json();

        if(!response.ok){

            throw new Error(
                data.message || "Enrollment Failed"
            );

        }

        if(message){

            message.innerText =
            data.message || "Enrolled Successfully!";

        }

        const studentCount =
        document.getElementById("student-count");

        if(studentCount && data.enrolledStudents !== undefined){

            studentCount.innerText =
            "👥 Enrolled Students : " +
            data.enrolledStudents;

        }

        if(button){

            button.innerText = "Already Enrolled";

            button.disabled = true;

        }

    }

    catch(error){

        console.error("Enrollment Error:",error);

        if(message){

            message.innerText =
            error.message || "Enrollment Failed";

        }

        else{

            alert(error.message || "Enrollment Failed");

        }

        if(button){

            button.disabled = false;

            button.innerText = "Enroll Now";

        }

    }

}


// ===============================
// COURSE RATING
// ===============================

async function rateCourse(star){

    const token =
    localStorage.getItem("token");

    if(!token){

        alert("Please Login First");

        window.location.href =
        "login.html";

        return;

    }

    const id =
    new URLSearchParams(
        window.location.search
    ).get("id");

    try{

        const response =
        await fetch(
            `http://localhost:5000/api/courses/rate/${id}`,
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json",
                    "Authorization": token
                },

                body:JSON.stringify({
                    star
                })
            }
        );

        const data =
        await response.json();

        alert(data.message);

        if(typeof loadCourseDetails === "function"){

            loadCourseDetails();

        }

    }

    catch(error){

        console.log(error);

        alert("Rating Failed");

    }

}


// ===============================
// STAR CLICK
// ===============================

document.addEventListener(
"DOMContentLoaded",
()=>{

    const stars =
    document.querySelectorAll(".star");

    stars.forEach((star,index)=>{

        star.addEventListener(
            "click",
            ()=>{

                rateCourse(index + 1);

            }
        );

    });

});


// ===============================
// SCROLL REVEAL
// ===============================

function revealOnScroll(){

    const elements =
    document.querySelectorAll(`
        .feature-card,
        .about-card,
        .team-card,
        .timeline-box,
        .mission,
        .stat-box,
        .course-card,
        .profile-card,
        .contact-form,
        .contact-info
    `);

    elements.forEach(item=>{

        const position =
        item.getBoundingClientRect().top;

        if(
            position <
            window.innerHeight - 100
        ){

            item.classList.add("show");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);


// ===============================
// COUNTER ANIMATION
// ===============================

function startCounters(){

    const counters =
    document.querySelectorAll(".counter");

    counters.forEach(counter=>{

        const target =
        Number(counter.dataset.target);

        let count = 0;

        const speed =
        Math.max(
            1,
            Math.floor(target / 100)
        );

        function update(){

            count += speed;

            if(count >= target){

                counter.innerText =
                target + "+";

            }

            else{

                counter.innerText =
                count + "+";

                requestAnimationFrame(update);

            }

        }

        update();

    });

}


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor=>{

    anchor.addEventListener(
        "click",
        function(e){

            const target =
            document.querySelector(
                this.getAttribute("href")
            );

            if(target){

                e.preventDefault();

                target.scrollIntoView({
                    behavior:"smooth"
                });

            }

        }
    );

});


// ===============================
// BACK TO TOP
// ===============================

window.addEventListener(
"scroll",
()=>{

    const btn =
    document.getElementById("topBtn");

    if(!btn) return;

    if(window.scrollY > 300){

        btn.style.display = "block";

    }

    else{

        btn.style.display = "none";

    }

});


function topFunction(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}


// ===============================
// FINAL INITIALIZE
// ===============================

document.addEventListener(
"DOMContentLoaded",
()=>{

    revealOnScroll();

    startCounters();

    if(
        document.querySelector(".course-details")
    ){

        loadCourseDetails();

    }

});


console.log(
    "✅ SmartLearning Final Script Loaded"
);
=======
// =========================================
// SmartLearning - script.js
// Clean Fixed Version Part 1
// =========================================


console.log("✅ SmartLearning Script Loaded");


// ===============================
// DOM READY
// ===============================

document.addEventListener("DOMContentLoaded",()=>{


    initMobileMenu();


    updateNavbar();


    revealOnScroll();



    if(document.querySelector(".profile-card")){

        loadProfile();

    }


});




// ===============================
// MOBILE MENU
// ===============================


function initMobileMenu(){


    const hamburger =
    document.querySelector(".hamburger");


    const navLinks =
    document.querySelector(".nav-links");



    if(!hamburger || !navLinks) return;




    hamburger.addEventListener("click",()=>{


        navLinks.classList.toggle("active");


    });



}







// ===============================
// NAVBAR UPDATE
// ===============================


function updateNavbar(){


    const nav =
    document.querySelector(".nav-links");



    if(!nav) return;




    const token =
    localStorage.getItem("token");





    nav.innerHTML = `


    <li>
        <a href="index.html">
        Home
        </a>
    </li>


    <li>
        <a href="about.html">
        About
        </a>
    </li>


    <li>
        <a href="courses.html">
        Courses
        </a>
    </li>


    <li>
        <a href="contact.html">
        Contact
        </a>
    </li>


    `;





    if(token){


        nav.innerHTML += `


        <li>
            <a href="profile.html">
            <i class="fas fa-user-circle"></i>
            Profile
            </a>
        </li>


        <li>
            <a href="#" id="logoutBtn">
            <i class="fas fa-sign-out-alt"></i>
            Logout
            </a>
        </li>


        `;



        const logoutBtn =
        document.getElementById("logoutBtn");



        if(logoutBtn){

            logoutBtn.onclick = logoutUser;

        }



    }


    else{


        nav.innerHTML += `


        <li>
            <a href="register.html">
            Register
            </a>
        </li>


        <li>
            <a href="login.html">
            Login
            </a>
        </li>


        `;


    }



}









// ===============================
// LOGOUT
// ===============================


function logoutUser(e){


    e.preventDefault();



    localStorage.removeItem("token");



    alert("Logout Successful");



    window.location.href="index.html";


}









// ===============================
// PROFILE LOAD
// ===============================


function loadProfile(){



    const token =
    localStorage.getItem("token");




    if(!token){


        window.location.href="login.html";


        return;


    }





    try{


        const user =
        JSON.parse(
            atob(token.split(".")[1])
        );




        const name =
        document.getElementById(
        "profile-name"
        );



        const email =
        document.getElementById(
        "profile-email"
        );





        if(name){

            name.innerText =
            user.name || "Student";

        }




        if(email){

            email.innerText =
            user.email || "";

        }





    }


    catch(error){


        console.log(error);



        localStorage.removeItem("token");



        window.location.href="login.html";


    }



}
// =========================================
// SmartLearning - script.js
// Clean Fixed Version Part 2
// Courses System
// =========================================


// ===============================
// LOAD ALL COURSES
// ===============================


async function loadCourses(){


    const container =
    document.querySelector(".course-container");



    if(!container) return;



    container.innerHTML = `

    <h2 style="text-align:center;color:#00d4ff;">
    Loading Courses...
    </h2>

    `;




    try{


        const response =
        await fetch(
        "http://localhost:5000/api/courses"
        );



        const courses =
        await response.json();



        console.log(
            "Courses:",
            courses
        );



        container.innerHTML = "";





        if(!courses.length){


            container.innerHTML = `

            <h2 style="color:red;text-align:center;">
            No Courses Available
            </h2>

            `;


            return;

        }





        courses.forEach(course=>{


            container.innerHTML += `


            <div class="course-card show">


                <i class="fas fa-book-open"></i>



                <h3>
                ${course.name}
                </h3>



                <p>
                <b>Teacher:</b>
                ${course.teacher}
                </p>



                <p>
                <b>Credits:</b>
                ${course.credits}
                </p>



                <p>
                👨‍🎓
                ${course.enrolledStudents || 0}
                Students
                </p>



                <p>
                ⭐
                ${course.averageRating || 0}
                </p>



                <button onclick="openCourse('${course._id}')">

                View Details

                </button>


            </div>



            `;



        });





    }


    catch(error){


        console.log(error);



        container.innerHTML = `


        <h2 style="color:red;text-align:center;">
        Failed To Load Courses
        </h2>



        `;


    }



}









// ===============================
// OPEN COURSE DETAILS
// ===============================


function openCourse(id){


    window.location.href =
    `course-details.html?id=${id}`;


}









// ===============================
// SEARCH COURSE
// ===============================


function filterCourses(){



    const input =
    document.getElementById(
    "search-input"
    );



    if(!input) return;



    const search =
    input.value.toLowerCase();




    const cards =
    document.querySelectorAll(
    ".course-card"
    );




    cards.forEach(card=>{


        const text =
        card.innerText.toLowerCase();




        if(text.includes(search)){


            card.style.display =
            "block";


        }


        else{


            card.style.display =
            "none";


        }



    });



}









// ===============================
// COURSE PAGE CONNECT
// ===============================


document.addEventListener(
"DOMContentLoaded",
()=>{


    const search =
    document.getElementById(
    "search-input"
    );



    if(search){


        search.addEventListener(
        "input",
        filterCourses
        );


    }




    if(
    document.querySelector(
    ".course-container"
    )
    ){


        loadCourses();


    }



});









// ===============================
// LOAD SINGLE COURSE DETAILS
// ===============================


async function loadCourseDetails(){



    const id =
    new URLSearchParams(
    window.location.search
    ).get("id");



    if(!id) return;




    try{


        const response =
        await fetch(

        `http://localhost:5000/api/courses/${id}`

        );



        const course =
        await response.json();





        const name =
        document.getElementById(
        "course-name"
        );



        const teacher =
        document.getElementById(
        "course-teacher"
        );



        const credits =
        document.getElementById(
        "course-credits"
        );



        const description =
        document.getElementById(
        "course-description"
        );






        if(name)
        name.innerText =
        course.name;



        if(teacher)
        teacher.innerText =
        "Teacher : "
        + course.teacher;



        if(credits)
        credits.innerText =
        "Credits : "
        + course.credits;



        if(description)
        description.innerText =
        course.description;



    }



    catch(error){


        console.log(error);


        alert(
        "Course Not Found"
        );


    }



}
// =========================================
// SmartLearning - script.js
// Clean Fixed Version Part 3
// Authentication & Contact
// =========================================


// ===============================
// LOGIN USER
// ===============================


async function loginUser(event){


    event.preventDefault();



    const email =
    document.getElementById(
    "login-email"
    ).value.trim();



    const password =
    document.getElementById(
    "login-password"
    ).value.trim();





    if(!email || !password){


        alert(
        "Please enter Email and Password"
        );


        return;


    }





    try{


        const response =
        await fetch(

        "http://localhost:5000/api/auth/login",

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





        const data =
        await response.json();





        if(response.ok && data.token){



            localStorage.setItem(
                "token",
                data.token
            );



            alert(
            "Login Successful"
            );



            window.location.href =
            "index.html";



        }


        else{


            alert(
            data.message ||
            "Login Failed"
            );


        }



    }


    catch(error){


        console.log(error);


        alert(
        "Server Error"
        );


    }



}









// ===============================
// REGISTER USER
// ===============================


async function registerUser(event){


    event.preventDefault();





    const name =
    document.getElementById(
    "register-name"
    ).value.trim();



    const email =
    document.getElementById(
    "register-email"
    ).value.trim();



    const password =
    document.getElementById(
    "register-password"
    ).value.trim();






    if(!name || !email || !password){


        alert(
        "Please fill all fields"
        );


        return;


    }





    if(password.length < 6){


        alert(
        "Password must be at least 6 characters"
        );


        return;


    }





    try{


        const response =
        await fetch(

        "http://localhost:5000/api/auth/register",

        {


            method:"POST",


            headers:{


            "Content-Type":"application/json"


            },


            body:JSON.stringify({

                name,

                email,

                password


            })


        }


        );





        const data =
        await response.json();





        if(response.ok){


            alert(
            "Registration Successful"
            );


            window.location.href =
            "login.html";


        }


        else{


            alert(
            data.message ||
            "Registration Failed"
            );


        }




    }


    catch(error){


        console.log(error);


        alert(
        "Server Error"
        );


    }



}









// ===============================
// CONTACT FORM
// ===============================


async function sendMessage(event){


    event.preventDefault();





    const name =
    document.getElementById(
    "contact-name"
    ).value.trim();



    const email =
    document.getElementById(
    "contact-email"
    ).value.trim();



    const message =
    document.getElementById(
    "contact-message"
    ).value.trim();





    if(!name || !email || !message){


        alert(
        "Please fill all fields"
        );


        return;


    }





    try{


        const response =
        await fetch(

        "http://localhost:5000/api/contact",

        {


            method:"POST",


            headers:{


            "Content-Type":"application/json"

            },


            body:JSON.stringify({

                name,

                email,

                message


            })


        }


        );





        const data =
        await response.json();





        if(response.ok){


            alert(
            data.message ||
            "Message Sent Successfully"
            );



            const form =
            document.getElementById(
            "contactForm"
            );


            if(form){

                form.reset();

            }



        }


        else{


            alert(
            data.message ||
            "Message Failed"
            );


        }



    }


    catch(error){


        console.log(error);


        alert(
        "Server Error"
        );


    }



}









// ===============================
// AUTO FORM CONNECT
// ===============================


document.addEventListener(
"DOMContentLoaded",
()=>{


    const loginForm =
    document.getElementById(
    "loginForm"
    );



    if(loginForm){


        loginForm.addEventListener(
        "submit",
        loginUser
        );


    }





    const registerForm =
    document.getElementById(
    "registerForm"
    );



    if(registerForm){


        registerForm.addEventListener(
        "submit",
        registerUser
        );


    }






    const contactForm =
    document.getElementById(
    "contactForm"
    );



    if(contactForm){


        contactForm.addEventListener(
        "submit",
        sendMessage
        );


    }




});
// =========================================
// SmartLearning - script.js
// Clean Fixed Version Part 4
// Animation & Extra Features
// =========================================



// ===============================
// COURSE RATING
// ===============================


async function rateCourse(star){


    const token =
    localStorage.getItem("token");



    if(!token){


        alert(
        "Please Login First"
        );


        window.location.href =
        "login.html";


        return;


    }





    const id =
    new URLSearchParams(
    window.location.search
    ).get("id");





    try{


        const response =
        await fetch(

        `http://localhost:5000/api/courses/rate/${id}`,

        {


            method:"POST",


            headers:{


                "Content-Type":"application/json"

            },


            body:JSON.stringify({

                userId:token,

                star

            })


        }


        );





        const data =
        await response.json();





        alert(
        data.message
        );



        if(typeof loadCourseDetails === "function"){


            loadCourseDetails();


        }



    }


    catch(error){


        console.log(error);


        alert(
        "Rating Failed"
        );


    }



}









// ===============================
// STAR CLICK
// ===============================


document.addEventListener(
"DOMContentLoaded",
()=>{


    const stars =
    document.querySelectorAll(
    ".star"
    );



    stars.forEach((star,index)=>{


        star.addEventListener(
        "click",
        ()=>{


            rateCourse(
            index + 1
            );


        });


    });



});









// ===============================
// SCROLL REVEAL
// ===============================


function revealOnScroll(){


    const elements =
    document.querySelectorAll(

    `

    .feature-card,
    .about-card,
    .team-card,
    .timeline-box,
    .mission,
    .stat-box,
    .course-card,
    .profile-card,
    .contact-form,
    .contact-info

    `

    );




    elements.forEach(item=>{


        const position =
        item.getBoundingClientRect().top;



        if(
        position <
        window.innerHeight - 100
        ){


            item.classList.add(
            "show"
            );


        }



    });



}






window.addEventListener(
"scroll",
revealOnScroll
);









// ===============================
// COUNTER ANIMATION
// ===============================


function startCounters(){



    const counters =
    document.querySelectorAll(
    ".counter"
    );



    counters.forEach(counter=>{


        const target =
        Number(
        counter.dataset.target
        );



        let count = 0;



        const speed =
        Math.max(
        1,
        Math.floor(target / 100)
        );





        function update(){



            count += speed;




            if(count >= target){


                counter.innerText =
                target + "+";


            }


            else{


                counter.innerText =
                count + "+";


                requestAnimationFrame(
                update
                );


            }



        }



        update();



    });



}









// ===============================
// SMOOTH SCROLL
// ===============================


document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


    anchor.addEventListener(
    "click",
    function(e){



        const target =
        document.querySelector(
        this.getAttribute("href")
        );



        if(target){


            e.preventDefault();



            target.scrollIntoView({

                behavior:"smooth"

            });



        }



    });



});









// ===============================
// BACK TO TOP
// ===============================


window.addEventListener(
"scroll",
()=>{


    const btn =
    document.getElementById(
    "topBtn"
    );



    if(!btn) return;




    if(window.scrollY > 300){


        btn.style.display =
        "block";


    }


    else{


        btn.style.display =
        "none";


    }



});







function topFunction(){



    window.scrollTo({

        top:0,

        behavior:"smooth"


    });


}









// ===============================
// FINAL INITIALIZE
// ===============================


document.addEventListener(
"DOMContentLoaded",
()=>{


    revealOnScroll();


    startCounters();





    if(
    document.querySelector(
    ".course-details"
    )
    ){


        loadCourseDetails();


    }



});




console.log(
"✅ SmartLearning Final Script Loaded"
);
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
