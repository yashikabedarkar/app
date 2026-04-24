import "./App.css";
// import Header_component from './component/Header_component';
// import Footer_component from './component/Footer_component';
// import Mainbody_component from './component/Mainbody_component';
import Home from "./component/Home";
import Contact from "./component/Contact";
import About from "./component/About";
import Navbar from "./component/Navbar";
import Login from "./component/Login";
import User from "./component/User";
import MirrorTextArea from "./component/MirrorTextArea";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  const router = createBrowserRouter([
    // {
    //   path:'/',
    //    elements:<Home/>

    // },
    // {
    //   path:'/contact',
    //   elements:<Contact/>
    // },
    // {
    //   path:'/about',
    //   elements:<About/>
    // },
    // {
    //   path:'/login',
    //   elements:<Login/>
    // },

    {
      path: "/",
      elements: (
        <>
          <Navbar />
          <Home />
        </>
      ),
    },
    {
      path: "/contact",
      elements: (
        <>
          <Navbar />
          <Contact />
        </>
      ),
    },
    {
      path: "/about",
      elements: (
        <>
          <Navbar />
          <About />
        </>
      ),
    },
    {
      path: "/user/:username",
      elements: (
        <>
          <Navbar />
          <User />
        </>
      ),
    },
    {
      path: "/login",
      elements: (
        <>
          <Navbar />
          <Login />
        </>
      ),
    },
  ]);
  return (
    <div className="App">
      {/* {<Navbar/> } */}
      <RouterProvider router={router} />
      {/* <Header_component/>
     <Footer_component/>
     <Mainbody_component/> */}
     <MirrorTextArea/>
    </div>
  );
}

export default App;
