import { useSelector } from "react-redux";
import Note from "./Note";
import { useNotes } from "../hooks/useNotes";

const Notes = ()=>{
    const {loading} = useNotes();
    const notes = useSelector(state=>{
        switch(state.filter){
            case "IMPORTANT":
                return state.notes.filter(note=>note.important);
            case "NONIMPORTANT":
                return state.notes.filter(note=>!note.important);
            default:
                return state.notes; 
        }
    });
    if( loading ){
        return <p>Cargando notas...</p>
    }
    return(
        <ul>
            {
                notes.map(note=><Note key={note.id} note={note}/>)
            }
        </ul>
    );
}

export default Notes;