# File Metadata Playground

A Next.js playground for uploading files and extracting metadata from them.

This project is built to explore file analysis pipelines in modern web applications—particularly for **images**, **audio**, and **video** files. Users can upload media files and inspect embedded metadata such as:

- File size
- MIME type
- Dimensions / resolution
- Duration
- Codec information
- Creation timestamps
- EXIF data (camera info, GPS, orientation, etc.)
- Bitrate and encoding details

## Tech Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **Metadata Extraction:**
  - `exifr` — EXIF and image metadata parsing
  - `mediainfo` — media container and codec analysis
- **UI:** React + App Router
- **Upload Handling:** Browser File API + FormData

---

## Why This Project Exists

Modern web apps often need to inspect uploaded files before storing or processing them.

Examples:

- Validate image orientation before display
- Extract GPS coordinates from photos
- Detect corrupted uploads
- Analyze video codecs before transcoding
- Display technical file details to users

This project serves as a sandbox for experimenting with those workflows.

---

## Getting Started

First, install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Project Structure

```bash
app/
├── api/
│   └── upload/
│       └── route.ts
├── page.tsx
components/
├── FileUploader.tsx
lib/
├── metadata/
│   ├── extract-image.ts
│   └── extract-media.ts
```

### Key Modules

#### `FileUploader`

Handles:

- File selection
- Drag-and-drop uploads
- Validation
- Upload progress
- Preview rendering

#### `extract-image.ts`

Uses `exifr` for image metadata:

```ts
import * as exifr from "exifr";

export async function extractImageMetadata(file: File) {
  return await exifr.parse(file);
}
```

Useful metadata fields include:

- Make
- Model
- ISO
- ExposureTime
- LensModel
- Latitude / Longitude
- DateTimeOriginal

---

#### `extract-media.ts`

Uses `mediainfo` for audio/video metadata:

```ts
import MediaInfoFactory from "mediainfo.js";

export async function extractMediaMetadata(file: File) {
  const mediainfo = await MediaInfoFactory();

  const result = await mediainfo.analyzeData(
    () => file.size,
    (chunkSize, offset) => file.slice(offset, offset + chunkSize).arrayBuffer(),
  );

  return result;
}
```

Useful metadata includes:

- Container format
- Video codec
- Audio codec
- Duration
- Frame rate
- Bitrate
- Channels
- Resolution

---

## Supported Files

### Images

- JPG
- JPEG
- PNG
- TIFF
- HEIC (metadata support varies)
- WebP

### Video

- MP4
- MOV
- MKV
- WebM

### Audio

- MP3
- WAV
- FLAC
- AAC

---

## Metadata Extraction Flow

```text
User Uploads File
       ↓
Client Validation
       ↓
Determine File Type
       ↓
Image? → exifr
Media? → mediainfo
       ↓
Normalize Metadata
       ↓
Render Metadata UI
```

---

## Challenges / Notes

### EXIF is often stripped

Some social platforms remove EXIF metadata for privacy reasons.

Examples:

- WhatsApp
- Instagram
- Twitter/X

If a file came from one of these platforms, metadata may be missing.

---

### Browser Memory Limits

Large media files can consume significant memory.

Things to consider:

- Chunked reading
- Streaming
- Web Workers
- Background processing

---

### Client vs Server Processing

#### Client-side advantages

- Faster previews
- Less server load
- Better privacy

#### Server-side advantages

- Better for large files
- Easier persistence
- Background processing

A hybrid approach often works best.

---

## Future Experiments

Potential extensions:

- Thumbnail generation
- Video keyframe extraction
- OCR on images
- AI-based tagging
- Resumable uploads
- S3 storage
- Background jobs
- Metadata indexing/search

---

## Scripts

Run development server:

```bash
npm run dev
```

Build production bundle:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

Lint:

```bash
npm run lint
```

---

## Learning Goals

This project explores:

- File uploads in Next.js
- Browser file APIs
- Metadata extraction
- Media processing pipelines
- Upload architecture for production apps

---

## References

- exifr: https://github.com/MikeKovarik/exifr
- MediaInfo: https://mediainfo.js.org/
- Next.js: https://nextjs.org/

---

Built for experimentation and learning.
