import WasteReportForm from "../WasteReportForm";
import { useToast } from "@/hooks/use-toast";

export default function WasteReportFormExample() {
  const { toast } = useToast();
  
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <WasteReportForm
        onSubmit={(data) => {
          console.log("Report submitted:", data);
          toast({
            title: "Report Submitted!",
            description: "+10 Green Credits earned",
          });
        }}
      />
    </div>
  );
}
