import { useState } from "react";
import api from "../api/axios";

export default function ChatBox() {

    const [question, setQuestion] = useState("");

    const [answer, setAnswer] = useState("");

    async function ask() {

        const res = await api.post(
            "/chat",
            {
                question
            }
        );

        setAnswer(res.data.answer);

    }

    return (

        <div className="bg-white p-5 rounded shadow">

            <h2>Payroll AI</h2>

            <textarea
                className="border w-full p-2"
                onChange={e =>
                    setQuestion(e.target.value)}
            />

            <button
                onClick={ask}
                className="bg-blue-600 text-white mt-3 px-4 py-2 rounded"
            >
                Ask
            </button>

            <div className="mt-5">

                {answer}

            </div>

        </div>

    );

}