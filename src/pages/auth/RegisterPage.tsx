import { Link, useLocation } from "react-router-dom";
import { AuthCard, InputPasswordField, InputTextField } from "../../components";

export default function Register() {
  const location = useLocation();

  return (
    <div className="w-full h-full">
      <div className="w-full h-full flex justify-center items-center">
        <AuthCard>
          <div className="w-full h-full flex flex-col items-center justify-center">
            <div className="mt-5 mb-10">
              <h1 className="font-semibold text-3xl">Recipe Book</h1>
              <div className="flex justify-between mt-3">
                <Link
                  to={"/"}
                  className={` cursor-pointer select-none ${
                    location.pathname === "/"
                      ? "underline text-black"
                      : "text-gray-500"
                  }`}
                >
                  Login
                </Link>
                <Link
                  to={"/register"}
                  className={` cursor-pointer select-none ${
                    location.pathname === "/register"
                      ? "underline text-black"
                      : "text-gray-500"
                  }`}
                >
                  Register
                </Link>
              </div>
            </div>
            <div className="w-full">
              <form
                action="post"
                onSubmit={(e) => {
                  console.log(e);
                }}
                className="flex flex-col gap-5"
              >
                <div className="w-full ">
                  <InputTextField
                    inputName="username"
                    label="Username"
                    placeholder="Username"
                    vertical={false}
                  />
                </div>
                <div className="w-full">
                  <InputPasswordField
                    inputName="loginSecret"
                    label="Password"
                    placeholder="Password"
                    id="userLoginPass"
                  />
                </div>
                <div className="w-full ">
                  <InputTextField
                    inputName="fullName"
                    label="Full name"
                    placeholder="Full name"
                    vertical={false}
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-3 py-1 border-none bg-blue-500 rounded-md text-white"
                  >
                    Register
                  </button>
                </div>
              </form>
            </div>
          </div>
        </AuthCard>
      </div>
    </div>
  );
}
