import { useState } from "react";
import { supabase } from "../lib/supabase";
import { Link, useNavigate } from "react-router-dom";


const SignupPage = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [error, setError] = useState("")
    const [info, setInfo] = useState("")

    

    const handleRegistrationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("")
        setInfo("")

        if(!fname.trim() || !lname.trim() || !email.trim() || !password.trim()) {
            setStatus("error")
            setError("All fields are required.");
            return;
        }

        setStatus("loading");

        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        })

        setStatus("success")

        if(error) {
            setError(error.message);

            return
        }

        if (!data.session) {
            setInfo("Check your email to confirm your account, then log in.")
        }

        setStatus("success");
        navigate("/signup")
    }


    return (
        <div className="min-h-screen flex justify-center items-center bg-[#2e3642]">
            <div className="bg-white w-120 p-8 rounded-md">
                <p className="text-3xl font-bold font-lora">Sign Up</p>

                {status === "error" && (
                    <p className="text-sm text-red-600 pt-2 font-inter">{error}</p>
                )}
                {info && (
                    <p className="text-sm text-green-700 pt-2 font-inter">{info}</p>
                )}

                <form onSubmit={handleRegistrationSubmit}>
                    {/* <div className="w-full my-6">
                        <input type="text" value={fname} onChange={(e) => setFname(e.target.value)} placeholder="Enter firstname" className="w-full font-inter border border-[#999] p-3 rounded-md" />
                    </div>

                    <div className="w-full my-6">
                        <input type="text" value={lname} onChange={(e) => setLname(e.target.value)} placeholder="Enter lastname" className="w-full font-inter border border-[#999] p-3 rounded-md" />
                    </div> */}
                    <div className="w-full my-6">
                        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter username/email" className="w-full font-inter border border-[#999] p-3 rounded-md" />
                    </div>

                    <div className="w-full mb-6">
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="w-full font-inter border border-[#999] p-3 rounded-md" />
                    </div>

                    <button disabled={status === "loading"} type="submit" className="bg-[#128fe3] w-full p-5 rounded-md">
                        <p className="text-2xl font-inter text-white">{status === "loading" ? "Registering in..." : "Register"}</p>
                    </button>
                </form>

                <div className="w-full flex justify-center items-center pt-5">
                    <Link to="/" className="text-2xl font-inter text-[#a6a6a6]">or, login</Link>
                </div>
            </div>
        </div>
    )
}

export default SignupPage;