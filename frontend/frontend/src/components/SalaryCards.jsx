import { useEffect, useState } from "react";
import api from "../api/axios";

export default function SalaryCards() {

    const [salary, setSalary] = useState({});

    useEffect(() => {

        api.get("/payroll")
            .then(res => setSalary(res.data));

    }, []);

    return (

        <div className="grid grid-cols-4 gap-5">

            <Card
                title="Gross"
                value={salary.grossSalary}
            />

            <Card
                title="Net"
                value={salary.netSalary}
            />

            <Card
                title="HRA"
                value={salary.hra}
            />

            <Card
                title="PF"
                value={salary.pf}
            />

        </div>

    );

}

function Card({ title, value }) {

    return (

        <div className="bg-white shadow rounded p-5">

            <h3>{title}</h3>

            <p className="text-2xl font-bold">

                ₹ {value}

            </p>

        </div>

    );

}