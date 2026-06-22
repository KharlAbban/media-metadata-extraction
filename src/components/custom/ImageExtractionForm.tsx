"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Form from "next/form"
import exifr from "exifr";
import { useState } from "react";

export default function ImageExtractionForm() {
    const [imageMetadata, setImageMetadata] = useState<any>(null);

  const extractImageMetadata = async (formData: FormData) => {
    const file = formData.get("imageFile") as File;
    if (!file) {
      console.error("No file selected");
      return;
    }
    
    const extractedData = await exifr.parse(file, true);
    console.log("Extracted metadata:", extractedData);
    setImageMetadata(extractedData);
  }

    return (
        <>
        <div className="w-1/2 h-1/2 bg-blue-500 pt-6 overflow-hidden">
        <h2 className="text-xl font-bold text-center mb-6">Image File Metadata Extractor</h2>
        <Form action={extractImageMetadata} formEncType="multipart/form-data" className="flex flex-col items-center gap-4">
          <Input required name="imageFile" className="w-1/2" type="file" accept="image/*" />
          <Button>Extract Metadata</Button>
        </Form>
      </div>
      <div className="w-1/2 h-1/2 p-2 overflow-hidden">
        <div className="w-full h-full overflow-y-auto">
          {JSON.stringify(imageMetadata, null, 2)}
        </div>
      </div>
        </>
    );
}