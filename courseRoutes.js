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