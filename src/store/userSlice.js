import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { onSubmitLogin } from '../api/api';

export const login = createAsyncThunk(
    'user/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await onSubmitLogin(credentials);
            const { token, ...userData } = response.data;

            localStorage.setItem('authToken', token);
            localStorage.setItem('user', JSON.stringify(userData));

            return response.data;
        } catch (err) {
            const message = err.response?.data?.error || 'Неверный email или пароль';
            return rejectWithValue(message);
        }
    }
);

export const logout = createAsyncThunk('user/logout', async () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
});

export const restoreSession = createAsyncThunk('user/restoreSession', async () => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');

    if (token && userData) {
        return JSON.parse(userData);
    }
    throw new Error('No session');
});

const userSlice = createSlice({
    name: 'user',
    initialState: {
        data: null,
        status: 'idle',
        error: null,
        isAuthenticated: false,
    },
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.data = action.payload;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
                state.isAuthenticated = false;
            })

            .addCase(logout.fulfilled, (state) => {
                state.data = null;
                state.isAuthenticated = false;
                state.status = 'idle';
                state.error = null;
            })

            .addCase(restoreSession.fulfilled, (state, action) => {
                state.data = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(restoreSession.rejected, (state) => {
                state.isAuthenticated = false;
                state.data = null;
            });
    },
});

export const { clearError } = userSlice.actions;
export default userSlice.reducer;