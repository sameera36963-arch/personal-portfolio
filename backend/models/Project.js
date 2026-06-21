const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    technologies: {
        type: String,
        required: true
    },
    github: {
        type: String
    },
    liveDemo: {
        type: String
    }
});

module.exports = mongoose.model("Project", ProjectSchema);