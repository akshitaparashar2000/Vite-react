import React, {createContext} from "react";

export const login = createContext();

const LoginContext = ({children})=>{
    return (
    <login.Provider value={true}>
     {children}
    </login.Provider>
    )
}
export default LoginContext;