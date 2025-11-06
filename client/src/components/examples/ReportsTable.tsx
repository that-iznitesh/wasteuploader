import ReportsTable from "../ReportsTable";
import { mockWasteReports } from "@/lib/mockData";

export default function ReportsTableExample() {
  return (
    <div className="p-4 max-w-6xl mx-auto">
      <ReportsTable reports={mockWasteReports} />
    </div>
  );
}
