import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { authApi } from '../api/authApi.js';
import {
  selectAuthLoading,
  selectCurrentUser,
  selectIsAuthenticated
} from '../store/features/auth/authSlice.js';
import {
  loginUser,
  googleLoginUser,
  googleRegisterUser
} from '../store/features/auth/authThunks.js';

export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const isLoading = useSelector(selectAuthLoading);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const login = useCallback(
    (payload) => dispatch(loginUser(payload)).unwrap(),
    [dispatch]
  );

  const googleLogin = useCallback(
    (credential) => dispatch(googleLoginUser(credential)).unwrap(),
    [dispatch]
  );

  const googleRegister = useCallback(
    (credential) => dispatch(googleRegisterUser(credential)).unwrap(),
    [dispatch]
  );

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    googleLogin,
    register: authApi.register,
    googleRegister,
    verifyEmail: authApi.verifyEmail,
    resendVerification: authApi.resendVerification
  };
};
