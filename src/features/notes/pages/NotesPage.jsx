
import NoteForm from "../components/NoteForm";
import Notes from "../components/Notes";
import VisibilityFilter from "../components/VisibilityFilter";

export const NotesPage = ()=>{
    return (
        <>
            <VisibilityFilter/>
            <NoteForm/>
            <Notes/>
        </>
    );
}