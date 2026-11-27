import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../api/client';

const savedToken = (() => { try { return localStorage.getItem('medinest_token'); } catch { return null; } })();

export const register = createAsyncThunk('auth/register', async (body, { rejectWithValue }) => {
  try {
    const result = await apiRequest('/auth/register', { method: 'POST', body });
    localStorage.setItem('medinest_token', result.token);
    return result;
  } catch (error) { return rejectWithValue(error.message); }
});
export const login = createAsyncThunk('auth/login', async (body, { rejectWithValue }) => {
  try {
    const result = await apiRequest('/auth/login', { method: 'POST', body });
    localStorage.setItem('medinest_token', result.token);
    return result;
  } catch (error) { return rejectWithValue(error.message); }
});
export const loadCurrentUser = createAsyncThunk('auth/me', async (_, { getState, rejectWithValue }) => {
  try { return await apiRequest('/auth/me', { token: getState().auth.token }); }
  catch (error) { return rejectWithValue(error.message); }
});
export const saveProfile = createAsyncThunk('auth/saveProfile', async (body, { getState, rejectWithValue }) => {
  try { return await apiRequest('/users/me', { method: 'PATCH', token: getState().auth.token, body }); }
  catch (error) { return rejectWithValue(error.message); }
});
export const saveAvatar = createAsyncThunk('auth/saveAvatar', async (file, { getState, rejectWithValue }) => {
  try {
    const body = new FormData(); body.append('avatar', file);
    return await apiRequest('/users/me/avatar', { method: 'POST', token: getState().auth.token, body });
  } catch (error) { return rejectWithValue(error.message); }
});

const slice = createSlice({
  name: 'auth',
  initialState: { token: savedToken, user: null, status: 'idle', error: null },
  reducers: {
    logout(state) { state.token = null; state.user = null; state.status = 'idle'; try { localStorage.removeItem('medinest_token'); } catch { /* browser storage unavailable */ } },
    clearAuthError(state) { state.error = null; }
  },
  extraReducers: (builder) => {
    builder.addCase(register.fulfilled, (state, action) => { state.token = action.payload.token; state.user = action.payload.user; state.status = 'succeeded'; state.error = null; });
    builder.addCase(login.fulfilled, (state, action) => { state.token = action.payload.token; state.user = action.payload.user; state.status = 'succeeded'; state.error = null; });
    builder.addCase(loadCurrentUser.fulfilled, (state, action) => { state.user = action.payload.user; state.status = 'succeeded'; });
    builder.addCase(loadCurrentUser.rejected, (state, action) => {
      state.user = null; state.status = 'failed'; state.error = action.payload;
      // Avoid keeping an invalid or expired authentication token around.
      if (action.payload?.toLowerCase().includes('session') || action.payload?.toLowerCase().includes('log in') || action.payload?.toLowerCase().includes('account')) {
        state.token = null; try { localStorage.removeItem('medinest_token'); } catch { /* noop */ }
      }
    });
    for (const thunk of [register, login, loadCurrentUser, saveProfile, saveAvatar]) {
      builder.addCase(thunk.pending, (state) => { state.status = 'loading'; state.error = null; });
    }
    for (const thunk of [register, login, saveProfile, saveAvatar]) {
      builder.addCase(thunk.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; });
    }
    for (const thunk of [saveProfile, saveAvatar]) {
      builder.addCase(thunk.fulfilled, (state, action) => { state.user = action.payload.user; state.status = 'succeeded'; state.error = null; });
    }
  }
});
export const { logout, clearAuthError } = slice.actions;
export default slice.reducer;
