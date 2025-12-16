import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ContainerSpecs() {
  // Data based on standard ISO container specs (generic data for layout)
  const containerData = {
    dry: [
      { type: "20' Dry Freight", innerLength: "5.898 m", innerWidth: "2.352 m", innerHeight: "2.393 m", doorWidth: "2.340 m", doorHeight: "2.280 m", payload: "28,200 kg", capacity: "33.2 m³" },
      { type: "40' Dry Freight", innerLength: "12.032 m", innerWidth: "2.352 m", innerHeight: "2.393 m", doorWidth: "2.340 m", doorHeight: "2.280 m", payload: "26,600 kg", capacity: "67.7 m³" },
      { type: "40' High Cube", innerLength: "12.032 m", innerWidth: "2.352 m", innerHeight: "2.698 m", doorWidth: "2.340 m", doorHeight: "2.585 m", payload: "26,500 kg", capacity: "76.4 m³" },
    ],
    reefer: [
      { type: "20' Reefer", innerLength: "5.444 m", innerWidth: "2.268 m", innerHeight: "2.272 m", doorWidth: "2.276 m", doorHeight: "2.261 m", payload: "27,400 kg", capacity: "28.7 m³" },
      { type: "40' Reefer", innerLength: "11.561 m", innerWidth: "2.280 m", innerHeight: "2.249 m", doorWidth: "2.280 m", doorHeight: "2.205 m", payload: "29,400 kg", capacity: "59.3 m³" },
      { type: "40' High Cube Reefer", innerLength: "11.561 m", innerWidth: "2.268 m", innerHeight: "2.553 m", doorWidth: "2.276 m", doorHeight: "2.501 m", payload: "29,250 kg", capacity: "67.0 m³" },
    ],
    special: [
      { type: "20' Flat Rack", innerLength: "5.940 m", innerWidth: "2.352 m", innerHeight: "2.352 m", doorWidth: "-", doorHeight: "-", payload: "31,260 kg", capacity: "-" },
      { type: "40' Flat Rack", innerLength: "12.132 m", innerWidth: "2.400 m", innerHeight: "2.148 m", doorWidth: "-", doorHeight: "-", payload: "39,200 kg", capacity: "-" },
      { type: "20' Open Top", innerLength: "5.894 m", innerWidth: "2.350 m", innerHeight: "2.340 m", doorWidth: "2.338 m", doorHeight: "2.280 m", payload: "28,160 kg", capacity: "32.5 m³" },
      { type: "40' Open Top", innerLength: "12.028 m", innerWidth: "2.350 m", innerHeight: "2.340 m", doorWidth: "2.338 m", doorHeight: "2.280 m", payload: "26,460 kg", capacity: "66.4 m³" },
    ]
  };

  return (
    <section className="py-16 bg-slate-50" id="container-specs">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Container Specifications</h2>
          <p className="text-slate-600">Detailed technical specifications for our wide range of shipping containers to help you plan your logistics.</p>
        </div>

        <Tabs defaultValue="dry" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-3 bg-white p-1 border border-slate-200 rounded-lg shadow-sm">
              <TabsTrigger value="dry" className="data-[state=active]:bg-primary data-[state=active]:text-white">Dry Freight</TabsTrigger>
              <TabsTrigger value="reefer" className="data-[state=active]:bg-primary data-[state=active]:text-white">Reefer</TabsTrigger>
              <TabsTrigger value="special" className="data-[state=active]:bg-primary data-[state=active]:text-white">Specialized</TabsTrigger>
            </TabsList>
          </div>

          {Object.entries(containerData).map(([key, data]) => (
            <TabsContent key={key} value={key}>
              <Card className="border-none shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-primary/5">
                        <TableRow>
                          <TableHead className="font-bold text-primary w-[200px]">Type</TableHead>
                          <TableHead>Inside Length</TableHead>
                          <TableHead>Inside Width</TableHead>
                          <TableHead>Inside Height</TableHead>
                          <TableHead>Door Width</TableHead>
                          <TableHead>Door Height</TableHead>
                          <TableHead>Max Payload</TableHead>
                          <TableHead>Capacity</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.map((item, index) => (
                          <TableRow key={index} className="hover:bg-slate-50">
                            <TableCell className="font-bold text-primary">{item.type}</TableCell>
                            <TableCell>{item.innerLength}</TableCell>
                            <TableCell>{item.innerWidth}</TableCell>
                            <TableCell>{item.innerHeight}</TableCell>
                            <TableCell>{item.doorWidth}</TableCell>
                            <TableCell>{item.doorHeight}</TableCell>
                            <TableCell className="text-secondary font-semibold">{item.payload}</TableCell>
                            <TableCell>{item.capacity}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}