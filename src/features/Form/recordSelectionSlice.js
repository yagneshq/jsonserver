import { createSlice } from "@reduxjs/toolkit";


const initialState = []
const recordSelectionSlice = createSlice({
    name: 'recordSelection',
    initialState,
    reducers: {
        selectionByID: (state, action) => {
            if (state.includes(action.payload)) {
                state.splice(action.payload, 1)
            } else {
                state.push(action.payload)
            }
        },

        selectionByIDs: (state, action) => {
            return action.payload
        },




        // action = array 
        // handleSelectAll: (state, action) => {
        //     state.push(...action.payload)
        // },
        // selectSpeficCheckboxes: (state, action) => {
        //     return action.payload
        // },
        // // unselect all checkboxes
        // handleUnselectAll: (state) => {
        //     state.length = 0;
        // },

    }
})
export const { selectionByID, selectionByIDs } = recordSelectionSlice.actions
export default recordSelectionSlice.reducer