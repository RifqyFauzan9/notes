import React from 'react';
import SectionTitle from './SectionTitle';

class NoteInput extends React.Component {
    constructor(props) {
        super(props);

        this.titleCharLimit = 70;

        this.state = {
            title: '',
            content: '',
        };

        this.onChangeHandler = this.onChangeHandler.bind(this);
        this.onSubmitHandler = this.onSubmitHandler.bind(this);
    }

    render() {
        const remainingChars = this.titleCharLimit - this.state.title.length;

        return (
            <div className="note-input__container">
                <div className="note-input__header">
                    <p>Sisa karakter: <span id="characterLeft">{remainingChars}</span></p>
                </div>

                <form className="note-input__form" onSubmit={this.onSubmitHandler}>
                    <input
                        type="text"
                        name="title"
                        id="noteTitle"
                        maxLength={this.titleCharLimit}
                        value={this.state.title}
                        onChange={this.onChangeHandler}
                        placeholder="Tulis judul note.."
                    />
                    <textarea
                        name="content"
                        id="noteContent"
                        value={this.state.content}
                        onChange={this.onChangeHandler}
                        placeholder="Tulis konten note.."
                        rows="5">
                    </textarea>
                    <button type="submit">Buat Catatan</button>
                </form>
            </div>
        )
    }

    onChangeHandler(event) {
        const { name, value } = event.target;

        this.setState({ [name]: value });
    }

    onSubmitHandler(event) {
        if (this.state.content.length < 20) {
            alert('Konten note tidak boleh kurang dari 20 kata.')
            event.preventDefault();
            return;
        }
        event.preventDefault();
        this.props.addNote(this.state);
        this.setState({ title: '', content: '' });
    }
}

export default NoteInput;
