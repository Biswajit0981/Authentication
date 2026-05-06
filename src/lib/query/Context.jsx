import {createContext, useContext, useState} from "react";

export const UserContext = createContext();

export const useUserContext = () => {
    const query = useContext(UserContext);
    if (!query) {
        throw new Error("No query found. please use hook inde");
    }

    return query;
}


const Context = ({children}) => {
    const [user,  setUser] = useState(null);
    return (
       <UserContext value={{user, setUser}}>
           {children}
       </UserContext>
    )
}
export default Context
