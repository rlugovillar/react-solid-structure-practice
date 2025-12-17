import { createSlice } from "@reduxjs/toolkit";
import noteService from "../services/noteService";

const initialState =[
    {
    content: 'reducer defines how redux store works',
    important: true,
    id: 1,
  },
  {
    content: 'state of store can contain any data',
    important: false,
    id: 2,
  },
];

const algoSlice = createSlice({
    name: 'algo',
    initialState,
    reducers:{
        createAlgo(state, action){
            const content = action.payload;
            const newAlgo = {
                important:true,
                content
            }
            return state.concat(newAlgo);
        },
        setAlgo(state, action){
            return action.payload;
        }
    }
});

const {setAlgo} = algoSlice.actions;
export const {createAlgo} = algoSlice.actions;

export const initializeAlgo = ()=>{
    return async (dispatch)=>{
        const notes = await noteService.getAll();
        dispatch(setAlgo(notes));
    }
}


export default algoSlice.reducer;