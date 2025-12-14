export default function Product({ image, name, price, author, isbn, url, onToggleSelect, selected }) {
    const detailsUrl = url || `https://itbook.store/books/${isbn}`;

    function handleToggle() {
        onToggleSelect?.(isbn);
    }

    return (
        <div className={`product ${selected ? 'selected' : ''}`} onClick={handleToggle}>
            {image ? (
                <img src={image} alt={name} />
            ) : (
                <div className="img-placeholder" aria-hidden>
                    <div className="img-placeholder-content">No Image</div>
                </div>
            )}

            <p>
                <span className='pr-name'>{name}</span>
                <span className='pr-author'>{author || 'Unknown author'}</span>
                <span className='pr-price'>{price}</span>
                <a href={detailsUrl} target='_blank' rel='noopener noreferrer' className='pr-link' onClick={(e) => e.stopPropagation()}>
                    View Details
                </a>
            </p>
        </div>
    );
}
