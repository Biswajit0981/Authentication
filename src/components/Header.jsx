import {Link, useNavigate} from "@tanstack/react-router";
import {useUserContext} from "../lib/query/Context.jsx";
import {clearCookie, getCookie} from "../lib/utils/cookieManger.js";
import {toast} from "react-toastify";

const Header = () => {
    const navigate = useNavigate();
    const {user, setUser} = useUserContext();
    const isLoggedIn = Boolean(user || getCookie("accessToken"));
    const activeProps = {
        className: "active"
    };

    function handleLogout() {
        clearCookie("accessToken");
        clearCookie("refreshToken");
        setUser(null);
        toast.success("Logged out successfully.");
        navigate({to: "/auth/signin"});
    }

    return (
        <header className="cat-claw glass">
            <Link to="/" activeOptions={{exact: true}}>
                <h1>Chai Auth <span>Service</span></h1>
            </Link>
            <nav className="links" aria-label="Main navigation">
                {isLoggedIn ? (
                    <button type="button" onClick={handleLogout}>Logout</button>
                ) : (
                    <>
                        <Link to="/auth/signin" activeProps={activeProps}>Login</Link>
                        <Link to="/auth/signup" activeProps={activeProps}>Signup</Link>
                    </>
                )}
            </nav>
        </header>
    )
}
export default Header
