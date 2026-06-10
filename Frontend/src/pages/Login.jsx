import { FileArchive, MoveLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();


  console.log(form.email)

  async function handleLogin(e) {
    e.preventDefault();
    setError();
    try {
      await login(form.email, form.password);
      navigate("/kasir/dashboard");
    } catch (err) {
      if (err.response.status == 401) {
        setError([err.response.data.message]);
      }
    }finally{

    }
  }

  return (
    <div className="flex items-center justify-center">
      <div className="md:w-[50%]  min-h-screen bg-[#4c5b86]"></div>

      <div className="md:w-[50%] flex items-center justify-center">
        <div>
          <div className="flex justify-between">
            <div>
              <div className="font-semibold text-lg">Welcome</div>
              <div className="text-sm">Login to your account</div>
            </div>
            <div>
              <Link to={"/"}>
                <button className="p-3 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white">
                  <MoveLeft />
                </button>
              </Link>
            </div>
          </div>
          <form
            action=""
            className="my-4 flex gap-4 flex-col"
            onSubmit={handleLogin}
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="font-semibold">
                Email:
              </label>
              <input
                type="text"
                placeholder="Enter your email"
                className="w-100 border-2 border-gray-200 rounded-md p-2 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
                onChange={e => setForm({...form, email:e.target.value})}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="font-semibold">
                Password:
              </label>
              <input
                type="text"
                placeholder="Enter your password"
                className="w-100 border-2 border-gray-200 rounded-md p-2 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
                onChange={e => setForm({...form, password:e.target.value})}
              />
            </div>
            {error && <p className="text-red-500">{error[0]}</p>}
            <button className="p-3 px-4 my-4 w-full bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
