import { Link, useLocation } from "react-router-dom";
import { AuthCard, InputPasswordField, InputTextField } from "../../components";
import { useRegisterUserMutation } from "../../api/query";
import { useState } from "react";

interface RegisterFormData {
  fullName: string;
  username: string;
  loginSecret: string;
}

export default function Register() {
  const [formData, setFormData] = useState<RegisterFormData>({
    username: "",
    loginSecret: "",
    fullName: "",
  });
  const location = useLocation();

  const { mutate: register } = useRegisterUserMutation();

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
    if (!formData.fullName || !formData.username || !formData.loginSecret) {
      alert("Please fill out all fields.");
      return false;
    }
    register(formData);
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
                className="flex flex-col gap-5 w-full"
              >
                <div className="w-full">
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
                <div className="w-full">
                  <InputTextField
                    onChange={handleChange}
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
