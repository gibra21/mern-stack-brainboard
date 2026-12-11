import { useEffect } from "react";
import { useState } from "react"
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import api from "../lib/axios";
import { LoaderIcon } from "lucide-react";
import { ArrowLeftIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";

const NoteDetailPage = () => {

    const [note, setNotes] = useState(null);
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const navigate = useNavigate();

    // useParams allows us to get the id for the notes card
    // the {id} comes from  <Route path="/note/:id" element={<NoteDetailPage />} />
    const { id } = useParams()

    // this use effcect will run everytime the id changes
    useEffect(() => {
        const fetchNote = async () => {
            try {
                const res = await api.get(`/notes/${id}`)
                setNotes(res.data)
            } catch (error) {
                console.log('could not get the note', error)
                toast.error('failed to fetch the note')
            } finally {
                setLoading(false)
            }
        };

        fetchNote()
    }, [id])


    const handleDelete = async() => {
        if(!window.confirm('Do you want to delete this note? ')) return;
        try {
            await api.delete(`/notes/${id}`)
            toast.success('Note has been deleted')
            navigate('/')
        } catch (error) {
            console.log('error deleting the note', error)
            toast.error('failed to delete the note')
        } 

    }

    const handleSave = async() => {
        if(!note.title.trim() || !note.content.trim()){
            toast.error("Please add a title or content")
            return;
        }

        setSaving(true)

        try {
            await api.put(`/notes/${id}`, note)
            toast.success('note has been updated')
            navigate('/')
        } catch (error) {
            console.log('note cant be saved', error)
            toast.error('not able to save note')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <LoaderIcon className="animate-spin size-10" />
            </div>
        )
    }



    return (
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8">
                <Link to={'/'} className='btn btn-ghost mb-6'>
                    <ArrowLeftIcon className='size-5' />
                    Back to notes
                </Link>
                <button className='btn btn-ghost btn-xs text-error' onClick={(e) => handleDelete(e, note._id)}>
                    <Trash2Icon className='size-4' />
                </button>
            </div>

            <div className="card bg-base-100">
                <div className="card-body">
                    <label className='label'>
                        <span className='label-text'>Title</span>
                    </label>
                    <input type='text' placeholder='Title Card' value={note.title} className='input input-bordered' onChange={(e) => setTitle({ ...note, title: e.target.value })}></input>
                </div>

                <label className='label'>
                    <span className='label-text'>Content</span>
                </label>
                <input type='text' placeholder='Title Card' value={note.content} className='input input-bordered' onChange={(e) => setContent({...note, content: e.target.value})}></input>
            </div>

            <div className="card-actions justify-end">
                <button className="btn btn=primary" disabled={saving} onClick={handleSave}>
                    {saving ? "saving..." : 'Save Changes'}
                </button>
            </div>

        </div>
    )
}

export default NoteDetailPage