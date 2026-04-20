const mongoose = require('mongoose');
const { assign } = require('nodemailer/lib/shared');

const taskSchema = new mongoose.Schema({

    title:{
        type: String,
        required: true,
        trim: true,
    },

     description:{
        type: String,
        required: true,
        trim: true,
    },

    priority:{
        type: String,
        enum: ["low", "medium", "high"],
        default: "low",
    },

    assignedTo:[
        {
            type: mongoose.Types.ObjectId,
            ref:  "user",
        }
    ],

    isCompleted:{
        type: Boolean,
        default: false,
    },
});

const projectSchema = new mongoose.Schema({

    title:{
        type: String,
        required: true,
        trim: true,
    },

    description:{
        type: String,
        required: true,
        trim: true,
    },

    author:{
        type: mongoose.Types.ObjectId,
        ref:  "user",
        required: true,
    },

    members:[
        {
            type: mongoose.Types.ObjectId,
            ref:  "user",
        }
    ],

    task:[taskSchema],
});



module.exports = mongoose.model("Project", projectSchema)