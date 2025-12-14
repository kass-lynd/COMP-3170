export default function AddModal({ onClose, onAdd }) {
    function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const book = {
            title: formData.get("title") || "",
            author: formData.get("author") || "",
            publisher: formData.get("publisher") || "",
            year: formData.get("year") || "",
            language: formData.get("language") || "",
            pages: formData.get("pages") || "",
            // provide reasonable defaults for display fields
            image: formData.get("image") || "",
            url: formData.get("url") || "",
            isbn13: formData.get("isbn13") || String(Date.now()),
            price: formData.get("price") || "$0.00",
            selected: false,
        };

        onAdd?.(book);
        onClose();
    }

    return (
        <div className='modal-overlay' onClick={onClose}>
            <div className='modal' onClick={(e) => e.stopPropagation()}>
                <h2>Add New Book</h2>
                <form onSubmit={handleSubmit}>
                    <label>
                        Title
                        <input name='title' type='text' required />
                    </label>
                    <label>
                        Author
                        <input name='author' type='text' required />
                    </label>
                    <label>
                        Publisher
                        <input name='publisher' type='text' />
                    </label>
                    <label>
                        Publication Year
                        <input name='year' type='number' />
                    </label>
                    <label>
                        Language
                        <input name='language' type='text' />
                    </label>
                    <label>
                        Pages
                        <input name='pages' type='number' />
                    </label>
                    <label>
                        Store / Cover URL
                        <input name='url' type='url' placeholder='https://itbook.store/books/...' />
                    </label>

                    <div className='modal-actions'>
                        <button type='button' onClick={onClose}>
                            Cancel
                        </button>
                        <button type='submit'>Submit</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
