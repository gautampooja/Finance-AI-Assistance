import { useState } from "react";
import api from "../api/axios";

export default function Login() {

    const [employeeId, setEmployeeId] = useState("");

    const [password, setPassword] = useState("");

    async function login() {

        const res = await api.post("/auth/login", {
            employeeId,
            password
        });

        localStorage.setItem(
            "token",
            res.data.token
        );

        window.location.reload();

    }

    return (

        <div className="h-screen flex justify-center items-center">

            <div className="bg-white shadow p-6 rounded w-96">

                <h2 className="text-2xl font-bold mb-4">
                    Employee Login
                </h2>

                <input
                    placeholder="Employee ID"
                    className="border w-full p-2 mb-3"
                    onChange={e =>
                        setEmployeeId(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border w-full p-2 mb-3"
                    onChange={e =>
                        setPassword(e.target.value)}
                />

                <button
                    className="bg-blue-600 text-white w-full py-2 rounded"
                    onClick={login}
                >
                    Login
                </button>

            </div>

        </div>

    );

}