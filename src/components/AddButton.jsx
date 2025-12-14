export default function AddButton({ onClick }) {
    return (
        <button className='add-btn' type='button' onClick={onClick}>
            <span className='add-icon'>+</span>
            <span className='add-text'>Add Book</span>
        </button>
    );
}
