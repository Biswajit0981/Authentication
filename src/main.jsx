import {StrictMode} from "react";
import ReactDOM from "react-dom/client";
import {RouterProvider, createRouter} from '@tanstack/react-router'
import {routeTree} from './routeTree.gen'
import "./index.css"
import "react-toastify/dist/ReactToastify.css";
import Context from "./lib/query/Context.jsx";
import Client from "./lib/query/QueryClient.jsx";

const router = createRouter({routeTree})

const rootElement = document.getElementById('root');
if (!rootElement.innerHTML) {
    const root = ReactDOM.createRoot(rootElement)
    root.render(
        <StrictMode>
            <Context>
                <Client>
                    <RouterProvider router={router}/>
                </Client>
            </Context>
        </StrictMode>
    )
}
