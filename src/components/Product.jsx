export default function Product({ image, name, price, isbn, url, onRemove, onToggleSelect, selected }) {
    const detailsUrl = url || `https://itbook.store/books/${isbn}`;

    function handleRemove(e) {
        e.stopPropagation();
        onRemove?.(isbn);
    }

    function handleToggle(e) {
        // allow clicks on inner controls without toggling
        onToggleSelect?.(isbn);
    }

    return (
        <div className={`product ${selected ? 'selected' : ''}`} onClick={handleToggle}>
            <img src={image} alt={name} />

            <p>
                <span className='pr-name'>{name}</span>
                <span className='pr-price'>{price}</span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <a href={detailsUrl} target='_blank' rel='noopener noreferrer' className='pr-link' onClick={(e) => e.stopPropagation()}>
                        View Details
                    </a>
                    <button className='remove-btn' type='button' onClick={handleRemove}>Remove</button>
                </div>
            </p>
        </div>
    );
}
