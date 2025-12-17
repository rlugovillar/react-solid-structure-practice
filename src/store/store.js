import { configureStore } from "@reduxjs/toolkit";
import noteReducer from "@features/notes/reducers/noteReducer";
import filterReducer from "@features/notes/reducers/filterReducer";

const store = configureStore({
    reducer: {
        notes: noteReducer,
        filter: filterReducer 
    }
});

export default store;