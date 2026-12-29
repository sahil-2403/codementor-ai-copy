import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../../../api/authApi.js';

// The Axios response interceptor handles expired access tokens and retries /auth/me.
const getSessionUser = async () => {
  try {
    const data = await authApi.me();
    return data.user;
  } catch {
    return null;
  }
};

export const initializeSession = createAsyncThunk(
  'auth/initializeSession',
  async () => getSessionUser(),
  {
    condition: (arg, { getState }) => getState().auth.status !== 'loading'
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (payload) => {
    const data = await authApi.login(payload);
    return data.user;
  }
);

export const googleLoginUser = createAsyncThunk(
  'auth/googleLogin',
  async (credential) => {
    const data = await authApi.googleLogin(credential);
    return data.user;
  }
);

export const googleRegisterUser = createAsyncThunk(
  'auth/googleRegister',
  async (credential) => {
    const data = await authApi.googleRegister(credential);
    return data.user;
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async ({ logoutFromAllDevices = false } = {}) => (
    logoutFromAllDevices
      ? authApi.logoutAll()
      : authApi.logout()
  )
);
