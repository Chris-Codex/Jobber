import { useEffect, useState } from "react";
import type { Login } from "../types/loginTypes";
import { supabase } from "../lib/supabase";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";



const LoginPage = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { user, loading } = useAuth()

    
    const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");
        setError("")

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if(error) {
            setStatus("error");
            setError(error.message);
            return
        }

        if(!error) {
            setStatus("success");
            navigate("/dashboard", { replace: true })
        }
    }

    if(!loading && user) {
        return <Navigate to="/dashboard" replace />
    }

    return (
        <div className="min-h-screen flex justify-center items-center bg-[#2e3642]">
            <div className="bg-white w-120 p-8 rounded-md">
                <p className="text-3xl font-bold font-lora">Log in</p>

                {status === "error" && (
                    <p className="text-sm text-red-600 pt-2">{error}</p>
                )}

                <form onSubmit={handleLoginSubmit}>
                    <div className="w-full my-6">
                        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter username/email" className="w-full font-inter border border-[#999] p-3 rounded-md" />
                    </div>

                    <div className="w-full mb-6">
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter username/email" className="w-full font-inter border border-[#999] p-3 rounded-md" />
                    </div>

                    <button disabled={status === "loading"} type="submit" className="bg-[#128fe3] w-full p-5 rounded-md">
                        <p className="text-2xl font-inter text-white">{status === "loading" ? "Logging in..." : "Login"}</p>
                    </button>
                </form>

                <div className="w-full flex justify-center items-center pt-5">
                    <Link to="/signup" className="text-2xl font-inter text-[#a6a6a6]">or, sign up</Link>
                </div>
            </div>
        </div>
    )
}

export default LoginPage;