import { configureStore } from '@reduxjs/toolkit'
import recordReducer from '../features/Form/recordSlice'
import saveReducer from '../features/Form/saveSlice'
import recordSelectionReducer from '../features/Form/recordSelectionSlice'
import formModeReducer from '../features/Form/formMode'

const store = configureStore({
    reducer: {
        record: recordReducer,
        save: saveReducer,
        recordSelection: recordSelectionReducer,
        formMode: formModeReducer
    }
})

export default store 