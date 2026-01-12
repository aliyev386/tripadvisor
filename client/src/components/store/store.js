import { configureStore } from "@reduxjs/toolkit";
import placesReducer from "./slices/placesSlice"

export const store = configureStore({
    reducer: {
        placesState:placesReducer
    }
})