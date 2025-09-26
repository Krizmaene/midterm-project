import React, { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useLocalStorage('studysph_user', null)

    const login = (username) => {
        const fakeUser = { id: 'u1', name: username }
        setUser(fakeUser)
    }

    const logout = () => setUser(null)

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}

export { AuthContext }