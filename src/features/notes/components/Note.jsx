import { useDispatch, useSelector } from "react-redux";
import { updateNote } from "../reducers/noteReducer";

const Note = ({note})=>{
    const dispatch = useDispatch();
    const notes = useSelector(state=>state.notes);

    const handleClick = (id)=>{
        const note = notes.find(n=>n.id === id);
        const noteChanged = {...note, important: !note.important};
        dispatch(updateNote(noteChanged));
    }

    return(
        <li onClick={()=>handleClick(note.id)}>
            {note.content} <strong>{note.important?'important':''}</strong>
        </li>
    );
}

export default Note;