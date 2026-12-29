import { createSlice } from '@reduxjs/toolkit';
import {
  initializeSession,
  loginUser,
  googleLoginUser,
  googleRegisterUser,
  logoutUser
} from './authThunks.js';

const initialState = {
  user: null,
  status: 'idle'
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signOut: (state) => {
      state.user = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeSession.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(initializeSession.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(initializeSession.rejected, (state) => {
        state.status = 'failed';
        state.user = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(googleLoginUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(googleRegisterUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  }
});

export const { signOut } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => Boolean(state.auth.user);
export const selectAuthLoading = (state) =>
  state.auth.status === 'idle' || state.auth.status === 'loading';

export default authSlice.reducer;
