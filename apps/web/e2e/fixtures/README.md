# Test fixtures

All files were generated for this project (no third-party images), from the same 64×48 gradient
(red grows left to right, green top to bottom):

| File             | Made with                                                                  |
| ---------------- | -------------------------------------------------------------------------- |
| `sunset.heic`    | macOS `sips -s format heic` (also embedded in `lib/engine/heic-sample.ts`) |
| `sunset.tif`     | macOS `sips -s format tiff` (uncompressed)                                 |
| `sunset-lzw.tif` | macOS `sips -s format tiff -s formatOptions lzw`                           |
| `two-pages.tif`  | macOS `tiffutil -cat` of two TIFFs (2 pages)                               |
| `sunset.jxl`     | the `@jsquash/jxl` encoder, quality 90                                     |
| `photo-gps.jpg`  | the same gradient with made-up EXIF and XMP: date, camera, place (Lisbon)  |
| `photo-gps.heic` | macOS `sips -s format heic` of `photo-gps.jpg`                             |
| `animated.gif`   | `gifenc`, 2 frames of 32×24                                                |
