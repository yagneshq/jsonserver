import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const saveSlice = createSlice({
    name: 'save',
    initialState,
    reducers: {
        saveData: (state, action) => {
            return action.payload;
        },
        addData: (state, action) => {
            state.push(action.payload);
        },
        deleteDataByID: (state, action) => {
            state.splice(action.payload, 1);
        },
        deleteDataByMultipleIDs: (state, action) => {
            action.payload.forEach((element) => {
                state.splice(element, 1);
            })
        },
        updateDataByID: (state, action) => {
            const { id, newRecord } = action.payload;
            state[id] = newRecord;
        }
    }
});

export const { addData, saveData, deleteDataByID, deleteDataByMultipleIDs, updateDataByID } = saveSlice.actions

export default saveSlice.reducer;