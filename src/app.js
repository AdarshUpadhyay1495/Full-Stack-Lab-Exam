const express = require('express');
const noteModel = require("./models/note.models")
const app = express();
app.use(express.json());
app.post("/students", async (req, res)=>{
    const data = req.body;
    await noteModel.create({
        name: data.name,
        marks: data.marks,
        course: data.course
    })
    res.status(201).json({
        message: "note created successfully"
    })
});
app.get("/students", async (req,res)=>{
    const notes = await noteModel.find();
    res.status(200).json({
        message: "notes fetched successfully",
        notes: notes
    })
});
app.get("/students/:id", async (req,res)=>{
    const id = req.params.id;
    const note = await noteModel.findById(id);
    res.status(200).json({
        message: "note fetched successfully",
        note: note
    })
});
app.delete("/students/:id", async (req,res)=>{
    const id = req.params.id;
    await noteModel.findOneAndDelete({
        _id: id
    })
    res.status(200).json({
        message: "note deleted successfully"
    })
})
app.patch("/students/:id", async (req,res)=>{
    const id = req.params.id;
    const { name, marks, course } = req.body;
    await noteModel.findOneAndUpdate(
        {_id: id}, { name, marks, course }
        )
    res.status(200).json({
        message: "note updated successfully"
    })
})

app.get("/students/topper", async (req,res)=>{
    const topStudent = await noteModel.find().sort({ marks: -1 }).limit(1);
    res.status(200).json({
        message: "top student fetched successfully",
        student: topStudent
    })
})  

module.exports = app;