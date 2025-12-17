import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setNotes } from "../reducers/noteReducer";
import noteService from "../services/noteService";

export const useNotes = ()=>{
    const dispacth = useDispatch();
    const [loading, setLoading] = useState(true);
    
    useEffect(()=>{
        console.log("Ejecucion useEffect");
        noteService.getAll()
            .then(notes=>{
                console.log("Retorno then");
                dispacth(setNotes(notes));
                setLoading(false);
            })
    }, [dispacth]);

    return {loading};
}