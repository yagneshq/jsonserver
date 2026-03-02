import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    name: 'insert',
    id: 0,
    isSuccess: false
}

const formMode = createSlice({
    name: 'formMode',
    initialState,
    reducers: {
        insertMode: (state) => {
            state.name = 'insert'
        },
        updateMode: (state, action) => {
            state.name = 'update'
            state.id = action.payload
        },
        successMode: (state) => {
            state.isSuccess = true;
        },
        clearMode: (state) => {
            state.name = 'insert';
            state.id = 0;
            state.isSuccess = false;
        }
    }
})

export const { insertMode, updateMode, successMode, clearMode } = formMode.actions
export default formMode.reducer
