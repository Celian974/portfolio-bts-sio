const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

adminSchema.pre('save', async function() {
    const admin = this;
    if (!admin.isModified('password')) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    admin.password = await bcrypt.hash(admin.password, salt);
    return;
});

module.exports = mongoose.model('Admin', adminSchema);