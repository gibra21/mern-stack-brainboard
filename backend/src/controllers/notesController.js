import Note from "../models/Note.js"

export async function getAllNotes (req, res) {
    try {
        // will give me every single note
        const notes = await Note.find().sort({createdAt: -1});
        res.status(200).json(notes)

    } catch (error) {
        console.error('error in getallnotes controller', error)
        res.status(500).send('internal server error')
    }
}

export async function createNote(req, res) {
    // if a user wants to create a note, they need to pass title and content from 
    // we get title and content from the schema
    try {
        // destrucuting the title and content from the schema and what is passed in the json body
        const {title, content} = req.body;
        // creating a new note
        const note = new Note({title, content})
        // must always save the note to the db
        const savedNote = await note.save()
        // now json will show the new note created instead of a basic message
        res.status(201).json(savedNote); 

    } catch (error) {
        console.error('error in createnote controller', error)
        res.status(500).send('internal server error')
    }

    }


export async function updateNote(req, res) {
    try {
        const {title, content} = req.body; 
        // using req.params.id so we know which note to update by there id ':/id' 
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {
            new: true // optional, will give u the new note with the updated fields
        })
        if(!updateNote) return res.status(404).json({message: 'note not found'})
        res.status(200).json({message: 'Note updated!'})
    } catch (error) {
        console.error('error in updatenote controller', error)
        res.status(500).send('internal server error')
    }
}

export async function deleteNote(req, res) {
    try {
        // deleting a note based on the id that is passed and making sure the correct id is deleted
        const deleteNote = await Note.findByIdAndDelete(req.params.id)
        if(!deleteNote) return res.status(404).json({message: 'note not found'})
        res.status(200).json({message: 'note has been deleted'})
    } catch (error) {
        console.error('error in deletenote controller', error)
        res.status(500).send('internal server error')
    }
}

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id)
        if(!note) return res.status(404).json({message: 'note not found'})
        res.status(202).json(note)

    } catch (error) {
        console.error('error in getnotebyid controller', error)
        res.status(500).send('internal server error')
    }
}