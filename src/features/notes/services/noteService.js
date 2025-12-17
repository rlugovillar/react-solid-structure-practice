import apiClient from "@services/apiClient"

const getNotes= async ()=>{
    const res = await apiClient.get("/notes");
    return res.data;
}

const createNote = async (newNote)=>{
    const res = await apiClient.post("/notes", newNote);
    return res.data;
}

const removeNote = async (id)=>{
    const res = await apiClient.delete(`/notes/${id}`);
    return res.data;
}

const update = async (noteToChange)=>{
    const res = await apiClient.put(`/notes/${noteToChange.id}`, noteToChange);
    return res.data;
}

const noteService = {
    getAll: getNotes,
    create: createNote,
    remove: removeNote,
    update
}

export default noteService;