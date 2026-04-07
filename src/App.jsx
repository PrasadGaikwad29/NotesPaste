import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Paste from "./components/Paste";
import ViewPaste from "./components/ViewPaste";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col font-sans">
      <Navbar />

      {/* Clean layout (no wrapper box) */}
      <main className="flex-1 px-4 py-4">
        <Outlet />
      </main>
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "pastes", element: <Paste /> },
      { path: "pastes/:id", element: <ViewPaste /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
