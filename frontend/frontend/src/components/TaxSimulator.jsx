import { useState } from "react";
import api from "../api/axios";

export default function TaxSimulator() {

    const [amount, setAmount] = useState("");

    const [result, setResult] = useState();

    async function calculate() {

        const res =
        await api.post(

            "/tax/simulate",

            {
                additionalInvestment:
                Number(amount)
            }

        );

        setResult(res.data);

    }

    return (

        <div className="bg-white shadow rounded p-5">

            <h2>80C Tax Saving</h2>

            <input

                className="border p-2 w-full"

                onChange={e =>
                setAmount(e.target.value)}

            />

            <button

                onClick={calculate}

                className="bg-indigo-600 text-white px-4 py-2 rounded mt-3"

            >

                Calculate

            </button>

            {result && (

                <div className="mt-4">

                    <p>

                        Estimated Saving

                        ₹{result.estimatedSaving}

                    </p>

                    <small>

                        {result.assumption}

                    </small>

                </div>

            )}

        </div>

    );

}