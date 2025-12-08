import { useState } from "react";

export default function AddBookModal({ onClose }) {
    const [formData, setFormData] = useState({
        title: "",
        author: "",
        publisher: "",
        publicationYear: "",
        language: "",
        pages: "",
    });

    function handleInputChange(e) {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        // Close modal on submit (form validation/submission logic can be added here)
        onClose();
    }

    return (
        <div className='modal-overlay' onClick={onClose}>
            <div className='modal-dialog' onClick={(e) => e.stopPropagation()}>
                <div className='modal-header'>
                    <h2>Add New Book</h2>
                    <button className='modal-close' onClick={onClose}>
                        &times;
                    </button>
                </div>
                <form onSubmit={handleSubmit} className='modal-form'>
                    <div className='form-group'>
                        <label htmlFor='title'>Title</label>
                        <input
                            type='text'
                            id='title'
                            name='title'
                            value={formData.title}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='author'>Author</label>
                        <input
                            type='text'
                            id='author'
                            name='author'
                            value={formData.author}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='publisher'>Publisher</label>
                        <input
                            type='text'
                            id='publisher'
                            name='publisher'
                            value={formData.publisher}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='publicationYear'>Publication Year</label>
                        <input
                            type='number'
                            id='publicationYear'
                            name='publicationYear'
                            value={formData.publicationYear}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='language'>Language</label>
                        <input
                            type='text'
                            id='language'
                            name='language'
                            value={formData.language}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor='pages'>Pages</label>
                        <input
                            type='number'
                            id='pages'
                            name='pages'
                            value={formData.pages}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className='form-actions'>
                        <button type='submit' className='btn-submit'>
                            Add Book
                        </button>
                        <button type='button' className='btn-cancel' onClick={onClose}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
