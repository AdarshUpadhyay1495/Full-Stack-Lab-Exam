const mongoose = require("mongoose");
const noteSchema = new mongoose.Schema({
    name: String,
    marks: Number,
    course: String
});
const noteModel = mongoose.model("note", noteSchema);
module.exports = noteModel; 

// {
// name: String,
// marks: Number,
// course: String
// }