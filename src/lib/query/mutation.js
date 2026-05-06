import {useMutation} from "@tanstack/react-query";
import {createUser, loginUser} from "../api/index.js";
import {toast} from "react-toastify";
import {useNavigate} from "@tanstack/react-router";
import {setCookie} from "../utils/cookieManger.js";
import {useUserContext} from "./Context.jsx";


export const useCreateUser = () => {
    const navigate = useNavigate();


    return useMutation({
        mutationFn: (data) => createUser(data),
        onSuccess: () => {
            toast.success("Account created successfully.");
            navigate({to: "/auth/signin"});
        },
        onError: (error) => {
            toast.error(error.message || "Account creation failed.");
        }
    })
}


export const useLoginUser = () => {
    const navigate = useNavigate();
    const {setUser} = useUserContext();

    return useMutation({
        mutationFn: (data) => loginUser(data),
        onSuccess: (data) => {
            setCookie('accessToken', data.accessToken);
            setCookie('refreshToken', data.refreshToken);
            setUser(data.user);
            toast.success("User logged successfully.");
            navigate({to: "/"});
        },
        onError: (error) => {
            toast.error(error.message || "Login failed.");
        }
    });
}
