import {createBrowserRouter} from 'react-router-dom';
import App from "../App";
import Home from "../Pages/HOME/Home";
import About from "../Pages/ABOUT/About";
import Contact from '../Pages/CONTACT/Contact';

const router = createBrowserRouter ([
     {
                path: "/",
                element: <App />,
                children: [
                    {
                         index: true,
                         element: <Home />,
                    },
                    {
                         path: "/about",
                         element: <About/>,
                    },
                    {
                         path: "/contact",
                         element: <Contact />,
                    }
                ]
            },
     
]);
export default router;