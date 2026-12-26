<<<<<<< HEAD
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("./AdminModel");
const User = require("./User");
const Course = require("./Course");
const Contact = require("./Contact");

const router = express.Router();

console.log("✅ adminRoutes.js Loaded");


// ============================
// Admin Login
// ============================

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;


        if (!email || !password) {

            return res.status(400).json({
                success:false,
                message:"Email and Password are required"
            });

        }


        const admin = await Admin.findOne({email});


        if(!admin){

            return res.status(401).json({
                success:false,
                message:"Admin not found"
            });

        }


        const match = await bcrypt.compare(
            password,
            admin.password
        );


        if(!match){

            return res.status(401).json({
                success:false,
                message:"Invalid Password"
            });

        }



        const token = jwt.sign(

            {
                id:admin._id,
                email:admin.email
            },

            process.env.JWT_SECRET || "smartlearningsecret",

            {
                expiresIn:"7d"
            }

        );



        res.json({

            success:true,

            token,

            admin:{
                name:admin.name,
                email:admin.email
            }

        });



    } catch(error){

        console.log(error);

        res.status(500).json({

            success:false,
            message:"Server Error"

        });

    }

});





// ============================
// Dashboard Counts
// ============================


router.get("/users/count", async(req,res)=>{

    try{

        const totalUsers = await User.countDocuments();


        res.json({

            success:true,

            totalUsers: totalUsers

        });


    }catch(error){

        res.status(500).json({

            success:false,

            totalUsers:0

        });

    }

});





router.get("/courses/count", async(req,res)=>{

    try{


        const totalCourses = await Course.countDocuments();


        res.json({

            success:true,

            totalCourses: totalCourses

        });



    }catch(error){


        res.status(500).json({

            success:false,

            totalCourses:0

        });


    }

});






router.get("/messages/count", async(req,res)=>{


    try{


        const totalMessages = await Contact.countDocuments();


        res.json({

            success:true,

            totalMessages: totalMessages

        });



    }catch(error){


        res.status(500).json({

            success:false,

            totalMessages:0

        });


    }


});







// ============================
// Get All Users
// ============================

router.get("/users", async(req,res)=>{


    try{


        const users = await User
        .find()
        .select("-password");


        res.json({

            success:true,

            users

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:"Server Error"

        });


    }


});






// ============================
// Delete User
// ============================

router.delete("/users/:id", async(req,res)=>{


    try{


        await User.findByIdAndDelete(req.params.id);



        res.json({

            success:true,

            message:"User Deleted Successfully"

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:"Delete Failed"

        });


    }


});






// ============================
// ⭐ NEW: Get All Courses (এইটা মিসিং ছিল - এইজন্যই 404 আসছিল)
// ============================

router.get("/courses", async(req,res)=>{

    try{

        const courses = await Course.find();

        res.json({

            success:true,

            courses

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

});





// ============================
// ⭐ NEW: Add New Course
// ============================

router.post("/courses", async(req,res)=>{

    try{

        const { name, teacher, credits, description } = req.body;

        if(!name || !teacher || !credits || !description){

            return res.status(400).json({

                success:false,

                message:"All fields are required"

            });

        }

        const newCourse = new Course({

            name,
            teacher,
            credits,
            description

        });

        await newCourse.save();

        res.json({

            success:true,

            message:"Course Added Successfully"

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Failed to Add Course"

        });

    }

});





// ============================
// ⭐ NEW: Update Course
// ============================

router.put("/courses/:id", async(req,res)=>{

    try{

        const { name, teacher, credits, description } = req.body;

        await Course.findByIdAndUpdate(

            req.params.id,

            {
                name,
                teacher,
                credits,
                description
            }

        );

        res.json({

            success:true,

            message:"Course Updated Successfully"

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Update Failed"

        });

    }

});





// ============================
// ⭐ NEW: Delete Course
// ============================

router.delete("/courses/:id", async(req,res)=>{

    try{

        await Course.findByIdAndDelete(req.params.id);

        res.json({

            success:true,

            message:"Course Deleted Successfully"

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Delete Failed"

        });

    }

});






// ============================
// Get All Messages
// ============================

router.get("/messages", async(req,res)=>{


    try{


        const messages = await Contact.find();


        res.json({

            success:true,

            messages

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:"Server Error"

        });


    }


});





=======
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("./AdminModel");
const User = require("./User");
const Course = require("./Course");
const Contact = require("./Contact");

const router = express.Router();

console.log("✅ adminRoutes.js Loaded");


// ============================
// Admin Login
// ============================

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;


        if (!email || !password) {

            return res.status(400).json({
                success:false,
                message:"Email and Password are required"
            });

        }


        const admin = await Admin.findOne({email});


        if(!admin){

            return res.status(401).json({
                success:false,
                message:"Admin not found"
            });

        }


        const match = await bcrypt.compare(
            password,
            admin.password
        );


        if(!match){

            return res.status(401).json({
                success:false,
                message:"Invalid Password"
            });

        }



        const token = jwt.sign(

            {
                id:admin._id,
                email:admin.email
            },

            process.env.JWT_SECRET || "smartlearningsecret",

            {
                expiresIn:"7d"
            }

        );



        res.json({

            success:true,

            token,

            admin:{
                name:admin.name,
                email:admin.email
            }

        });



    } catch(error){

        console.log(error);

        res.status(500).json({

            success:false,
            message:"Server Error"

        });

    }

});





// ============================
// Dashboard Counts
// ============================


router.get("/users/count", async(req,res)=>{

    try{

        const totalUsers = await User.countDocuments();


        res.json({

            success:true,

            totalUsers: totalUsers

        });


    }catch(error){

        res.status(500).json({

            success:false,

            totalUsers:0

        });

    }

});





router.get("/courses/count", async(req,res)=>{

    try{


        const totalCourses = await Course.countDocuments();


        res.json({

            success:true,

            totalCourses: totalCourses

        });



    }catch(error){


        res.status(500).json({

            success:false,

            totalCourses:0

        });


    }

});






router.get("/messages/count", async(req,res)=>{


    try{


        const totalMessages = await Contact.countDocuments();


        res.json({

            success:true,

            totalMessages: totalMessages

        });



    }catch(error){


        res.status(500).json({

            success:false,

            totalMessages:0

        });


    }


});







// ============================
// Get All Users
// ============================

router.get("/users", async(req,res)=>{


    try{


        const users = await User
        .find()
        .select("-password");


        res.json({

            success:true,

            users

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:"Server Error"

        });


    }


});






// ============================
// Delete User
// ============================

router.delete("/users/:id", async(req,res)=>{


    try{


        await User.findByIdAndDelete(req.params.id);



        res.json({

            success:true,

            message:"User Deleted Successfully"

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:"Delete Failed"

        });


    }


});






// ============================
// ⭐ NEW: Get All Courses (এইটা মিসিং ছিল - এইজন্যই 404 আসছিল)
// ============================

router.get("/courses", async(req,res)=>{

    try{

        const courses = await Course.find();

        res.json({

            success:true,

            courses

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

});





// ============================
// ⭐ NEW: Add New Course
// ============================

router.post("/courses", async(req,res)=>{

    try{

        const { name, teacher, credits, description } = req.body;

        if(!name || !teacher || !credits || !description){

            return res.status(400).json({

                success:false,

                message:"All fields are required"

            });

        }

        const newCourse = new Course({

            name,
            teacher,
            credits,
            description

        });

        await newCourse.save();

        res.json({

            success:true,

            message:"Course Added Successfully"

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Failed to Add Course"

        });

    }

});





// ============================
// ⭐ NEW: Update Course
// ============================

router.put("/courses/:id", async(req,res)=>{

    try{

        const { name, teacher, credits, description } = req.body;

        await Course.findByIdAndUpdate(

            req.params.id,

            {
                name,
                teacher,
                credits,
                description
            }

        );

        res.json({

            success:true,

            message:"Course Updated Successfully"

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Update Failed"

        });

    }

});





// ============================
// ⭐ NEW: Delete Course
// ============================

router.delete("/courses/:id", async(req,res)=>{

    try{

        await Course.findByIdAndDelete(req.params.id);

        res.json({

            success:true,

            message:"Course Deleted Successfully"

        });

    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Delete Failed"

        });

    }

});






// ============================
// Get All Messages
// ============================

router.get("/messages", async(req,res)=>{


    try{


        const messages = await Contact.find();


        res.json({

            success:true,

            messages

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:"Server Error"

        });


    }


});





>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
module.exports = router;