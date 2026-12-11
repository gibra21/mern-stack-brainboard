import mongoose from 'mongoose' 

// create schema 
// then we create the model

const noteSchema = mongoose.Schema({
    // every note will have a title
    title: {
        type: String, 
        required: true
    }, 
    content: {
        type: String, 
        required: true
    }, 
}, {timestamps: true}) 


// ceate a note model based off the noteschema
// each note will have a title, content and timestamp 
const Note = mongoose.model('Note', noteSchema)

export default Note; 