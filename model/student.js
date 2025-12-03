var mongoose = require('mongoose');
var studentSchema = mongoose.Schema({
    sname:String,
    rollno:Number,
    age:Number,
    dep:String
})
var studentModel = mongoose.model("student", studentSchema);
module.exports = studentModel;