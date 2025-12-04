import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const location = useLocation();
  return (
    <div className="w-full h-fit lg:h-screen lg:grid lg:grid-cols-[300px_1fr]">
      <div className="flex lg:hidden p-5 text-xl bg-green-900 text-white relative justify-between items-center">
        <div>
          <div
            className="flex flex-col justify-center items-center w-8 h-8 gap-1 cursor-pointer"
            onClick={() => {
              setIsOpen((prev) => !prev);
            }}
          >
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </div>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 text-xl text-center font-semibold">
          Recipe App
        </div>
      </div>
      <div
        className={`max-w-[250px] w-full h-full fixed  left-0 z-10 text-white bg-green-900 transition-transform duration-200 ease-in-out ${
          isOpen ? "translate-x-0 p-5 px-10" : "-translate-x-full"
        }`}
      >
        <div className="text-center flex flex-col gap-5">
          <Link
            to="/my-recipe"
            className={`py-2 rounded-lg cursor-pointer select-none ${
              location.pathname.includes("/my-recipe") ? "bg-green-700" : ""
            }`}
            onClick={() => {
              setIsOpen(false);
            }}
          >
            My Recipes
          </Link>
          <Link
            to="/create-new-recipe"
            className={`py-2 rounded-lg cursor-pointer select-none ${
              location.pathname === "/create-new-recipe" ? "bg-green-700" : ""
            }`}
            onClick={() => {
              setIsOpen(false);
            }}
          >
            New Recipes
          </Link>
          <Link
            to="/explore-recipes"
            className={`py-2 rounded-lg cursor-pointer select-none ${
              location.pathname === "/explore-recipes" ? "bg-green-700" : ""
            }`}
            onClick={() => {
              setIsOpen(false);
            }}
          >
            Explore Recipes
          </Link>
          <Link
            to="/"
            className="py-2 rounded-lg cursor-pointer select-none"
            onClick={() => {
              setIsOpen(false);
            }}
          >
            Logout
          </Link>
        </div>
      </div>
      <div className="max-w-[300px] h-full text-white p-5 bg-green-900 hidden lg:block ">
        <h1 className="text-4xl text-center font-semibold mb-10">
          Recipe Book
        </h1>
        <div className="text-center flex flex-col gap-5">
          <Link
            to="/my-recipe"
            className={`py-2 rounded-lg cursor-pointer select-none ${
              location.pathname.includes("/my-recipe") ? "bg-green-700" : ""
            }`}
          >
            My Recipes
          </Link>
          <Link
            to="/create-new-recipe"
            className={`py-2 rounded-lg cursor-pointer select-none ${
              location.pathname === "/create-new-recipe" ? "bg-green-700" : ""
            }`}
          >
            New Recipes
          </Link>
          <Link
            to="/explore-recipes"
            className={`py-2 rounded-lg cursor-pointer select-none ${
              location.pathname === "/explore-recipes" ? "bg-green-700" : ""
            }`}
          >
            Explore Recipes
          </Link>
          <Link to="/" className="py-2 rounded-lg cursor-pointer select-none">
            Logout
          </Link>
        </div>
      </div>
      <div
        className="p-6 overflow-x-hidden bg-green-50 bg-opacity-10"
      >
        <Outlet />
      </div>
    </div>
  );
};

export { Layout };
