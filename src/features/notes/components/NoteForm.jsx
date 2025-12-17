import Button from "@components/common/Button";
import { useDispatch } from "react-redux";
import { createNote } from "../reducers/noteReducer";

const NoteForm = ()=>{
    const dispatch = useDispatch();

    const handleSubmit = async (event)=>{
        event.preventDefault();
        const content = event.target.note.value;
        event.target.note.value = "";
        const newNote = {content, important:false};
        dispatch(createNote(newNote));
    }

    return(
        <>
            <h1>New note</h1>
            <form onSubmit={handleSubmit}>
            <input name="note"/>
            <Button type="submit" label="add"/>
        </form>
        </>
        
    );
}

export default NoteForm;