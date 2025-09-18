import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MoreHorizontal, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"

const documents = {
  academic: [
    { name: 'B.Tech Degree Certificate', type: 'Certificate', date: '2023-05-20' },
    { name: 'Semester 8 Marksheet', type: 'Marksheet', date: '2023-05-18' },
  ],
  professional: [
    { name: 'Innovate Corp Internship', type: 'Offer Letter', date: '2022-06-01' },
    { name: 'Google TF Certification', type: 'Certificate', date: '2023-01-15' },
    { name: 'Internship Completion', type: 'Certificate', date: '2022-08-31' },
  ],
  extracurricular: [
    { name: 'Hackathon Winner Certificate', type: 'Award', date: '2023-03-12' },
    { name: 'Volunteering Certificate', type: 'Certificate', date: '2021-11-22' },
  ],
};

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Document Locker
          </h1>
          <p className="text-muted-foreground">
            A secure place for all your important documents.
          </p>
        </div>
        <Button disabled>
          <Upload className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="all">
            <div className="p-6 border-b">
                <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="academic">Academic</TabsTrigger>
                    <TabsTrigger value="professional">Professional</TabsTrigger>
                    <TabsTrigger value="extracurricular">Extracurricular</TabsTrigger>
                </TabsList>
            </div>
            
            <TabsContent value="all" className="m-0">
                <DocumentTable data={[...documents.academic, ...documents.professional, ...documents.extracurricular]} />
            </TabsContent>
            <TabsContent value="academic" className="m-0">
                <DocumentTable data={documents.academic} />
            </TabsContent>
            <TabsContent value="professional" className="m-0">
                <DocumentTable data={documents.professional} />
            </TabsContent>
            <TabsContent value="extracurricular" className="m-0">
                <DocumentTable data={documents.extracurricular} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

function DocumentTable({ data }: { data: { name: string; type: string; date: string }[] }) {
    if (data.length === 0) {
        return <div className="text-center text-muted-foreground p-8">No documents in this category.</div>;
    }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Date Added</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((doc) => (
          <TableRow key={doc.name}>
            <TableCell className="font-medium">{doc.name}</TableCell>
            <TableCell>
              <Badge variant="outline">{doc.type}</Badge>
            </TableCell>
            <TableCell>{doc.date}</TableCell>
            <TableCell className="text-right">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0" disabled>
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Download</DropdownMenuItem>
                        <DropdownMenuItem>Share</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
