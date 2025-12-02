import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, BookOpen } from "lucide-react";
import { BookItem } from "@/data/lessons";

interface BookListProps {
  level: string;
  books: BookItem[];
  onBack: () => void;
}

export const BookList = ({ level, books, onBack }: BookListProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">{level} - Books</h2>
      </div>

      <div className="grid gap-3">
        {books.map((book) => (
          <Card
            key={book.id}
            className="p-4 bg-card border border-border"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{book.title}</h3>
                <p className="text-sm text-muted-foreground">{book.format}</p>
              </div>
              <Button
                size="icon"
                variant="outline"
                asChild
                className="h-10 w-10"
              >
                <a href={book.downloadUrl} download>
                  <Download className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
