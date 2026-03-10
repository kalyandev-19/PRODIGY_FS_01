const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true
        },
        position: {
            type: String,
            required: [true, 'Please add a position']
        },
        department: {
            type: String,
            required: [true, 'Please add a department']
        },
        salary: {
            type: Number,
            required: [true, 'Please add a salary']
        },
        phoneNumber: {
            type: String,
        },
        joiningDate: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Employee', employeeSchema);
