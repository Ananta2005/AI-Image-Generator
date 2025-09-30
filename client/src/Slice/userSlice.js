import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios' 
import {toast} from 'react-toastify'

export const backendUrl = import.meta.env.VITE_BACKEND_URL


const initialState = {
    isAuthenticated : !!localStorage.getItem('token'),
    user: JSON.parse(localStorage.getItem('user')) || null,
    name: localStorage.getItem('name') || null,
    email: localStorage.getItem('email') || null,
    password: localStorage.getItem('password') || null,
    phone: localStorage.getItem('phone') || null,
    profilePhoto: localStorage.getItem('profilePhoto') || null,
    showLogin: false,
    status: 'idle',
    error: null,
    credit: 0,
}


export const fetchCredits = createAsyncThunk(
    'user/fetchCredits',
    async (_, {rejectWithValue}) => {
        try {
            const token = localStorage.getItem('token')

            if(!token)
                {
                    return rejectWithValue("Unauthorized: No token found")
                }

            const response = await axios.get(`${backendUrl}/api/user/credits`, {
                headers: {Authorization: `Bearer ${token}`},
            })


            if(!response.data.success)
            {
                throw new Error(response.data.message)
            }
            return response.data.credits
        }
        catch(error)
        {
            return rejectWithValue(error.message)
        }
    }
)



export const loginUser = createAsyncThunk (
    'user/loginUser',
     async ({ email, password }, { dispatch, rejectWithValue }) => {
        try {
            const response = await axios.post(`${backendUrl}/api/auth/login`, {email, password})
            const data = response.data

            if(!data.success)
            {
                throw new Error(data.message)
            }
        
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
            // localStorage.setItem('email', data.user.email)
            // localStorage.setItem('phone', data.user.phone)
            // localStorage.setItem('profilePhoto', data.user.profilePhoto)
            dispatch(fetchCredits())
            return data.user
        }
        catch(error)
        {
            return rejectWithValue(error.message)
        }
     }
)
// Updated async thunk for generateImage action
export const generateImage = createAsyncThunk(
    'user/generateImage',
    async ({ prompt }, { dispatch, rejectWithValue }) => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          return rejectWithValue('Unauthorized: No token found');
        }
  
        console.log('Dispatching image generation with prompt:', prompt); 
        const response = await axios.post(
          `${backendUrl}/api/image/generate-image`,
          { prompt },
          { headers: { Authorization: `Bearer ${token}` } }
        );
  
        const data = response.data;
  
        console.log('API Response Data:', data); 
  
        if (data.success) {
          dispatch(fetchCredits()); 
          return data.image; 
        } else {
          toast.error(data.message || 'Error generating image');
          dispatch(fetchCredits());
          if (data.creditBalance === 0) {
            return rejectWithValue('No credits left.');
          }
          return rejectWithValue(data.message);
        }
      } catch (error) {
        console.error('Error during image generation:', error);
        toast.error(error.response?.data?.message || 'Failed to generate image');
        return rejectWithValue(error.response?.data?.message || error.message);
      }
    }
  );
  
  // Redux Slice Reducers
  const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
      login: (state, action) => {
        state.isAuthenticated = true;
        state.user = action.payload;
        localStorage.setItem('user', JSON.stringify(action.payload));
        // localStorage.setItem('token', 'user_token');
      },
      logout: (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.credit = 0;
        localStorage.clear();  // Clear user-related data from localStorage
      },
      updateProfilePhoto: (state, action) => {
        state.profilePhoto = action.payload;
        localStorage.setItem('profilePhoto', action.payload);
      },
      setShowLogin: (state, action) => {
        state.showLogin = action.payload;
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(loginUser.pending, (state) => {
          state.status = 'loading';
        })
        .addCase(loginUser.fulfilled, (state, action) => {
          state.status = 'succeeded';
          state.isAuthenticated = true;
          state.user = action.payload;
        })
        .addCase(loginUser.rejected, (state, action) => {
          state.status = 'failed';
          state.error = action.payload;
        })
        .addCase(fetchCredits.pending, (state) => {
          state.status = 'loading';
        })
        .addCase(fetchCredits.fulfilled, (state, action) => {
          state.status = 'succeeded';
          state.credit = action.payload;
        })
        .addCase(fetchCredits.rejected, (state, action) => {
          state.status = 'failed';
          state.error = action.payload;
        })
        .addCase(generateImage.fulfilled, (state, action) => {
          state.status = 'succeeded';
          state.image = action.payload;  // Assuming you save the image URL here
        })
        .addCase(generateImage.rejected, (state, action) => {
          state.status = 'failed';
          state.error = action.payload;
        });
    },
  });
  
  export const { login, logout, updateProfilePhoto, setShowLogin } = userSlice.actions;
  export default userSlice.reducer;
  