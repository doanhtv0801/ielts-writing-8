import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VocabularyCard } from "@/components/features/vocabulary/vocabulary-card";
import { CatalogueBrowser } from "@/components/features/vocabulary/catalogue-browser";
import { getUserVocabulary, getVocabularyCatalogue } from "@/lib/repo/vocabulary";

export const metadata = { title: "Vocabulary Bank" };

export default async function VocabularyPage() {
  const [myVocabulary, catalogue] = await Promise.all([getUserVocabulary(), Promise.resolve(getVocabularyCatalogue())]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Vocabulary Bank</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Word + collocation + context + sentence — never an isolated word list.
        </p>
      </div>

      <Tabs defaultValue="mine">
        <TabsList>
          <TabsTrigger value="mine">My Vocabulary ({myVocabulary.length})</TabsTrigger>
          <TabsTrigger value="browse">Browse by Topic</TabsTrigger>
        </TabsList>
        <TabsContent value="mine" className="mt-4">
          {myVocabulary.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Your Vocabulary Bank is empty. Browse by topic and add words that show up in your writing.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {myVocabulary.map((item) => (
                <VocabularyCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="browse" className="mt-4">
          <CatalogueBrowser catalogue={catalogue} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
