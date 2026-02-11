import React, {useContext}from "react";
import { login } from "../Context/LoginContext";

const Child = ()=>{
    const logins = useContext(login);
    console.log(logins);
return <h1>Child component</h1>
}
export default Child;