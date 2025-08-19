import Portfolio from "./components/home/Portfolio";
import PortfolioDetail from "./components/portfolio/PortfolioDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";


export const routes = [
    {
        path  : "/",
        element : <Home/>
    },
    {
        path  : "/about",
        element : <About/>
    },
    {
        path  : "/portfolio",
        element : <Portfolio/>
    },
    {
        path  : "/portfolio/:id",
        element : <PortfolioDetail/>
    },
    {
        path  : "/contact",
        element : <Contact/>
    },

]