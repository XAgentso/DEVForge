import { configureStore, createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null, token: null },
    reducers: {
        setAuth: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
        }
    }
});

const gigSlice = createSlice({
    name: 'gigs',
    initialState: { items: [], loading: false },
    reducers: {
        setGigs: (state, action) => {
            state.items = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    }
});

export const { setAuth, logout } = authSlice.actions;
export const { setGigs, setLoading } = gigSlice.actions;

export const store = configureStore({
    reducer: {
        auth: authSlice.reducer,
        gigs: gigSlice.reducer
    }
});
