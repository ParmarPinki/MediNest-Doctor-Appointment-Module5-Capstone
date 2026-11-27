import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../api/client';

export const loadAppointments = createAsyncThunk('appointments/load', async (year, { getState, rejectWithValue }) => {
  try {
    const suffix = year ? `?year=${encodeURIComponent(year)}` : '';
    return (await apiRequest(`/appointments${suffix}`, { token: getState().auth.token })).appointments;
  } catch (error) { return rejectWithValue(error.message); }
});
export const bookAppointment = createAsyncThunk('appointments/book', async (body, { getState, rejectWithValue }) => {
  try { return (await apiRequest('/appointments', { method: 'POST', token: getState().auth.token, body })).appointment; }
  catch (error) { return rejectWithValue(error.message); }
});
export const cancelAppointment = createAsyncThunk('appointments/cancel', async (id, { getState, rejectWithValue }) => {
  try { await apiRequest(`/appointments/${id}/cancel`, { method: 'PATCH', token: getState().auth.token }); return id; }
  catch (error) { return rejectWithValue(error.message); }
});

const slice = createSlice({
  name: 'appointments',
  initialState: { items: [], status: 'idle', booking: 'idle', error: null },
  reducers: { clearAppointmentError(state) { state.error = null; } },
  extraReducers: (builder) => {
    builder.addCase(loadAppointments.pending, (state) => { state.status = 'loading'; state.error = null; });
    builder.addCase(loadAppointments.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; });
    builder.addCase(loadAppointments.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; });
    builder.addCase(bookAppointment.pending, (state) => { state.booking = 'loading'; state.error = null; });
    builder.addCase(bookAppointment.fulfilled, (state, action) => { state.booking = 'succeeded'; state.items.unshift(action.payload); });
    builder.addCase(bookAppointment.rejected, (state, action) => { state.booking = 'failed'; state.error = action.payload; });
    builder.addCase(cancelAppointment.fulfilled, (state, action) => {
      const item = state.items.find((a) => a._id === action.payload);
      if (item) item.status = 'cancelled';
    });
  }
});
export const { clearAppointmentError } = slice.actions;
export default slice.reducer;
