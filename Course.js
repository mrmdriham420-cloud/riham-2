<<<<<<< HEAD

const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true
        },
        star: {
            type: Number,
            required: true,
            min: 1,
            max: 5
        }
    },
    { _id: false }
);

const courseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        teacher: {
            type: String,
            required: true,
            trim: true
        },

        credits: {
            type: Number,
            required: true,
            min: 1
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        enrolledStudents: {
            type: Number,
            default: 0
        },

        // কোন Student কোন Course-এ Enroll করেছে
        enrolledBy: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }],

        ratings: {
            type: [ratingSchema],
            default: []
        },

        averageRating: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Course", courseSchema);
=======
const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    star: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    teacher: {
      type: String,
      required: true,
      trim: true,
    },

    credits: {
      type: Number,
      required: true,
      min: 1,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    enrolledStudents: {
      type: Number,
      default: 0,
    },

    ratings: {
      type: [ratingSchema],
      default: [],
    },

    averageRating: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Course", courseSchema);
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
