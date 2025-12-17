import { createSlice } from "@reduxjs/toolkit";
import noteService from "../services/noteService";

const noteSlice = createSlice({
    name: 'notes',
    initialState:[],
    reducers:{
        setNotes(state, action){
            return action.payload;
        },
        addNote(state, action){
            const newNote = action.payload;
            return state.concat(newNote);
        },
        update(state, action){
            const changedNote = action.payload;
            return state.map(n=>n.id !== changedNote.id ? n : changedNote);
        },
    }
});


//Los actions creators del reducer ya no se exportan más, solo son usados internamente en las acciones asíncronas.
const {addNote, update} = noteSlice.actions;
export const {setNotes} = noteSlice.actions;

export const initializeNotes = ()=>{
    return async (dispatch)=>{
        const notes = await noteService.getAll();
        dispatch(setNotes(notes));
    }
}

export const createNote = (newNote)=>{
    return async (dispatch)=>{
        const noteCreated = await noteService.create(newNote);
        dispatch(addNote(noteCreated));
    }
}

export const updateNote = (noteToChange)=>{
    return async (dispatch)=>{
        const noteUpdated = await noteService.update(noteToChange);
        dispatch(update(noteUpdated));
    }
}
export default noteSlice.reducer;