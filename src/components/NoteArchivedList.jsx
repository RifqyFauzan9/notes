import React from 'react';
import NoteItem from './NoteItem';

export default function NoteArchivedList({ notes, onDelete, onUnarchive }) {
    return (
        <div className="archived-note__container">
            {notes && notes.length > 0
                ? notes.map((note) => (
                    <NoteItem
                        key={note.id}
                        note={note}
                        onDelete={onDelete}
                        onArchived={onUnarchive}
                    />
                ))
                : <p className="notes-empty">Tidak ada catatan arsip</p>}
        </div>
    )
}
