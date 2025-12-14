export default function AddModal({ onClose, onAdd, initialData, onUpdate }) {
    const init = initialData || {};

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
            // preserve selected when editing, otherwise default to false
            selected: init && init.isbn13 ? init.selected ?? false : false,
        };

        if (init && init.isbn13) {
            onUpdate?.(book);
        } else {
            onAdd?.(book);
        }

        onClose();
    }

    return (
        <div className='modal-overlay' onClick={onClose}>
            <div className='modal' onClick={(e) => e.stopPropagation()}>
                <h2>Add New Book</h2>
                <form onSubmit={handleSubmit}>
                    <label>
                        Title
                        <input name='title' type='text' required defaultValue={init.title || ""} />
                    </label>
                    <label>
                        Author
                        <input
                            name='author'
                            type='text'
                            required
                            defaultValue={init.author || ""}
                        />
                    </label>
                    <label>
                        Publisher
                        <input name='publisher' type='text' defaultValue={init.publisher || ""} />
                    </label>
                    <label>
                        Publication Year
                        <input name='year' type='number' defaultValue={init.year || ""} />
                    </label>
                    <label>
                        Language
                        <input name='language' type='text' defaultValue={init.language || ""} />
                    </label>
                    <label>
                        Pages
                        <input name='pages' type='number' defaultValue={init.pages || ""} />
                    </label>
                    <label>
                        Store / Cover URL
                        <input
                            name='url'
                            type='url'
                            placeholder='https://itbook.store/books/...'
                            defaultValue={init.url || ""}
                        />
                    </label>
                    <label>
                        Image URL
                        <input
                            name='image'
                            type='url'
                            placeholder='https://...'
                            defaultValue={init.image || ""}
                        />
                    </label>
                    <label>
                        ISBN13
                        <input name='isbn13' type='text' defaultValue={init.isbn13 || ""} />
                    </label>
                    <label>
                        Price
                        <input
                            name='price'
                            type='text'
                            placeholder='$0.00'
                            defaultValue={init.price || ""}
                        />
                    </label>

                    <div className='modal-actions'>
                        <button type='button' onClick={onClose}>
                            Cancel
                        </button>
                        <button type='submit'>{init && init.isbn13 ? "Update" : "Submit"}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
