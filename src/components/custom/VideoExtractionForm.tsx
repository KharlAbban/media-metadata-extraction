"use client";

import MediaInfoFactory from "mediainfo.js";
import { useState } from "react";
import Form from "next/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export default function VideoExtractionForm() {
    const [mediaMetadata, setMediaMetadata] = useState<any>(null);

  const extractMediaMetadata = async (formData: FormData) => {
    const file = formData.get("mediaFile") as File;

    if (!file) return;

    const mediaInfo = await MediaInfoFactory({
      format: "JSON"
    });

    const readChunk = async (chunkSize: number, offset: number) =>
      new Uint8Array(
        await file.slice(offset, offset + chunkSize).arrayBuffer()
      );

    const result = await mediaInfo.analyzeData(
      () => file.size,
      readChunk
    );

    setMediaMetadata(JSON.parse(result));
  };

    return (
        <>
        <div className="w-1/2 h-1/2 p-2 overflow-hidden">
        <div className="w-full h-full overflow-y-auto">
          {JSON.stringify(mediaMetadata, null, 2)}
        </div>
      </div>
      <div className="w-1/2 h-1/2 bg-green-500 pt-6 overflow-hidden">
        <h2 className="text-xl font-bold text-center mb-6">Video File Metadata Extractor</h2>
        <Form action={extractMediaMetadata} formEncType="multipart/form-data" className="flex flex-col items-center gap-4">
          <Input required name="mediaFile" className="w-1/2" type="file" accept="video/*" />
          <Button>Extract Metadata</Button>
        </Form>
      </div>
        </>
    );
}