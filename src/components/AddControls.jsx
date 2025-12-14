import AddButton from "./AddButton";

export default function AddControls({ onOpenModal, onDeleteSelected, onUpdateSelected }) {
    return (
        <div className='add-controls'>
            <AddButton onClick={onOpenModal} />

            <div className='controls-row'>
                <button type='button' className='action-btn' onClick={onUpdateSelected}>
                    Update
                </button>
                <button type='button' className='action-btn danger' onClick={onDeleteSelected}>
                    Delete
                </button>
            </div>
        </div>
    );
}
