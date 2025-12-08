export default function Product({ image, name, price, isbn, url }) {
    const detailsUrl = url || `https://itbook.store/books/${isbn}`;

    return (
        <div className='product'>
            <img src={image} alt={name} />

            <p>
                <span className='pr-name'>{name}</span>
                <span className='pr-price'>{price}</span>
                <a href={detailsUrl} target='_blank' rel='noopener noreferrer' className='pr-link'>
                    View Details
                </a>
            </p>
        </div>
    );
}
