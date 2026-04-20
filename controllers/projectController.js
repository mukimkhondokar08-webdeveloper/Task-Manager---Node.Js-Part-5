const projectSchema = require("../models/projectSchema");

const createProject =async (req, res) =>{
const{ title, description } = req.body;
    try {
        const project =await projectSchema({
            title,
            description,
            author: req.user.id,
        });
        await project.save();
        res.status(201).send({ message: "Project created successfully"});
    }
    
    catch (error) {
        res.status(500).send({ message: "Error creating project"});
    }
};

module.exports = { createProject }