<<<<<<< HEAD
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");
const fs = require("fs");


// Google DNS Fix
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);


dotenv.config();


const app = express();


// =======================
// Middleware
// =======================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// =======================
// Static Files
// =======================

console.log("📂 Static Root Folder:", __dirname);

app.use(express.static(__dirname));


// =======================
// MongoDB Connection
// =======================

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("✅ MongoDB Connected");

})

.catch((err)=>{

    console.log(
        "❌ MongoDB Error:",
        err.message
    );

});



// =======================
// Routes
// =======================


app.use(
    "/api/auth",
    require("./authRoutes")
);


app.use(
    "/api/courses",
    require("./courseRoutes")
);


app.use(
    "/api/contact",
    require("./contactRoutes")
);


app.use(
    "/api/admin",
    require("./adminRoutes")
);



// =======================
// Pages
// =======================


app.get("/",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"index.html")
    );

});


app.get(["/admin","/admin.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"admin.html")
    );

});


app.get(["/admin-login","/admin-login.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"admin-login.html")
    );

});


app.get(["/users","/users.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"users.html")
    );

});


app.get(["/courses-admin","/courses-admin.html"],(req,res)=>{

    const filePath = path.join(__dirname,"courses-admin.html");

    if(fs.existsSync(filePath)){

        res.sendFile(filePath);

    } else {

        console.log("❌ File NOT found at:", filePath);

        res.status(404).send("courses-admin.html file not found on server. Check the file location.");

    }

});


app.get(["/messages","/messages.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"messages.html")
    );

});


app.get(["/settings","/settings.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"settings.html")
    );

});



// =======================
// 404 Handler
// =======================

app.use((req,res)=>{

    res.status(404).json({

        success:false,

        message:"404 Page Not Found"

    });

});



// =======================
// Server Start
// =======================


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(
        `🚀 Server Running: http://localhost:${PORT}`
    );

=======
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");
const fs = require("fs");


// Google DNS Fix
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);


dotenv.config();


const app = express();


// =======================
// Middleware
// =======================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// =======================
// Static Files
// =======================

console.log("📂 Static Root Folder:", __dirname);

app.use(express.static(__dirname));


// =======================
// MongoDB Connection
// =======================

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("✅ MongoDB Connected");

})

.catch((err)=>{

    console.log(
        "❌ MongoDB Error:",
        err.message
    );

});



// =======================
// Routes
// =======================


app.use(
    "/api/auth",
    require("./authRoutes")
);


app.use(
    "/api/courses",
    require("./courseRoutes")
);


app.use(
    "/api/contact",
    require("./contactRoutes")
);


app.use(
    "/api/admin",
    require("./adminRoutes")
);



// =======================
// Pages
// =======================


app.get("/",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"index.html")
    );

});


app.get(["/admin","/admin.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"admin.html")
    );

});


app.get(["/admin-login","/admin-login.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"admin-login.html")
    );

});


app.get(["/users","/users.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"users.html")
    );

});


app.get(["/courses-admin","/courses-admin.html"],(req,res)=>{

    const filePath = path.join(__dirname,"courses-admin.html");

    if(fs.existsSync(filePath)){

        res.sendFile(filePath);

    } else {

        console.log("❌ File NOT found at:", filePath);

        res.status(404).send("courses-admin.html file not found on server. Check the file location.");

    }

});


app.get(["/messages","/messages.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"messages.html")
    );

});


app.get(["/settings","/settings.html"],(req,res)=>{

    res.sendFile(
        path.join(__dirname,"settings.html")
    );

});



// =======================
// 404 Handler
// =======================

app.use((req,res)=>{

    res.status(404).json({

        success:false,

        message:"404 Page Not Found"

    });

});



// =======================
// Server Start
// =======================


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(
        `🚀 Server Running: http://localhost:${PORT}`
    );

>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
});