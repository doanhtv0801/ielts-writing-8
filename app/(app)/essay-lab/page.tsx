import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BandTransformer } from "@/components/features/essay-lab/band-transformer";
import { EssayAnatomy } from "@/components/features/essay-lab/essay-anatomy";

export const metadata = { title: "Essay Lab" };

export default function EssayLabPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Essay Lab</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Study how strong writing actually works — not by using harder words, but by being more precise.
        </p>
      </div>

      <Tabs defaultValue="transformer">
        <TabsList>
          <TabsTrigger value="transformer">Band 6 &rarr; Band 8 Transformer</TabsTrigger>
          <TabsTrigger value="anatomy">Essay Anatomy</TabsTrigger>
        </TabsList>
        <TabsContent value="transformer" className="mt-4">
          <BandTransformer />
        </TabsContent>
        <TabsContent value="anatomy" className="mt-4">
          <EssayAnatomy />
        </TabsContent>
      </Tabs>
    </div>
  );
}
