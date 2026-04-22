import React, { useState, useRef } from "react";
import { useRunFactCheckPdf } from "@workspace/api-client-react";
import { ResultDisplay } from "@/components/ResultDisplay";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UploadCloud, Loader2, FileText } from "lucide-react";

export default function PdfUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>("");
  const { mutate: runCheck, data: result, isPending } = useRunFactCheckPdf();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (selected.type !== "application/pdf") {
        setError("Please select a valid PDF file.");
        setFile(null);
        return;
      }
      setError("");
      setFile(selected);
    }
  };

  const handleAnalyze = () => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = (e.target?.result as string).split(",")[1];
      runCheck({ data: { filename: file.name, pdfBase64: base64 } });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">PDF Analyzer</h1>
        <p className="text-muted-foreground">Upload a research paper or document to extract and verify factual claims.</p>
      </div>

      {!result && (
        <Card className="border-2 border-dashed shadow-sm">
          <CardContent className="p-12 flex flex-col items-center justify-center space-y-4">
            <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2">
              <UploadCloud className="h-8 w-8" />
            </div>
            
            {!file ? (
              <>
                <h3 className="text-lg font-semibold">Upload Research Paper</h3>
                <p className="text-sm text-muted-foreground mb-4">Drag and drop or click to browse (PDF only)</p>
                <input 
                  type="file" 
                  accept="application/pdf" 
                  className="hidden" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
                <Button onClick={() => fileInputRef.current?.click()} variant="outline">
                  Select PDF File
                </Button>
                {error && <p className="text-sm text-destructive mt-2">{error}</p>}
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-lg font-medium">
                  <FileText className="h-5 w-5 text-primary" />
                  {file.name}
                </div>
                <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" onClick={() => setFile(null)} disabled={isPending}>Cancel</Button>
                  <Button onClick={handleAnalyze} disabled={isPending} className="gap-2">
                    {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isPending ? "Analyzing PDF..." : "Analyze Document"}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {isPending && (
        <Card className="border shadow-sm animate-pulse">
          <CardContent className="p-8 flex flex-col items-center justify-center space-y-6">
            <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <div className="space-y-2 text-center">
              <h3 className="font-semibold text-lg">Processing Document</h3>
              <p className="text-muted-foreground text-sm max-w-sm">Extracting text, identifying claims, and querying evidence sources...</p>
            </div>
          </CardContent>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Source Document: {result.sourceLabel}</h2>
            <Button variant="ghost" size="sm" onClick={() => { setFile(null); window.location.reload(); }}>Upload New PDF</Button>
          </div>
          <ResultDisplay result={result} />
        </div>
      )}
    </div>
  );
}
