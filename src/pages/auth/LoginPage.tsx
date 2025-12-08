import { Link, useLocation } from "react-router-dom";
import { AuthCard, InputPasswordField, InputTextField } from "../../components";
import { useEffect, useState } from "react";
import { useLoginUserMutation } from "../../api/query";

interface LoginFormData {
  username: string;
  loginSecret: string;
}

export default function Login() {
  const [formData, setFormData] = useState<LoginFormData>({
    username: "",
    loginSecret: "",
  });
  const location = useLocation();

  const { mutate: login } = useLoginUserMutation();

  useEffect(()=>{
    sessionStorage.clear();
  },[])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.username || !formData.loginSecret) {
      alert("Please fill out all fields.");
      return false;
    }
    login(formData);
  };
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
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                <div className="w-full ">
                  <InputTextField
                    onChange={handleChange}
                    inputName="username"
                    label="Username"
                    placeholder="Username"
                    vertical={false}
                  />
                </div>
                <div className="w-full">
                  <InputPasswordField
                    onChange={handleChange}
                    inputName="loginSecret"
                    label="Password"
                    placeholder="Password"
                    id="userLoginPass"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-3 py-1 border-none bg-blue-500 rounded-md text-white"
                  >
                    Login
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
