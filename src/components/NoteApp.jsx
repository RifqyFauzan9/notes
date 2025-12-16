import React from 'react';
import NoteHeader from './NoteHeader';
import NoteInput from './NoteInput';
import NoteActiveList from './NoteActiveList';
import NoteArchivedList from './NoteArchivedList';
import SectionTitle from './SectionTitle';

class NoteApp extends React.Component {
    constructor(props) {
        super(props);

        this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
        this.onArchivedNoteHandler = this.onArchivedNoteHandler.bind(this);
        this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
        this.onToggleArchiveVisibility = this.onToggleArchiveVisibility.bind(this);

        this.NOTES_KEY = 'NOTES';
        this.ARCHIVED_NOTES_KEY = 'ARCHIVED_NOTES';

        let notes = [];
        let archivedNotes = [];

        if (typeof Storage !== 'undefined') {
            const storedNotes = localStorage.getItem(this.NOTES_KEY);
            const storedArchivedNotes = localStorage.getItem(this.ARCHIVED_NOTES_KEY);

            if (storedNotes) {
                try {
                    notes = JSON.parse(storedNotes);
                } catch (error) {
                    console.error('Failed to parse notes from storage', error);
                }
            }

            if (storedArchivedNotes) {
                try {
                    archivedNotes = JSON.parse(storedArchivedNotes);
                } catch (error) {
                    console.error('Failed to parse archived notes from storage', error);
                }
            }
        }

        this.state = {
            notes,
            archivedNotes,
            showArchived: true,
        };
    }

    render() {
        const { notes, archivedNotes, showArchived } = this.state;

        return (
            <>
                <NoteHeader />
                <div className="section-title__row">
                    <SectionTitle title="Buat Catatan" />
                    <label className="archived-toggle">
                        <input
                            type="checkbox"
                            checked={showArchived}
                            onChange={this.onToggleArchiveVisibility}
                        />
                        Tampilkan arsip
                    </label>
                </div>
                <NoteInput addNote={this.onAddNoteHandler} />
                <SectionTitle title="Catatan Aktif" />
                <NoteActiveList
                    notes={notes}
                    onDelete={this.onDeleteNoteHandler}
                    onArchived={this.onArchivedNoteHandler}
                />
                {showArchived && (
                    <>
                        <SectionTitle title="Catatan Arsip" />
                        <NoteArchivedList
                            notes={archivedNotes}
                            onDelete={this.onDeleteNoteHandler}
                            onUnarchive={this.onArchivedNoteHandler}
                        />
                    </>
                )}
            </>
        );
    }

    onAddNoteHandler({ title, content }) {
        this.setState((previousState) => {
            const note = {
                id: +new Date(),
                title,
                body: content,
                createdAt: new Date().toISOString(),
                archived: false,
            };
            const newNotes = [
                note,
                ...previousState.notes,
            ];

            if (typeof Storage !== 'undefined') {
                localStorage.setItem(this.NOTES_KEY, JSON.stringify(newNotes));
            }

            return { notes: newNotes };
        });
    }

    onArchivedNoteHandler(id) {
        this.setState((previousState) => {
            const noteInActive = previousState.notes.find(note => note.id === id);

            if (noteInActive) {
                const updatedNotes = previousState.notes.filter(note => note.id !== id);
                const updatedArchivedNotes = [
                    ...previousState.archivedNotes,
                    { ...noteInActive, archived: true },
                ];

                if (typeof Storage !== 'undefined') {
                    localStorage.setItem(this.NOTES_KEY, JSON.stringify(updatedNotes));
                    localStorage.setItem(this.ARCHIVED_NOTES_KEY, JSON.stringify(updatedArchivedNotes));
                }

                return {
                    notes: updatedNotes,
                    archivedNotes: updatedArchivedNotes,
                };
            }

            const noteInArchived = previousState.archivedNotes.find(note => note.id === id);

            if (!noteInArchived) {
                return null;
            }

            const restoredNotes = [
                ...previousState.notes,
                { ...noteInArchived, archived: false },
            ];
            const remainingArchivedNotes = previousState.archivedNotes.filter(note => note.id !== id);

            if (typeof Storage !== 'undefined') {
                localStorage.setItem(this.NOTES_KEY, JSON.stringify(restoredNotes));
                localStorage.setItem(this.ARCHIVED_NOTES_KEY, JSON.stringify(remainingArchivedNotes));
            }

            return {
                notes: restoredNotes,
                archivedNotes: remainingArchivedNotes,
            };
        });
    }

    onDeleteNoteHandler(id) {
        this.setState((previousState) => {
            const updatedNotes = previousState.notes.filter(note => note.id !== id);
            const updatedArchivedNotes = previousState.archivedNotes.filter(note => note.id !== id);

            if (typeof Storage !== 'undefined') {
                localStorage.setItem(this.NOTES_KEY, JSON.stringify(updatedNotes));
                localStorage.setItem(this.ARCHIVED_NOTES_KEY, JSON.stringify(updatedArchivedNotes));
            }

            return {
                notes: updatedNotes,
                archivedNotes: updatedArchivedNotes,
            };
        });
    }

    onToggleArchiveVisibility(event) {
        this.setState({ showArchived: event.target.checked });
    }
}

export default NoteApp;
