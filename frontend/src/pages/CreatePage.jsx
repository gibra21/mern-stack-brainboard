import { ArrowLeftIcon } from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import api from '../lib/axios'

const CreatePage = () => {
    // keep tracking for what the user whats to type in 
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [loading, setLoading] = useState(false)


    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        // if(!title.trim() || !content.trim()){
        //     toast.error('All Fields Required')
        //     return;
        // }

        setLoading(true)
        try {
            // we use .post because we are tryng to create something
            await api.post('/notes', {
                // created an object for the title and conent
                title, 
                content
            });
            toast.success('Note created!')
            navigate('/')
        } catch(error) {
            if(error.response.status === 429){
                toast.error('Slow Down! You are creating notes to fast!', {
                    duration:4000 // 4000ms = 4 seconds
                })
            } else {
                toast.error('Failed to create note')
            }
        } finally{
            setLoading(false); 
        }
    }

  return (
    <div className='min-h-screen bg-base-200'>
        <div className='container mx-auto px-4 px-8 '>
            <div className='max-w-2xl mx-auto'>
                <Link to={'/'} className='btn btn-ghost mb-6'>
                    <ArrowLeftIcon className='size-5' />
                    Back to notes
                </Link>
                {/* building the card for the user to type in the title and content */}
                <div className='card bg-base-100'>
                    <div className='card-body'>
                        <h2 className='card-title text-2xl mb-4'>Create New Note</h2>
                        <form onSubmit={handleSubmit}>
                               {/* building the title */}
                            <div className='form-control mb-4'>
                                <label className='label'>
                                    <span className='label-text'>Title</span>
                                </label>
                                <input type='text' placeholder='Title Card' value={title} className='input input-bordered' onChange={(e) => setTitle(e.target.value)}></input>
                            </div>
                                {/* building the content */}
                            <div className='form-control mb-4'>
                                <label className='label'>
                                    <span className='label-text'>Content</span>
                                </label>
                                <input type='text' placeholder='Title Card' value={content} className='input input-bordered' onChange={(e) => setContent(e.target.value)}></input>
                            </div>


                            <div className="card-actions justify-end">
                                <button type='submit' className='btn btn-primary' disabled={loading}>
                                    {loading ? 'Creating...' : 'Create Note'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CreatePage