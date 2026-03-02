import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    name: "",
    dateOfBirth: "",
    city: "",
    state: "",
    country: "",
    hobby: { reading: false, dancing: false },
    gender: "",
    phone: "",
    email: "",
    address: "",
}

export const recordSlice = createSlice({
    name: 'record',
    initialState,
    reducers: {
        handleChange: (state, action) => {

            const { name, value, type, checked } = action.payload;

            if (type == 'checkbox') {
                state['hobby'][name] = checked;
            } else {
                state[name] = value
            }
        },
        fillRecord: (state, action) => {
            return action.payload
        },
        clearFormRecord: () => {
            return initialState
        }
    }
})

export const { handleChange, fillRecord, clearFormRecord } = recordSlice.actions;
export default recordSlice.reducer