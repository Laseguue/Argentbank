import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { login as apiLogin, getProfile as apiGetProfile, updateProfile as apiUpdateProfile, clearToken, getToken } from '../../services'

const initialState = {
  isAuthenticated: !!getToken(),
  user: null,
  status: 'idle',
  error: null,
  rememberMe: false,
  rememberedCredentials: null
}

export const login = createAsyncThunk('auth/login', async ({ email, password }, thunkAPI) => {
  try {
    const res = await apiLogin({ email, password })
    return res
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.message || 'Login failed')
  }
})

export const fetchProfile = createAsyncThunk('auth/fetchProfile', async (_, thunkAPI) => {
  try {
    const res = await apiGetProfile()
    return res?.body || res
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.message || 'Profile fetch failed')
  }
})

export const updateProfile = createAsyncThunk('auth/updateProfile', async ({ firstName, lastName }, thunkAPI) => {
  try {
    const res = await apiUpdateProfile({ firstName, lastName })
    return res?.body || res
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.message || 'Profile update failed')
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      clearToken()
      state.isAuthenticated = false
      state.user = null
      state.status = 'idle'
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.isAuthenticated = true
        const { rememberMe, email, password } = action.meta?.arg || {}
        state.rememberMe = !!rememberMe
        if (rememberMe) {
          state.rememberedCredentials = { email, password }
        } else {
          state.rememberedCredentials = null
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Login failed'
      })
      .addCase(fetchProfile.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
        state.isAuthenticated = true
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Profile fetch failed'
        state.isAuthenticated = false
        state.user = null
      })
      .addCase(updateProfile.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const updated = action.payload || {}
        state.user = { ...(state.user || {}), ...updated }
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Profile update failed'
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer


