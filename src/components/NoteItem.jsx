import React from 'react';
import { showFormattedDate } from '../utils';

export default function NoteItem({ note, onDelete, onArchived }) {
    return (
        <div className="note-item__container">
            <div className="note-item__header">
                <h3>{note.title}</h3>
                <p>{showFormattedDate(note.createdAt)}</p>
            </div>

            <div className="note-item__body">
                <p>{note.body}</p>
            </div>

            <div className="note-item__footer">
                <button onClick={() => onArchived(note.id)}><i className="fa-regular fa-circle-check"></i></button>
                <button onClick={() => onDelete(note.id)}><i className="fa-solid fa-trash-can"></i></button>
            </div>

        </div>
    )
}