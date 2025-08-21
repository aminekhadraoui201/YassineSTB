
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const accessData = [
  { time: "00:00", autorisés: 12, refusés: 2 },
  { time: "04:00", autorisés: 8, refusés: 1 },
  { time: "08:00", autorisés: 145, refusés: 5 },
  { time: "12:00", autorisés: 234, refusés: 8 },
  { time: "16:00", autorisés: 189, refusés: 3 },
  { time: "20:00", autorisés: 67, refusés: 2 },
];

export function AccessChart() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-stb-gray-dark flex items-center space-x-2">
          <span>Activité de Reconnaissance (24h)</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={accessData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="time" 
                stroke="#6B7280"
                fontSize={12}
              />
              <YAxis 
                stroke="#6B7280"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar 
                dataKey="autorisés" 
                fill="#0066CC" 
                name="Accès Autorisés"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="refusés" 
                fill="#DC3545" 
                name="Accès Refusés"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
