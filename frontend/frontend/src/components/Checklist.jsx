import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Checklist() {

    const [items, setItems] = useState([]);

    useEffect(() => {

        api.get("/tax/checklist")

            .then(res =>

                setItems(
                    res.data.pendingDocuments
                )

            );

    }, []);

    return (

        <div className="bg-white shadow p-5 rounded">

            <h2>

                Pending Documents

            </h2>

            {

                items.map(item => (

                    <div key={item}>

                        □ {item}

                    </div>

                ))

            }

        </div>

    );

}