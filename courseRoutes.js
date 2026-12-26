<<<<<<< HEAD

const express = require("express");
const mongoose = require("mongoose");
const Course = require("./Course");
const authMiddleware = require("./authMiddleware");

const router = express.Router();


// ==================================
// GET ALL COURSES
// ==================================

router.get("/", async (req, res) => {
    try {
        const courses = await Course.find();

        res.json(courses);

    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            message: "Failed to load courses"
        });
    }
});


// ==================================
// ADD COURSE
// ==================================

router.post("/", async (req, res) => {
    try {
        const course = new Course(req.body);

        await course.save();

        res.json({
            success: true,
            message: "Course Added Successfully",
            course
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});


// ==================================
// ENROLL COURSE
// ==================================

router.post("/enroll/:id", authMiddleware, async (req, res) => {
    try {
        const courseId = req.params.id;
        const studentId = req.user.id;

        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Course ID"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(studentId)) {
            return res.status(401).json({
                success: false,
                message: "Invalid Student"
            });
        }

        // একই Student যেন দ্বিতীয়বার Enroll করতে না পারে
        const course = await Course.findOneAndUpdate(
            {
                _id: courseId,
                enrolledBy: { $ne: studentId }
            },
            {
                $addToSet: {
                    enrolledBy: studentId
                },
                $inc: {
                    enrolledStudents: 1
                }
            },
            {
                new: true
            }
        );

        if (!course) {
            const existingCourse = await Course.findById(courseId);

            if (!existingCourse) {
                return res.status(404).json({
                    success: false,
                    message: "Course Not Found"
                });
            }

            return res.status(409).json({
                success: false,
                message: "You are already enrolled in this course"
            });
        }

        res.json({
            success: true,
            message: "Enrolled Successfully",
            enrolledStudents: course.enrolledStudents
        });

    } catch (err) {
        console.log("Enroll Error:", err);

        res.status(500).json({
            success: false,
            message: "Enrollment Failed"
        });
    }
});


// ==================================
// CHECK STUDENT ENROLLMENT
// ==================================

router.get("/enrollment/:id", authMiddleware, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course Not Found"
            });
        }

        const isEnrolled = course.enrolledBy.some(
            id => id.toString() === req.user.id
        );

        res.json({
            success: true,
            isEnrolled,
            enrolledStudents: course.enrolledStudents
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});


// ==================================
// STUDENT COUNT
// ==================================

router.get("/count/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course Not Found"
            });
        }

        res.json({
            success: true,
            enrolledStudents: course.enrolledStudents
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});


// ==================================
// GET SINGLE COURSE
// ==================================

router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course Not Found"
            });
        }

        res.json(course);

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});


// ==================================
// DELETE ALL COURSES
// ==================================

router.delete("/deleteall", async (req, res) => {
    try {
        await Course.deleteMany({});

        res.json({
            success: true,
            message: "All Courses Deleted Successfully"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});


// ==================================
// RATE COURSE
// ==================================

router.post("/rate/:id", async (req, res) => {
    try {
        const { userId, star } = req.body;

        const rating = Number(star);

        if (
            !userId ||
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid userId and star (1-5) are required"
            });
        }

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course Not Found"
            });
        }

        const existingRating = course.ratings.find(
            r => r.userId === userId
        );

        if (existingRating) {
            existingRating.star = rating;
        } else {
            course.ratings.push({
                userId,
                star: rating
            });
        }

        const total = course.ratings.reduce(
            (sum, r) => sum + r.star,
            0
        );

        course.averageRating = Number(
            (total / course.ratings.length).toFixed(1)
        );

        await course.save();

        res.json({
            success: true,
            message: "Rating Successful",
            averageRating: course.averageRating,
            totalRatings: course.ratings.length
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});


module.exports = router;
=======
const express = require("express");
const Course = require("./Course");

const router = express.Router();

// ==============================
// Get All Courses
// ==============================
router.get("/", async (req, res) => {
    try {

        const courses = await Course.find();

        res.json(courses);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
});

// ==============================
// Get Single Course
// ==============================
router.get("/:id", async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.json(course);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ==============================
// Add Course
// ==============================
router.post("/", async (req, res) => {

    try {

        const course = new Course(req.body);

        await course.save();

        res.json({
            success: true,
            message: "Course Added Successfully",
            course
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ==============================
// Delete All Courses
// ==============================
router.delete("/deleteall", async (req, res) => {

    try {

        await Course.deleteMany({});

        res.json({
            success: true,
            message: "All Courses Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ==============================
// Enroll Course
// ==============================
router.post("/enroll/:id", async (req, res) => {

    try {

        const course = await Course.findByIdAndUpdate(
            req.params.id,
            {
                $inc: {
                    enrolledStudents: 1
                }
            },
            {
                new: true
            }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.json({
            success: true,
            message: "Enrolled Successfully",
            enrolledStudents: course.enrolledStudents
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ==============================
// Student Count
// ==============================
router.get("/count/:id", async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.json({
            success: true,
            enrolledStudents: course.enrolledStudents
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ==============================
// Rate Course
// ==============================
router.post("/rate/:id", async (req, res) => {

    try {

        const { userId, star } = req.body;

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        const existingRating = course.ratings.find(
            r => r.userId === userId
        );

        if (existingRating) {

            existingRating.star = star;

        } else {

            course.ratings.push({
                userId,
                star
            });

        }

        const total = course.ratings.reduce((sum, r) => sum + r.star, 0);

        course.averageRating = (
            total / course.ratings.length
        ).toFixed(1);

        await course.save();

        res.json({
            success: true,
            message: "Rating Successful",
            averageRating: course.averageRating,
            totalRatings: course.ratings.length
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
