import SalaryCards from "../components/SalaryCards";
import UploadCard from "../components/UploadCard";
import ChatBox from "../components/ChatBox";
import TaxSimulator from "../components/TaxSimulator";
import Checklist from "../components/Checklist";

export default function Dashboard() {

    return (

        <div className="p-8">

            <SalaryCards />

            <div className="grid md:grid-cols-2 gap-6 mt-8">

                <UploadCard />

                <TaxSimulator />

            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">

                <ChatBox />

                <Checklist />

            </div>

        </div>

    );

}