import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Report {
  id: string;
  image: string;
  type: string;
  status: "pending" | "collected" | "recycled";
  location: string;
  credits: number;
  date: string;
}

interface ReportsTableProps {
  reports: Report[];
}

const statusColors = {
  pending: "secondary",
  collected: "default",
  recycled: "default",
} as const;

export default function ReportsTable({ reports }: ReportsTableProps) {
  return (
    <Card>
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">My Reports</h2>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Credits Earned</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id} data-testid={`report-row-${report.id}`}>
                  <TableCell>
                    <img
                      src={report.image}
                      alt={report.type}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{report.type}</TableCell>
                  <TableCell>
                    <Badge variant={statusColors[report.status]} className="capitalize">
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{report.location}</TableCell>
                  <TableCell className="font-semibold text-primary">
                    {report.credits > 0 ? `+${report.credits}` : report.credits}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(report.date).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  );
}
