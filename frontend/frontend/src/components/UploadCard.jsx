import { useState } from "react";
import api from "../api/axios";

export default function UploadCard() {

    const [file, setFile] = useState();

    const [result, setResult] = useState();

    async function upload() {

        const form = new FormData();

        form.append("file", file);

        const res = await api.post(
            "/upload",
            form
        );

        setResult(res.data.extractedData);

    }

    return (

        <div className="bg-white shadow p-5 rounded">

            <h2>Upload Payslip</h2>

            <input
                type="file"
                onChange={e =>
                    setFile(e.target.files[0])
                }
            />

            <button
                onClick={upload}
                className="bg-green-600 text-white px-4 py-2 rounded mt-3"
            >
                Upload
            </button>

            {result && (

                <div className="mt-4">

                    <p>Basic : ₹ {result.basicSalary}</p>

                    <p>HRA : ₹ {result.hra}</p>

                    <p>PF : ₹ {result.pf}</p>

                </div>

            )}

        </div>

    );

}