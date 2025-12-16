import React from 'react';
import SectionTitle from './SectionTitle';
import NoteItem from './NoteItem';

export default function NoteActiveList({ notes, onDelete, onArchived }) {
    return (
        <>
            <div className="active-note__container">
                {notes && notes.length > 0
                    ? notes.map((note) => <NoteItem key={note.id} note={note} onDelete={onDelete} onArchived={onArchived} />)
                    : <p className="notes-empty">Tidak ada notes</p>}
            </div>
        </>
    )
}