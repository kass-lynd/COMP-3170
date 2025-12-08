export default function AddButton({ onClick }) {
    return (
        <button className='add-btn' onClick={onClick}>
            <span className='add-icon'>+</span>
            <span className='add-text'>Add Book</span>
        </button>
    );
}
