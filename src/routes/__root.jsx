import {createRootRoute, Outlet} from '@tanstack/react-router'
import {TanStackRouterDevtools} from '@tanstack/react-router-devtools'
import Header from "../components/Header.jsx";
import {Bounce, ToastContainer} from "react-toastify";


// eslint-disable-next-line react-refresh/only-export-components
function RootLayout() {
    return <section className="plain">
        <div className="cat-cage">
            <p>This Site only build for <strong className="text-pr">bigger screen</strong></p>
        </div>
        <Header/>
        <main className="cat-container">
            <Outlet/>
        </main>
        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            transition={Bounce}
        />
    </section>
}

export const Route = createRootRoute({component: RootLayout})
