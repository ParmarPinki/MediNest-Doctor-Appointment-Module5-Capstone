import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../api/client';

export const loadServices = createAsyncThunk('catalog/services', async (_, { rejectWithValue }) => {
  try { return (await apiRequest('/services')).services; }
  catch (error) { return rejectWithValue(error.message); }
});
export const loadDoctors = createAsyncThunk('catalog/doctors', async (_, { rejectWithValue }) => {
  try { return (await apiRequest('/doctors')).doctors; }
  catch (error) { return rejectWithValue(error.message); }
});
const slice = createSlice({
  name: 'catalog',
  initialState: { services: [], doctors: [], status: 'idle', doctorsStatus: 'idle', doctorsError: null, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadServices.pending, (state) => { state.status = 'loading'; });
    builder.addCase(loadServices.fulfilled, (state, action) => { state.status = 'succeeded'; state.services = action.payload; });
    builder.addCase(loadServices.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; });
    builder.addCase(loadDoctors.pending, (state) => { state.doctorsStatus = 'loading'; state.doctorsError = null; });
    builder.addCase(loadDoctors.fulfilled, (state, action) => { state.doctorsStatus = 'succeeded'; state.doctors = action.payload; });
    builder.addCase(loadDoctors.rejected, (state, action) => { state.doctorsStatus = 'failed'; state.doctorsError = action.payload; });
  }
});
export default slice.reducer;
