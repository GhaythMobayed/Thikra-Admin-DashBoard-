// ** Redux Imports
import { createSlice } from '@reduxjs/toolkit'


const initialAccessToken = () => {
    const item = window.localStorage.getItem('token')
    return item ? JSON.parse(item) : ""
}

const initialUser = () => {
    const item = window.localStorage.getItem('user')
    return item ? JSON.parse(item) : ""
}
const initialRefreshToken = () => {
    const item = window.localStorage.getItem('refreshToken')
    return item ? JSON.parse(item) : ""
}

const initialLanguage = () => {
    const item = window.localStorage.getItem('language')
    return item ? JSON.parse(item) : "en"
}

const initialBackEndLanguage = () => {
    const item = window.localStorage.getItem('backEndLanguage')
    return item ? JSON.parse(item) : [
        {
            code: "en",
            name: "English",
            isRtl: false
          }
    ]
}

const initialAdminRole = () => {
    const item = window.localStorage.getItem('adminRole')
    return item ? JSON.parse(item) : null
}

export const AuthReducerSlice = createSlice({
    name: 'AuthReducer',
    initialState: {
        accessToken: initialAccessToken(),
        user: initialUser(),
        refreshToken : initialRefreshToken(),
        themeDark:true,
        language: initialLanguage(),
        backEndLanguage: initialBackEndLanguage(),
        adminRole: initialAdminRole(),
    },
    reducers: {
        handleAccessToken: (state, action) => {
            state.accessToken = action.payload
            window.localStorage.setItem('token', JSON.stringify(action.payload))
        },
        handleUser: (state, action) => {
            state.user = action.payload
            window.localStorage.setItem('user', JSON.stringify(action.payload))
        },
        handleRefreshToken: (state, action) => {
            state.refreshToken = action.payload
            window.localStorage.setItem('refreshToken', JSON.stringify(action.payload))
        },
        handleThemeDark: (state, action) => {
            state.themeDark = action.payload
        },
   
        handleLanguage: (state, action) => {
            state.language = action.payload
            window.localStorage.setItem('language', JSON.stringify(action.payload))
        },
        handleBackEndLanguage: (state, action) => {
            state.backEndLanguage = action.payload
            window.localStorage.setItem('backEndLanguage', JSON.stringify(action.payload))
        },
        handleAdminRole: (state, action) => {
            state.adminRole = action.payload
            window.localStorage.setItem('adminRole', JSON.stringify(action.payload))
        },
   

    }
})

export const {
    handleAccessToken,
    handleUser,
    handleRefreshToken,
    handleThemeDark,
    handleLanguage,
    handleBackEndLanguage,
    handleAdminRole
} = AuthReducerSlice.actions

export default AuthReducerSlice.reducer
