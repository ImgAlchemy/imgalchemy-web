import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const pairs: SeoContent['pairs'] = {
  'heic-to-jpg': {
    title: 'HEIC to JPG Converter — Free, No Upload',
    description:
      'Convert iPhone HEIC photos to JPG for free, right in your browser on Windows, Mac, Android or iPhone. No sign-up, no upload.',
    answer:
      'To convert HEIC to JPG, drop your iPhone photos on ImgAlchemy and download the JPGs. It is free, needs no sign-up, and works in any browser without sending your photos anywhere.',
    explainer: [
      'HEIC is the format iPhones and iPads have used for photos since iOS 11 in 2017. It stores the picture with the HEVC (H.265) video codec, so a photo usually takes about half the space of a JPEG of similar quality. The catch is support: Windows needs an extra extension to open it, many websites refuse it at upload, and older apps simply show an error.',
      'JPG (JPEG) is the opposite trade-off. It dates from 1992, it is less efficient, and it opens absolutely everywhere: every phone, computer, browser, printer kiosk and photo service.',
      'Converting HEIC to JPG is therefore the safe choice when you send photos to someone, upload them to a form or a marketplace, or keep them in a library that has to last. ImgAlchemy keeps the orientation of your photos, removes the location and camera metadata by default, and lets you set the JPG quality (82 by default, a good balance between size and detail). Safari reads HEIC by itself; in Chrome, Edge and Firefox, ImgAlchemy loads its own HEIC decoder the first time you drop a photo, so the conversion always runs on your device.',
    ],
    faq: [
      {
        q: 'How do I convert HEIC to JPG on Windows?',
        a: 'Open this page in Chrome, Edge or Firefox, drop the HEIC files and download the JPGs. You do not need the Windows HEIF or HEVC extensions: the decoding happens in the browser itself.',
      },
      {
        q: 'Does converting HEIC to JPG lose quality?',
        a: 'A little, because JPG compresses differently, but at the default quality of 82 the difference is hard to see. Raise the quality in Settings if you plan to edit or print the photos.',
      },
      {
        q: 'Is it safe to convert HEIC photos online?',
        a: 'Yes. The photos are converted inside your browser and never leave your device: nothing is uploaded, and location data is removed from the JPGs by default.',
      },
      {
        q: 'Can I convert many HEIC photos at once?',
        a: 'Yes. Drop a whole folder or select hundreds of photos; they convert one after another and you can download them together as a ZIP.',
      },
      {
        q: 'Why are my iPhone photos HEIC?',
        a: 'Because "High Efficiency" is the default camera format on iPhone. You can switch to "Most Compatible" in Settings > Camera > Formats to take JPGs directly.',
      },
    ],
    updated: UPDATED,
  },
  'heic-to-png': {
    title: 'HEIC to PNG Converter — Free & Private',
    description:
      'Turn iPhone HEIC photos into lossless PNG files in any browser, free and without sign-up. Your photos are converted on your device.',
    answer:
      'To convert HEIC to PNG, drop the photos on ImgAlchemy, keep PNG selected and download the files. It is free, and the conversion runs on your device in every browser.',
    explainer: [
      'HEIC photos come from iPhones and iPads and are compressed with HEVC, which keeps them small but makes them hard to open outside Apple devices. PNG is a lossless format: once your photo is in PNG, saving it again or editing it never adds new compression artifacts.',
      'That makes PNG the better target when the photo is a starting point rather than a final result: a screenshot of your phone to annotate, a picture you will retouch in an editor, an image for a design mock-up, or a cut-out that needs transparency later. The price is size. A PNG of a photo is often several times larger than the same photo as JPG, because lossless compression cannot discard the fine noise that real photos contain.',
      'If you only want to share or upload your photos, HEIC to JPG is usually the better choice. If you want to keep every pixel exactly as decoded, choose PNG. ImgAlchemy keeps the orientation and removes location metadata, and you can turn on OxiPNG optimization in Settings to shave off extra bytes without any loss.',
    ],
    faq: [
      {
        q: 'Is PNG better than JPG for iPhone photos?',
        a: 'PNG keeps every pixel but makes much bigger files. For sharing, JPG is enough; for editing, design work or archiving a decoded master copy, PNG is safer.',
      },
      {
        q: 'Why is my PNG so much bigger than the HEIC?',
        a: 'HEIC uses modern lossy compression and PNG is lossless. Photos have a lot of fine detail that lossless compression has to keep, so the file grows.',
      },
      {
        q: 'Can I convert HEIC to PNG without uploading?',
        a: 'Yes. Safari decodes HEIC itself and other browsers use the decoder built into ImgAlchemy, so the photos are converted on your device and nothing is ever uploaded.',
      },
      {
        q: 'Does the PNG keep transparency?',
        a: 'Camera photos have no transparent areas, so there is nothing to keep. If the HEIC image has an alpha channel, the PNG keeps it.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-jpg': {
    title: 'WebP to JPG Converter — Free & Private',
    description:
      'Convert WebP images to JPG in your browser: free, no sign-up, no upload. Batch convert and download everything as a ZIP.',
    answer:
      'To convert WebP to JPG, drop the images on ImgAlchemy and download the JPGs. It is free, has no limit, and your images never leave your device.',
    explainer: [
      'WebP is the format Google released in 2010 to make web pages lighter. Today every major browser displays it, which is why so many images you save from websites end up as .webp files. Outside the browser it is another story: some photo editors, older Office versions, printing services and upload forms still reject it.',
      'JPG is the universal fallback. It is slightly bigger than WebP for the same quality, but nobody will ask you what it is. Converting WebP to JPG is the quickest way to make a downloaded image usable in a document, an email attachment, a print order or a site that only accepts JPG.',
      'One thing to know: JPG has no transparency. If the WebP has transparent areas, as logos and stickers often do, they are filled with white by default; you can pick another background color in Settings. If you need to keep transparency, convert WebP to PNG instead. Animated WebP files are converted to a still JPG of their first frame.',
    ],
    faq: [
      {
        q: 'How do I save a WebP image as JPG?',
        a: 'Save the image, drop the .webp file here and download the JPG. Your browser does the conversion, so it works on Windows, Mac, Linux, Android and iPhone.',
      },
      {
        q: 'Why do websites use WebP instead of JPG?',
        a: 'WebP files are usually 25–35 % smaller than JPGs of similar quality, according to Google, so pages load faster.',
      },
      {
        q: 'What happens to transparent areas when converting WebP to JPG?',
        a: 'JPG cannot store transparency, so those areas get a background color: white by default, or any color you choose in Settings.',
      },
      {
        q: 'Does converting WebP to JPG reduce quality?',
        a: 'Very slightly. At the default quality of 82 you will not see a difference on screen; use a higher value for printing.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-png': {
    title: 'WebP to PNG Converter — Free & Private',
    description:
      'Convert WebP to PNG and keep transparency, right in your browser. Free, no sign-up, nothing uploaded, batch download as ZIP.',
    answer:
      'To convert WebP to PNG, drop the images on ImgAlchemy, choose PNG and download the files. Transparency is kept, it is free, and nothing leaves your device.',
    explainer: [
      'WebP images can be lossy or lossless, and both kinds can carry transparency. PNG is the long-established lossless format that every editor, design tool and operating system understands, which makes it the natural target when a WebP needs to be edited.',
      'This conversion is the right one for logos, icons, stickers, screenshots and graphics with sharp edges or transparent backgrounds. Converting a lossless WebP to PNG keeps every pixel. Converting a lossy WebP freezes it as it is: PNG cannot restore details the WebP compression already removed, but it will not add new artifacts either, however often you save it.',
      'Expect bigger files. PNG compression is efficient for flat colors and text but much less so for photos, so a WebP photo can grow several times when turned into PNG. If the image is a photo and you only need compatibility, WebP to JPG gives a smaller file. In Settings you can turn on OxiPNG optimization, which recompresses the PNG losslessly to make it smaller.',
    ],
    faq: [
      {
        q: 'Does WebP to PNG keep transparency?',
        a: 'Yes. Transparent and semi-transparent areas are kept exactly, which is the main reason to choose PNG over JPG.',
      },
      {
        q: 'Why is the PNG bigger than the WebP?',
        a: 'WebP compresses better, especially in lossy mode. PNG is lossless and stores more data, so the same image takes more space.',
      },
      {
        q: 'Can I convert animated WebP to PNG?',
        a: 'Yes: you get an animated PNG (APNG), which every current browser plays. Some apps only show its first frame, so choose GIF when you are not sure.',
      },
      {
        q: 'Is the conversion done on my computer?',
        a: 'Yes. Your browser decodes the WebP and writes the PNG locally; the file is never uploaded.',
      },
    ],
    updated: '2026-12-18',
  },
  'png-to-jpg': {
    title: 'PNG to JPG Converter — Free & Private',
    description:
      'Shrink PNG images by converting them to JPG in your browser. Free, unlimited, no upload. Choose quality and background color.',
    answer:
      'To convert PNG to JPG, drop your PNG files on ImgAlchemy and download the JPGs. It is free, unlimited, and the images never leave your device.',
    explainer: [
      'PNG stores images without loss, which is perfect for screenshots, diagrams and graphics with text, but heavy for photos. A photo saved as PNG is often three to five times larger than the same photo as a good-quality JPG, and that weight shows up in slow pages, full mailboxes and upload limits.',
      'Converting PNG to JPG trades a small, usually invisible loss of detail for a much smaller file. It makes sense for photos, scans and screenshots of photos you want to email, upload or publish. For images made of flat colors and sharp text, JPG compression can create faint halos around letters; keep those as PNG, or try PNG to WebP, which handles both cases well.',
      'Transparency is the other difference. JPG has none, so transparent pixels are filled with a background color, white by default. ImgAlchemy lets you choose that color and the JPG quality, and uses MozJPEG with progressive encoding by default, which gives smaller files at the same quality than most image editors.',
    ],
    faq: [
      {
        q: 'How much smaller is JPG than PNG?',
        a: 'For photos, often 3 to 5 times smaller at quality 82. For screenshots with large flat areas the gain is smaller, and PNG can even win.',
      },
      {
        q: 'What happens to the transparent background?',
        a: 'It becomes white by default. Pick any other background color in Settings before converting.',
      },
      {
        q: 'Is PNG to JPG lossless?',
        a: 'No, JPG is a lossy format. At high quality the loss is not visible, but if you need an exact copy keep the PNG.',
      },
      {
        q: 'Can I convert PNG to JPG on my phone?',
        a: 'Yes. Open this page on Android or iPhone, choose the images from your gallery and download the JPGs; the conversion runs on the phone.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-png': {
    title: 'JPG to PNG Converter — Free & Private',
    description:
      'Convert JPG photos to lossless PNG in your browser, for editing or design work. Free, no sign-up, no upload, batch ZIP download.',
    answer:
      'To convert JPG to PNG, drop the JPG files on ImgAlchemy, choose PNG and download the results. It is free and the conversion happens entirely on your device.',
    explainer: [
      'People convert JPG to PNG for two reasons: a tool or a template only accepts PNG, or the image is going to be edited several times. Each time a JPG is saved it is compressed again and loses a bit more detail; a PNG can be edited and saved over and over without that generation loss.',
      'What the conversion cannot do is bring back quality. The PNG is an exact copy of the decoded JPG, including any compression artifacts already in it, and it does not create transparency by itself: the background stays as it was. To get a transparent background you would cut the subject out in an editor after converting.',
      'The PNG will be larger than the JPG, sometimes much larger for photos, because it stores every pixel without loss. If the goal is a smaller or more modern file rather than editing, JPG to WebP or JPG to AVIF will serve you better. In Settings, OxiPNG optimization can reduce the PNG size a little further without touching a single pixel.',
    ],
    faq: [
      {
        q: 'Does converting JPG to PNG improve quality?',
        a: 'No. The PNG keeps the JPG exactly as it is, artifacts included. It only stops further losses when you edit and save again.',
      },
      {
        q: 'Will the PNG have a transparent background?',
        a: 'No. A JPG has no transparency, so the converted PNG has the same opaque background. Remove the background in an editor afterwards if you need it.',
      },
      {
        q: 'Why is my PNG larger than the JPG?',
        a: 'PNG compression is lossless, so it keeps all the fine detail of the photo, which takes more space than JPG’s lossy compression.',
      },
      {
        q: 'How do I convert several JPGs to PNG at once?',
        a: 'Select or drop all the files together. They convert in parallel and you can download them in one ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-webp': {
    title: 'PNG to WebP Converter — Free & Private',
    description:
      'Make PNG images lighter for the web: convert to WebP in your browser, with transparency. Free, unlimited, nothing uploaded.',
    answer:
      'To convert PNG to WebP, drop your PNGs on ImgAlchemy and download the WebP files. It is free, keeps transparency, and runs entirely in your browser.',
    explainer: [
      'WebP was designed to replace both JPG and PNG on the web. In lossless mode it is typically around a quarter smaller than PNG, and in lossy mode it can make a PNG photo many times lighter while still supporting transparency, which JPG cannot do.',
      'That combination makes PNG to WebP the classic optimization for websites: product photos on white or transparent backgrounds, illustrations, banners and screenshots. Smaller images mean faster pages, better Core Web Vitals and less bandwidth, and every current browser displays WebP.',
      'ImgAlchemy uses lossy WebP at quality 80 by default, a good fit for photos and most graphics. For logos, text and pixel art, turn on Lossless in Settings to keep every pixel, and raise the effort setting to squeeze a few more bytes at the cost of a slower conversion. Keep your original PNGs if you might need them for print or for apps that still do not open WebP.',
    ],
    faq: [
      {
        q: 'Is WebP better than PNG?',
        a: 'For the web, usually yes: smaller files with transparency. PNG remains more compatible with older software and print workflows.',
      },
      {
        q: 'Does PNG to WebP keep transparency?',
        a: 'Yes, in both lossy and lossless WebP. Semi-transparent edges are kept too.',
      },
      {
        q: 'Should I use lossless or lossy WebP?',
        a: 'Lossy for photos and most images; lossless for logos, text, screenshots and pixel art where every pixel matters.',
      },
      {
        q: 'Do all browsers support WebP?',
        a: 'Yes, Chrome, Edge, Firefox and Safari (since version 14) all display WebP.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-webp': {
    title: 'JPG to WebP Converter — Free & Private',
    description:
      'Convert JPG photos to WebP for faster websites, free and in your browser. No upload, no limit, quality control, ZIP download.',
    answer:
      'To convert JPG to WebP, drop your photos on ImgAlchemy and download the WebP files. It is free, has no limit, and the photos never leave your device.',
    explainer: [
      'Google reports that WebP images are about 25–35 % smaller than JPGs of comparable quality. On a page full of photos that is a real saving in loading time, mobile data and hosting costs, which is why performance tools like Lighthouse suggest serving images in WebP.',
      'Converting JPG to WebP re-encodes the photo, so start from the best JPG you have, ideally the original from the camera or the export from your editor rather than an image that has already been compressed several times. At quality 80, the default, most people cannot tell the WebP from the JPG on screen.',
      'WebP is meant for publishing: websites, online shops, blogs and apps. For sending photos to people or printing, JPG is still the more compatible format, so keep the originals. If you are optimizing a site and your audience uses recent browsers, compare with JPG to AVIF, which often goes even smaller.',
    ],
    faq: [
      {
        q: 'How much smaller is WebP than JPG?',
        a: 'Usually 25–35 % at similar visual quality, depending on the photo. Try a few quality settings to find your balance.',
      },
      {
        q: 'Does converting JPG to WebP lose quality?',
        a: 'It is a second lossy compression, but at quality 80 the difference is not visible in normal viewing.',
      },
      {
        q: 'Is WebP good for SEO?',
        a: 'Lighter images make pages faster, and speed is part of the page experience Google measures. The format itself is not a ranking factor.',
      },
      {
        q: 'Can I convert JPG to WebP in bulk?',
        a: 'Yes. Drop a folder of photos; they convert in parallel in your browser and download together as a ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-jpg': {
    title: 'AVIF to JPG Converter — Free & Private',
    description:
      'Open AVIF images anywhere by converting them to JPG. Free, in your browser, no sign-up and no upload. Batch ZIP download.',
    answer:
      'To convert AVIF to JPG, drop the AVIF files on ImgAlchemy and download the JPGs. It is free, and the conversion happens on your device, without upload.',
    explainer: [
      'AVIF is a recent image format based on the AV1 video codec, published by the Alliance for Open Media in 2019. It is remarkably efficient, often smaller than WebP for the same quality, and modern browsers display it. That is why more and more websites serve AVIF, and why images you save from the web sometimes turn out to be .avif files.',
      'The problem appears once the image leaves the browser. Many photo viewers, office suites, older phones, printing services and upload forms cannot open AVIF yet. Converting it to JPG gives you a file that works everywhere, at the cost of a larger size.',
      'Like JPG, AVIF is mostly used as a lossy format, so the conversion does not lose much more than what the AVIF already lost. AVIF can also hold transparency, which JPG cannot: transparent areas are filled with white by default, or with the color you choose in Settings. If you need to keep transparency, convert AVIF to PNG instead.',
    ],
    faq: [
      {
        q: 'Why can’t I open an AVIF file?',
        a: 'Support outside browsers is still patchy, especially in older Windows apps and photo editors. Converting to JPG makes the image readable everywhere.',
      },
      {
        q: 'Is AVIF better than JPG?',
        a: 'For compression, yes: AVIF files are often half the size of a JPG at similar quality. JPG wins on compatibility.',
      },
      {
        q: 'Does AVIF to JPG work on iPhone?',
        a: 'Yes. Safari supports AVIF since iOS 16, and older devices use our built-in decoder, so the conversion runs on the phone.',
      },
      {
        q: 'What happens to transparency?',
        a: 'JPG has none, so transparent pixels get a background color, white by default. Use AVIF to PNG to keep it.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-png': {
    title: 'AVIF to PNG Converter — Free, No Upload',
    description:
      'Convert AVIF to PNG and keep transparency, directly in your browser. Free, no sign-up, nothing uploaded, ZIP for batches.',
    answer:
      'To convert AVIF to PNG, drop the AVIF images on ImgAlchemy, select PNG and download the files. Transparency is kept and the conversion stays on your device.',
    explainer: [
      'AVIF can store transparent images with excellent compression, which makes it popular for stickers, product cut-outs and illustrations on modern websites. Editing tools and design apps are another matter: many still cannot open AVIF, while PNG works in all of them.',
      'Converting AVIF to PNG gives you a lossless copy of the decoded image, alpha channel included. From there you can edit, layer and save as many times as you like without adding compression artifacts. Details the AVIF encoder already discarded cannot come back, but nothing more is lost.',
      'Expect the PNG to be much bigger than the AVIF; that is the cost of lossless storage. For a file that is only meant to be viewed or shared, AVIF to JPG is lighter, but it drops transparency. Our converter reads AVIF with your browser’s own decoder when it has one, and with a built-in decoder otherwise, so it works in every browser.',
    ],
    faq: [
      {
        q: 'Does AVIF to PNG keep the transparent background?',
        a: 'Yes. The alpha channel is copied to the PNG, including soft semi-transparent edges.',
      },
      {
        q: 'Which is better, AVIF or PNG?',
        a: 'AVIF is far smaller, PNG is lossless and universally supported. Use AVIF to publish and PNG to edit.',
      },
      {
        q: 'Can I convert AVIF to PNG in Windows Paint?',
        a: 'Only with extra codecs installed. This page converts in any browser without installing anything.',
      },
      {
        q: 'Is my image uploaded?',
        a: 'No. The AVIF is decoded and the PNG written inside your browser.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-avif': {
    title: 'JPG to AVIF Converter — Free & Private',
    description:
      'Compress JPG photos to AVIF for very light web images. Free, in your browser, no upload. Choose quality and speed.',
    answer:
      'To convert JPG to AVIF, drop your photos on ImgAlchemy, select AVIF and download the files. It is free and the encoding runs on your device.',
    explainer: [
      'AVIF is one of the most efficient image formats available. Built on the royalty-free AV1 codec, it often produces files around half the size of a JPG of similar visual quality, and it keeps smooth gradients and skies cleaner than JPG at low sizes. Chrome, Edge, Firefox and Safari 16 and later all display it.',
      'Converting JPG to AVIF is therefore a strong optimization for photo-heavy websites, galleries and online shops. It is a second lossy compression, so start from the highest-quality JPG you have. The default quality of 60 on our AVIF scale gives results comparable to a good JPG; raise it for detailed images.',
      'AVIF encoding is demanding. The conversion runs in background workers so the page stays responsive, but large batches take longer than WebP. The effort setting trades speed for smaller files. Keep your JPG originals: AVIF is for publishing, and older software cannot open it.',
    ],
    faq: [
      {
        q: 'How much smaller is AVIF than JPG?',
        a: 'Often around 50 %, sometimes more, at similar visual quality. The exact gain depends on the photo and the settings.',
      },
      {
        q: 'Why is AVIF conversion slower than WebP?',
        a: 'The AV1 encoder searches harder for an efficient result. Lower the effort setting for faster, slightly larger files.',
      },
      {
        q: 'Is AVIF supported on iPhone?',
        a: 'Yes, Safari has displayed AVIF since iOS 16 and macOS Ventura.',
      },
      {
        q: 'Should I use AVIF or WebP for my website?',
        a: 'AVIF usually wins on size, WebP on encoding speed and support in older browsers. Many sites serve AVIF with a WebP or JPG fallback.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-avif': {
    title: 'PNG to AVIF Converter — Free & Private',
    description:
      'Convert PNG to AVIF and cut image size while keeping transparency. Free, in your browser, no sign-up and no upload.',
    answer:
      'To convert PNG to AVIF, drop your PNG files on ImgAlchemy, select AVIF and download the results. Transparency is kept and the files never leave your device.',
    explainer: [
      'PNG is lossless and widely supported, but large. AVIF supports transparency too, with modern AV1 compression, so a PNG illustration, product cut-out or screenshot can become a fraction of its size while keeping its transparent background.',
      'The gain is most dramatic for photographic PNGs, which compress poorly without loss. For flat graphics with text the AVIF is still smaller, but check the result at your chosen quality: very low settings can soften thin lines. For logos and icons that must stay pixel-perfect, PNG to WebP in lossless mode is the safer optimization.',
      'AVIF is aimed at websites and apps; every current browser displays it, but many desktop programs do not open it yet, so keep the PNG originals. The encoder runs in background workers in your browser, so even large batches do not freeze the page.',
      'A typical use is a product catalogue: hundreds of cut-out photos on transparent backgrounds, which AVIF can make several times lighter than the original PNG files.',
    ],
    faq: [
      {
        q: 'Does AVIF support transparency like PNG?',
        a: 'Yes. AVIF has a full alpha channel, so transparent backgrounds survive the conversion.',
      },
      {
        q: 'Is PNG to AVIF lossless?',
        a: 'No, our AVIF output is lossy. At the default quality the difference is hard to see, but keep the PNG if you need an exact copy.',
      },
      {
        q: 'How do I make my website images smaller?',
        a: 'Convert PNG and JPG images to AVIF or WebP, resize them to the size they are displayed at, and keep originals for editing.',
      },
      {
        q: 'Will AVIF files open in Photoshop?',
        a: 'Only in recent versions or with plug-ins. Keep the PNG for editing and use AVIF for publishing.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-ico': {
    title: 'PNG to ICO Converter — Favicons, Free',
    description:
      'Create a multi-size ICO favicon from a PNG in your browser: 16, 32, 48 and 256 px in one file. Free, no upload.',
    answer:
      'To convert PNG to ICO, drop a square PNG on ImgAlchemy and download the ICO file, which contains the 16, 32, 48 and 256-pixel sizes. It is free and runs in your browser.',
    explainer: [
      'ICO is the icon format of Windows and the traditional format of the favicon.ico file that browsers look for at the root of a website. Its particularity is that one file holds several sizes of the same icon, so each place it appears, a browser tab, a shortcut or the taskbar, can use the size that looks sharpest.',
      'ImgAlchemy builds that file from your PNG: it fits the image into a transparent square for each size and stores each size as a PNG inside the ICO, which every modern system supports. By default you get 16, 32, 48 and 256 pixels; you can choose a smaller set in Settings.',
      'Start from a square PNG of at least 256×256 with a transparent background, and keep the design simple: at 16 pixels fine text and thin lines disappear. Modern sites usually add PNG icons and an SVG favicon declared in the HTML, but a favicon.ico at the root remains the most widely understood fallback.',
    ],
    faq: [
      {
        q: 'What size should a favicon PNG be?',
        a: 'Start from a square PNG of at least 256×256 pixels. The ICO includes smaller versions generated from it.',
      },
      {
        q: 'Which sizes are inside the ICO file?',
        a: '16, 32, 48 and 256 pixels by default. Settings offers smaller sets, such as 16, 32 and 48.',
      },
      {
        q: 'Does the ICO keep transparency?',
        a: 'Yes. Each size is stored as a PNG inside the ICO, alpha channel included.',
      },
      {
        q: 'How do I add a favicon.ico to my website?',
        a: 'Put the file at the root of your site as /favicon.ico. Browsers request it automatically; you can also declare it with a link rel="icon" tag.',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-png': {
    title: 'SVG to PNG Converter — Free & Private',
    description:
      'Rasterize SVG files to PNG with transparency, safely in your browser. Free, no sign-up, nothing uploaded, batch ZIP download.',
    answer:
      'To convert SVG to PNG, drop the SVG files on ImgAlchemy and download the PNGs. Transparency is kept and the files are converted in your browser.',
    explainer: [
      'SVG describes an image with shapes and text rather than pixels, so it stays sharp at any size. That is perfect for logos and icons on the web, but many places still want a bitmap: social networks, email signatures, presentation software, app stores and older editors.',
      'Converting SVG to PNG renders the drawing into pixels at the size defined in the SVG, keeping transparent areas transparent. PNG is the right target because it is lossless: edges and flat colors stay crisp, with none of the halos JPG would add around them.',
      'For safety, the SVG is drawn the way an image tag draws it: scripts inside the file never run and external images or fonts are never fetched. That also means an SVG relying on web fonts loaded from elsewhere shows a fallback font; converting the text to outlines in your design tool avoids it. Files without a declared size are rendered 1024 pixels wide.',
    ],
    faq: [
      {
        q: 'What size will the PNG be?',
        a: 'The width and height declared in the SVG. Files without a size are rendered 1024 pixels wide, keeping their proportions.',
      },
      {
        q: 'Does SVG to PNG keep the transparent background?',
        a: 'Yes. Areas with no fill stay transparent in the PNG.',
      },
      {
        q: 'Why does my text look different in the PNG?',
        a: 'External web fonts are not loaded, for safety. Convert text to outlines in your editor, or embed the font in the SVG.',
      },
      {
        q: 'Is it safe to convert an SVG file?',
        a: 'Yes. The SVG is rendered like an image, so any script it contains never runs, and nothing is uploaded.',
      },
    ],
    updated: UPDATED,
  },
  'gif-to-webp': {
    title: 'GIF to WebP Converter — Free & Private',
    description:
      'Convert GIF images to lighter WebP files in your browser. Free, no sign-up, no upload. Batch convert and download as ZIP.',
    answer:
      'To convert GIF to WebP, drop the GIF files on ImgAlchemy and download the WebP images. It is free and runs on your device.',
    explainer: [
      'GIF dates back to 1987. It is limited to 256 colors per frame and compresses poorly, which is why GIF files are often surprisingly heavy. WebP supports millions of colors and full transparency, and is usually much lighter.',
      'Animations stay animations: every frame is converted, with its own timing and the number of loops of the original. ImgAlchemy stores only the part of the picture that changes from one frame to the next, so a WebP is often half the weight of the GIF or less. In Settings you can change the speed, the number of plays, or drop every other frame to go lighter still. Still GIFs, such as old logos and buttons, convert just as well.',
      'WebP is displayed by every current browser, so the converted images can go straight onto a website. For graphics with flat colors and text, turn on Lossless in Settings to keep the edges crisp.',
      'Static GIF buttons, badges and old banners are good candidates: the WebP keeps their look, supports semi-transparent edges, and loads faster on mobile connections.',
    ],
    faq: [
      {
        q: 'Is WebP smaller than GIF?',
        a: 'Almost always, often several times smaller for still images, with more colors available.',
      },
      {
        q: 'Does GIF to WebP keep the animation?',
        a: 'Yes. All the frames, their timing and the loop count are kept, and the file card tells you how many frames the WebP has.',
      },
      {
        q: 'Does WebP keep GIF transparency?',
        a: 'Yes, and better: WebP supports semi-transparent pixels, while GIF only has fully transparent ones.',
      },
      {
        q: 'Can I use WebP instead of GIF on my website?',
        a: 'Yes, every current browser displays WebP, and lighter images make pages faster.',
      },
    ],
    updated: '2026-12-18',
  },
  'webp-to-gif': {
    title: 'WebP to GIF Converter — Free & Private',
    description:
      'Convert WebP images to GIF for apps and old software that need it. Free, in your browser, no upload. Choose the color count.',
    answer:
      'To convert WebP to GIF, drop the WebP files on ImgAlchemy, select GIF and download the results. It is free and the conversion stays on your device.',
    explainer: [
      'GIF is old and limited, yet some places still accept nothing else: messaging apps and forums that take GIF but not WebP, legacy content management systems, email newsletters, and software from before WebP existed. Converting WebP to GIF is a compatibility move.',
      'The main limit is color. A GIF can hold at most 256 colors, so ImgAlchemy builds the best palette it can for your image; photos may show some banding, while logos, icons and flat illustrations convert cleanly. You can reduce the number of colors in Settings to make the file smaller.',
      'Transparency is kept, but GIF only knows fully transparent or fully opaque pixels, so soft edges become hard. An animated WebP becomes an animated GIF with the same frames and timing, usually a heavier one: reduce the colors or drop every other frame to lighten it. For photos you need to share widely, WebP to JPG gives a better-looking and smaller result.',
      'For stickers and simple graphics with a handful of colors, the GIF often ends up small and looks identical to the WebP.',
    ],
    faq: [
      {
        q: 'Why does my GIF look grainy?',
        a: 'GIF is limited to 256 colors. Photos with smooth gradients lose some nuance; graphics with few colors look the same.',
      },
      {
        q: 'Does WebP to GIF keep the animation?',
        a: 'Yes. An animated WebP gives an animated GIF with the same frames, timing and number of loops.',
      },
      {
        q: 'Can I make the GIF smaller?',
        a: 'Lower the number of colors in Settings. 64 or 128 colors are often enough for simple graphics.',
      },
      {
        q: 'Is the transparent background kept?',
        a: 'Yes, but GIF has only on/off transparency, so semi-transparent edges become either solid or transparent.',
      },
    ],
    updated: '2026-12-18',
  },
  'apng-to-gif': {
    title: 'APNG to GIF Converter — Free & Private',
    description:
      'Convert animated PNG files to GIF that plays everywhere, with every frame and its timing. Free, in your browser, no upload, batch ZIP.',
    answer:
      'To convert APNG to GIF, drop the animated PNG files on ImgAlchemy and download the GIFs. Every frame is kept, it is free, and the files stay on your device.',
    explainer: [
      'APNG is the animated version of PNG. It shows millions of colors and smooth transparency, and every current browser plays it, but many other places do not: email clients, office suites, older phones and several chat apps show a frozen first frame. GIF is the animation format they all understand.',
      'ImgAlchemy reads each frame of the APNG, with its position, timing and blending, and writes a looping GIF with the same rhythm. One palette of up to 256 colors is chosen for the whole animation, so colors do not flicker from one frame to the next, and dithering mixes them to suggest the missing shades.',
      'Two things change. Semi-transparent pixels become fully transparent or fully opaque, because GIF has nothing in between, and an animation with photos or gradients can end up heavier. To lighten it, lower the number of colors, drop every other frame, or set a maximum size on the Optimize GIF page.',
      'Animated stickers, screen recordings saved as APNG, loading indicators and emoji exported from design tools are the usual candidates. An ordinary PNG without animation also works and gives a still GIF.',
    ],
    faq: [
      {
        q: 'What is the difference between APNG and GIF?',
        a: 'APNG has millions of colors and smooth transparency, while GIF has 256 colors and on/off transparency. GIF is understood by far more apps.',
      },
      {
        q: 'How do I know if my PNG is animated?',
        a: 'Open it in a browser: an APNG moves. After the conversion, the file card also says how many frames were kept.',
      },
      {
        q: 'Will the GIF be larger than the APNG?',
        a: 'Sometimes, mostly with photos and gradients. Flat drawings with few colors often get smaller.',
      },
      {
        q: 'Is the speed of the animation kept?',
        a: 'Yes, frame by frame. You can also make it slower or faster, from ×0.5 to ×2, in Settings.',
      },
    ],
    updated: '2026-12-18',
  },
  'jfif-to-jpg': {
    title: 'JFIF to JPG Converter — Free & Private',
    description:
      'Rename-proof way to turn .jfif files into standard .jpg images, in your browser. Free, no upload, batch ZIP download.',
    answer:
      'To convert JFIF to JPG, drop the .jfif files on ImgAlchemy and download them as .jpg. It is free, instant, and the images never leave your device.',
    explainer: [
      'A .jfif file is a JPEG. JFIF, the JPEG File Interchange Format, is the standard way JPEG images have been stored since the early 1990s; the .jfif extension mostly appears when Windows saves images from a browser, because of how a registry setting maps the image type to an extension.',
      'The image inside is fine, but some upload forms, apps and online services check the extension and refuse anything that is not .jpg or .jpeg. That is why a quick JFIF to JPG conversion is often all you need.',
      'ImgAlchemy reads the file by its content, not its name, recognizes it as a JPEG and writes a standard .jpg. You can keep the quality high in Settings to avoid any visible change, and location metadata is removed by default. If you only have one file and trust it, renaming .jfif to .jpg also works.',
      'The conversion also tidies the file: a clean .jpg name, the orientation applied to the pixels, and no hidden metadata travelling with the picture.',
    ],
    faq: [
      {
        q: 'What is a JFIF file?',
        a: 'A JPEG image with a .jfif extension. JFIF is the file format behind most JPEG images.',
      },
      {
        q: 'Can I just rename .jfif to .jpg?',
        a: 'Usually yes, since it is the same format. Converting is safer when you have many files or want metadata removed.',
      },
      {
        q: 'Why does Windows save images as JFIF?',
        a: 'A registry setting associates the JPEG type with the .jfif extension on some systems, so browsers use it when saving.',
      },
      {
        q: 'Does JFIF to JPG reduce quality?',
        a: 'The image is re-encoded; at the default quality of 82 the change is invisible, and higher settings keep it even closer.',
      },
    ],
    updated: UPDATED,
  },
  'tiff-to-jpg': {
    title: 'TIFF to JPG Converter — Free & Private',
    description:
      'Convert large TIFF scans and photos to light JPG files in your browser. Free, no upload, every page of a scan, ZIP for batches.',
    answer:
      'To convert TIFF to JPG, drop the TIFF files on ImgAlchemy and download the JPGs. It is free and the conversion runs on your device.',
    explainer: [
      'TIFF has been around since 1986 and remains the format of scanners, professional photography and print. It can store images without loss and in high bit depths, which makes the files large: a single scanned page or photo can weigh tens of megabytes.',
      'For sharing, email or the web, those files are impractical, and many browsers and phones cannot even display TIFF. Converting to JPG reduces the size dramatically while keeping a quality that is more than enough on screen and for ordinary prints.',
      'ImgAlchemy reads uncompressed, LZW and Deflate TIFF files with its own decoder, so it works in every browser. A TIFF can contain several pages, such as a multi-page scan: each page becomes a JPG of its own, with its number in the file name. Keep your TIFF originals for archiving and professional printing.',
      'A typical case is a batch of scanned documents or film negatives: converted to JPG, a whole album becomes small enough to share by email or upload to a photo service.',
    ],
    faq: [
      {
        q: 'Why are TIFF files so large?',
        a: 'They usually store images without loss, sometimes in 16 bits per channel, so every detail is kept at a high cost in size.',
      },
      {
        q: 'Can I convert a multi-page TIFF to JPG?',
        a: 'Yes. Each page becomes a separate JPG, with its number in the file name. Download them one by one or together in a ZIP.',
      },
      {
        q: 'Is JPG good enough instead of TIFF?',
        a: 'For screens, email and most prints, yes at high quality. For archiving and professional print work, keep the TIFF.',
      },
      {
        q: 'Do I need Photoshop to open TIFF?',
        a: 'No. This page converts TIFF in any browser, and the JPG opens everywhere.',
      },
    ],
    updated: UPDATED,
  },
  'bmp-to-jpg': {
    title: 'BMP to JPG Converter — Free & Private',
    description:
      'Shrink heavy BMP images by converting them to JPG in your browser. Free, unlimited, no upload, batch ZIP download.',
    answer:
      'To convert BMP to JPG, drop the BMP files on ImgAlchemy and download the JPGs. It is free, unlimited, and runs on your device.',
    explainer: [
      'BMP is the bitmap format of Windows. It usually stores every pixel with no compression at all, which is why a BMP is often ten times larger than the same picture as a JPG. Old software, screenshots from older systems and some industrial or scientific tools still produce BMP files.',
      'Converting BMP to JPG makes those images light enough to email, upload and store, and readable by any phone or website. For photos and scans the quality loss is invisible at normal settings.',
      'For screenshots, diagrams and images with text, PNG is often a better target than JPG: it is lossless, still much smaller than BMP, and keeps letters sharp. Both conversions run entirely in your browser.',
      'Screenshots from older Windows versions, images exported by measuring instruments and pictures from early digital cameras are typical examples. Because BMP is so simple, your browser decodes it directly, so even large batches convert quickly without any upload, and you can download all the results together in one ZIP file.',
    ],
    faq: [
      {
        q: 'How much smaller is JPG than BMP?',
        a: 'Often 10 to 20 times smaller for photos, because BMP is usually uncompressed.',
      },
      {
        q: 'Should I convert BMP to JPG or PNG?',
        a: 'JPG for photos, PNG for screenshots, text and graphics that must stay sharp.',
      },
      {
        q: 'Does BMP to JPG lose quality?',
        a: 'Slightly, as JPG is lossy; at quality 82 or above it is not visible on screen.',
      },
      {
        q: 'Is BMP still used?',
        a: 'Rarely for photos, but it remains common in older Windows software, embedded systems and some scientific tools.',
      },
    ],
    updated: UPDATED,
  },
  'raw-to-jpg': {
    title: 'RAW to JPG Converter — Free Camera RAW',
    description:
      'Convert camera RAW files (NEF, CR2, CR3, ARW, DNG and more) to JPG for free, in your browser. No upload, no sign-up, whole batches at once.',
    answer:
      'To convert RAW to JPG, drop your camera files on ImgAlchemy and download the JPGs. Each one comes from the JPEG preview your camera saved inside the RAW file, and nothing leaves your device.',
    explainer: [
      'A RAW file is what the camera sensor recorded, before any processing: Nikon NEF, Canon CR2 and CR3, Sony ARW, Fujifilm RAF, Panasonic RW2, Olympus ORF and Adobe DNG are all RAW formats. They keep far more information than a JPG, which is great for editing exposure and white balance, but they are large and need special software to open.',
      'Next to the sensor data, nearly every camera also stores a finished JPEG: the picture you see on its screen when you review a shot. ImgAlchemy finds the largest one, turns it the right way up and converts it. The colors are the ones your camera chose, and a folder of heavy files is done in seconds.',
      'This is not a RAW development: exposure and white balance cannot be changed here. Most recent cameras store the preview at full size, while some older models only keep a smaller one, so each file card shows the resolution you get. For serious editing, keep the RAW and use a RAW editor.',
    ],
    faq: [
      {
        q: 'Which RAW formats can I convert?',
        a: 'NEF, NRW, CR2, CR3, ARW, DNG, ORF, RAF and RW2.',
      },
      {
        q: 'Are my RAW files uploaded?',
        a: 'No. Your browser reads them on your device, so even very large files start converting at once.',
      },
      {
        q: 'Will the JPG look like my camera’s JPG?',
        a: 'Yes. It is the preview made by the camera itself, with its own colors and picture style.',
      },
      {
        q: 'Why is my JPG smaller than the photo?',
        a: 'Some cameras only store a reduced preview in the RAW file. The card shows its size; a RAW editor can develop the full photo.',
      },
    ],
    updated: '2026-12-18',
  },
  'nef-to-jpg': {
    title: 'NEF to JPG Converter — Free Nikon RAW',
    description:
      'Convert Nikon NEF RAW photos to JPG for free, right in your browser. Nothing is uploaded, and you can drop a whole shoot at once.',
    answer:
      'To convert NEF to JPG, drop your Nikon RAW files on ImgAlchemy and download the JPGs. They are made from the JPEG your Nikon stored in each NEF, on your own device.',
    explainer: [
      'NEF, short for Nikon Electronic Format, is the RAW format of Nikon cameras, from entry-level DSLRs to the Z mirrorless series. A NEF keeps all the data the sensor captured, usually in 12 or 14 bits per channel, along with the camera settings. That flexibility is invaluable when editing, but NEF files are large and most phones, websites and office apps cannot open them.',
      'Nikon cameras also write a JPEG version of the photo in every NEF, usually at full resolution. ImgAlchemy extracts it, applies the rotation and saves it with the quality you choose. You get the Picture Control and white balance set on the camera, without installing anything.',
      'It is the quickest way to sort, send or publish pictures from a shoot. Keep the NEF originals: they remain the best source for any serious editing in software such as Nikon NX Studio, Lightroom or darktable, where you can still recover highlights and shadows.',
    ],
    faq: [
      {
        q: 'How do I open a NEF file without Nikon software?',
        a: 'Convert it to JPG here, or use a RAW editor such as darktable, RawTherapee or Lightroom.',
      },
      {
        q: 'Does NEF to JPG lose quality?',
        a: 'The JPG has less data than the NEF, so keep the original for editing. For viewing and sharing, the JPG looks fine.',
      },
      {
        q: 'Are NEF files from Z cameras supported?',
        a: 'Yes. They hold a JPEG preview like those of Nikon DSLRs, even when the sensor data uses a newer compression.',
      },
      {
        q: 'Do my NEF files leave my computer?',
        a: 'No. They are read by your browser and never sent anywhere.',
      },
    ],
    updated: '2026-12-18',
  },
  'cr2-to-jpg': {
    title: 'CR2 to JPG Converter — Free Canon RAW',
    description:
      'Convert Canon CR2 and CR3 RAW photos to JPG for free, on your own device. No upload, no sign-up, and no limit on the number of files.',
    answer:
      'To convert CR2 to JPG, drop your Canon RAW files on ImgAlchemy and download the JPGs. The full-size JPEG your Canon saved in each file is extracted in your browser.',
    explainer: [
      'CR2 is the RAW format Canon used for more than a decade, roughly from 2004 to 2018, in EOS cameras such as the 5D, 6D, 7D and the Rebel series. Newer Canon cameras save CR3 instead. Like every RAW file, a CR2 stores the unprocessed sensor data, which leaves a lot of room for editing but cannot be opened by most everyday apps.',
      'What few people know is that a CR2 also holds a ready-made JPEG of the photo, normally as large as the photo itself. ImgAlchemy reads that picture, turns portrait shots upright and converts them at the quality you choose, so the result matches what you saw on the back of the camera.',
      'If you shot many CR2 files, drop them all at once and download everything as a ZIP. CR3 files work the same way. To change exposure or white balance after the shot, open the original in Canon Digital Photo Professional or another RAW editor instead.',
    ],
    faq: [
      {
        q: 'What is the difference between CR2 and CR3?',
        a: 'CR3 is the newer Canon RAW format, used since 2018, with smaller files. Both convert to JPG here.',
      },
      {
        q: 'Can I convert CR2 to JPG on a phone?',
        a: 'Yes. Open this page in the phone’s browser and choose the files: the conversion happens on the phone.',
      },
      {
        q: 'Does the JPG keep the colors of my Canon?',
        a: 'Yes. The camera made it with the Picture Style and white balance chosen for the shot.',
      },
      {
        q: 'Is there a size limit for CR2 files?',
        a: 'No fixed limit. A typical CR2 of 20 to 40 MB converts in a moment on a recent device.',
      },
    ],
    updated: '2026-12-18',
  },
  'dng-to-jpg': {
    title: 'DNG to JPG Converter — Free & Private',
    description:
      'Convert DNG raw photos from phones and cameras to JPG for free. The files stay on your device and the JPGs are ready in seconds.',
    answer:
      'To convert DNG to JPG, drop the DNG files on ImgAlchemy and download the JPGs. Your browser extracts the JPEG preview stored in each DNG, without sending the file anywhere.',
    explainer: [
      'DNG, the Digital Negative, is an open RAW format published by Adobe in 2004. Some cameras such as Leica and Pentax models save DNG directly, smartphones use it for their pro or RAW modes, including Apple ProRAW on iPhone, and photographers convert other RAW formats to DNG for archiving.',
      'A DNG is technically a TIFF-based file whose main image is raw sensor data that must be developed, which is why browsers and most apps cannot show it. Most DNG files also carry a JPEG preview, so other software can display the photo quickly. That preview is what ImgAlchemy converts.',
      'Its size depends on the app that wrote the file: Adobe software and many cameras can embed a full-size preview, while some phone apps store a small one or none at all. The file card tells you the resolution, or says clearly when there is no preview. Keep the DNG if you plan to edit the photo later.',
    ],
    faq: [
      {
        q: 'How do I open a DNG file?',
        a: 'Convert it to JPG here, or use a RAW editor such as Lightroom, darktable or the Photos app on recent Macs.',
      },
      {
        q: 'Can I convert iPhone ProRAW DNG to JPG?',
        a: 'Yes, when the file contains a JPEG preview. If it has none, the card says so; the Photos app can then export a JPG.',
      },
      {
        q: 'Why is my DNG file so big?',
        a: 'It holds raw sensor data in high bit depth, sometimes with extra processing data, so it is much larger than a JPG.',
      },
      {
        q: 'Is converting DNG to JPG safe?',
        a: 'Yes. The file is never uploaded, and the location is removed from the JPG unless you choose to keep it.',
      },
    ],
    updated: '2026-12-18',
  },
  'psd-to-png': {
    title: 'PSD to PNG Converter — Free & Private',
    description:
      'Turn Photoshop PSD files into PNG images without Photoshop, transparency included. Free, in your browser, with no upload.',
    answer:
      'To convert PSD to PNG, drop the PSD files on ImgAlchemy and download the PNGs. Your browser reads the flattened image Photoshop saved in the file, and your design stays on your device.',
    explainer: [
      'PSD is Adobe Photoshop’s working format. It stores layers, masks, adjustment layers and text separately, which is what makes it editable, and it is why you cannot open a PSD in a browser or in most image viewers.',
      'Fortunately, Photoshop saves a flattened composite image inside each PSD when “Maximize compatibility” is on, which is the default. ImgAlchemy reads that composite and saves it as a PNG, keeping transparency. You get what the document looked like when it was last saved, including effects and fonts you do not have.',
      'RGB, CMYK, grayscale and indexed documents are supported, in 8, 16 or 32 bits per channel. Layers are not exported separately. If a PSD was saved without the compatibility option, there is nothing to read: you get a message instead of a blank picture, and saving it again with the option fixes that.',
      'That makes it easy to share a design with a client or a teammate who does not use Photoshop.',
    ],
    faq: [
      {
        q: 'How do I open a PSD file without Photoshop?',
        a: 'Convert it to PNG here to see and share the image. To edit layers, use an editor such as Photopea, GIMP or Affinity Photo.',
      },
      {
        q: 'Does PSD to PNG keep transparency?',
        a: 'Yes. Transparent areas of the document stay transparent in the PNG.',
      },
      {
        q: 'Can I export each layer as a PNG?',
        a: 'Not here: we export the flattened image. Use an editor to export layers one by one.',
      },
      {
        q: 'Why are the colors of my PSD slightly different?',
        a: 'A CMYK document, or one with a wide-gamut profile, is converted to screen colors in a simple way. Convert it to sRGB in Photoshop first for exact colors.',
      },
    ],
    updated: '2026-12-18',
  },
  'pdf-to-jpg': {
    title: 'PDF to JPG',
    description:
      'Convert selected PDF pages into JPG images in your browser. Choose the resolution and background before rendering.',
    answer:
      'Convert selected PDF pages into JPG images in your browser. Choose the resolution and background before rendering.',
    explainer: [
      'JPG suits photo albums and keeps files small. Leave the field empty to export the entire PDF as JPG files, or enter 1-3,5 to include the first three pages and page five. The numbers in each JPG filename refer to the original document, so you can match an image to its source even when you skip a section.',
      'Start with 150 DPI for a readable JPG preview on a screen. Choose 72 DPI for small thumbnails or 300 DPI for printing and fine details. Doubling the resolution creates four times as many pixels per page, so try a short range before converting a long document to JPG.',
      'Download each JPG image separately or use the ZIP button once the queue finishes. Open one page at its actual size to check small text and the background color before sending the whole set of JPG images to someone else. Your browser renders the pages locally. Unlock protected documents before creating JPG images.',
    ],
    faq: [
      {
        q: 'Which PDF pages become JPG images?',
        a: 'Leave the field empty to export the entire PDF as JPG files, or enter 1-3,5 to include the first three pages and page five.',
      },
      {
        q: 'Which resolution works for JPG?',
        a: 'Start with 150 DPI for a readable JPG preview on a screen.',
      },
      {
        q: 'How do I save multiple JPG files?',
        a: 'Download each JPG image separately or use the ZIP button once the queue finishes.',
      },
      {
        q: 'Does PDF to JPG require an upload?',
        a: 'Your browser renders the pages locally. Unlock protected documents before creating JPG images.',
      },
    ],
    updated: '2026-12-18',
  },
  'pdf-to-png': {
    title: 'PDF to PNG',
    description:
      'Convert selected PDF pages into PNG images in your browser. Choose the resolution and background before rendering.',
    answer:
      'Convert selected PDF pages into PNG images in your browser. Choose the resolution and background before rendering.',
    explainer: [
      'PNG preserves sharp text and lines without compression artifacts. Leave the field empty to export the entire PDF as PNG files, or enter 1-3,5 to include the first three pages and page five. The numbers in each PNG filename refer to the original document, so you can match an image to its source even when you skip a section.',
      'Start with 150 DPI for a readable PNG preview on a screen. Choose 72 DPI for small thumbnails or 300 DPI for printing and fine details. Doubling the resolution creates four times as many pixels per page, so try a short range before converting a long document to PNG.',
      'Download each PNG image separately or use the ZIP button once the queue finishes. Open one page at its actual size to check small text and the background color before sending the whole set of PNG images to someone else. Your browser renders the pages locally. Unlock protected documents before creating PNG images.',
    ],
    faq: [
      {
        q: 'Which PDF pages become PNG images?',
        a: 'Leave the field empty to export the entire PDF as PNG files, or enter 1-3,5 to include the first three pages and page five.',
      },
      {
        q: 'Which resolution works for PNG?',
        a: 'Start with 150 DPI for a readable PNG preview on a screen.',
      },
      {
        q: 'How do I save multiple PNG files?',
        a: 'Download each PNG image separately or use the ZIP button once the queue finishes.',
      },
      {
        q: 'Does PDF to PNG require an upload?',
        a: 'Your browser renders the pages locally. Unlock protected documents before creating PNG images.',
      },
    ],
    updated: '2026-12-18',
  },
  'jxl-to-jpg': {
    title: 'JPEG XL to JPG Converter — Free & Private',
    description:
      'Convert JPEG XL (.jxl) images to JPG in your browser so they open everywhere. Free, no upload, batch ZIP download.',
    answer:
      'To convert JXL to JPG, drop the .jxl files on ImgAlchemy and download the JPGs. It is free and the decoding runs in your browser.',
    explainer: [
      'JPEG XL is a modern image format standardized in 2022. It compresses very efficiently, supports wide color, high bit depth and transparency, and can even recompress existing JPEG files losslessly to make them about 20 % smaller. Safari 17 displays it, and some cameras and editors now save it.',
      'Support elsewhere is still thin: Chrome and Edge do not display JPEG XL, and many apps and upload forms reject .jxl files. Converting to JPG gives you a file anyone can open.',
      'Our converter uses your browser’s own decoder when it has one, and otherwise downloads a JPEG XL decoder once, when you first convert a .jxl file. It is larger than our other codecs, so the first conversion may take a moment on a slow connection, but the conversion itself happens on your device. Transparent areas are filled with white, or the color you choose in Settings.',
      'Once converted, the JPG can be shared, printed or uploaded anywhere, while you keep the JPEG XL original.',
    ],
    faq: [
      {
        q: 'What is a JXL file?',
        a: 'A JPEG XL image, a modern format with better compression than JPEG and support for HDR and transparency.',
      },
      {
        q: 'Why can’t Chrome open JXL images?',
        a: 'Chrome removed its experimental JPEG XL support. Safari displays it; for other browsers, convert to JPG.',
      },
      {
        q: 'Does JXL to JPG lose quality?',
        a: 'The JPG is a lossy copy, but at the default quality the difference is not visible on screen.',
      },
      {
        q: 'Is the file uploaded?',
        a: 'No, the JPEG XL is decoded and the JPG written in your browser.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-jxl': {
    title: 'JPG to JPEG XL Converter — Free',
    description:
      'Convert JPG photos to JPEG XL for smaller, modern files. Free, encoded on our secure server, files deleted within an hour.',
    answer:
      'To convert JPG to JPEG XL, drop your photos on ImgAlchemy, agree to use our secure server, and download the .jxl files. It is free and the files are deleted within an hour.',
    explainer: [
      'JPEG XL is designed as a long-term successor to JPEG. It gives smaller files at the same quality, keeps more detail in highlights and shadows, and supports HDR, wide color and transparency. Photographers and archivists like it because it is efficient and royalty-free.',
      'Encoding JPEG XL takes more computing power and a large encoder, so ImgAlchemy does it on our secure server instead of making your browser download it. We ask before uploading, encode the photo with the quality and effort from Settings, and delete the files within an hour.',
      'Before publishing JPEG XL images, check where they will be viewed: Safari displays them, Chrome and Edge currently do not, so websites still need a JPG, WebP or AVIF fallback. For web performance today, JPG to AVIF or JPG to WebP are the safer choices; JPEG XL shines for archives and workflows that support it.',
      'Your original JPGs stay untouched on your device; only copies are sent to the server.',
    ],
    faq: [
      {
        q: 'Is JPEG XL better than JPG?',
        a: 'Yes for compression and features: smaller files, HDR and transparency. JPG still wins on compatibility.',
      },
      {
        q: 'Which browsers support JPEG XL?',
        a: 'Safari 17 and later. Chrome and Edge do not display it at the moment.',
      },
      {
        q: 'Why is JPG to JXL done on a server?',
        a: 'The JPEG XL encoder is too heavy to download into every browser, so we run it on our secure server and delete files within an hour.',
      },
      {
        q: 'Should I convert my photo archive to JPEG XL?',
        a: 'It can save space, but keep the original JPGs until the software you rely on reads JPEG XL.',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-jpg': {
    title: 'SVG to JPG Converter — Free & Private',
    description:
      'Turn SVG logos and drawings into JPG images in your browser, on a white or custom background. Free, no sign-up, no upload.',
    answer:
      'To convert SVG to JPG, drop the SVG files on ImgAlchemy and download the JPGs. Transparent areas get a white background, and nothing leaves your browser.',
    explainer: [
      'SVG is a vector format: it describes shapes, lines and text instead of pixels, so a logo or a chart stays sharp at any size. Many places still refuse it, though. Online forms, marketplaces, printing services, office documents and messaging apps often accept only ordinary pictures, and JPG is the one they all take.',
      'Converting SVG to JPG renders the drawing into pixels at the size declared in the file, or 1024 pixels wide when the SVG has no size. JPG has no transparency, so transparent areas are filled with a background color: white by default, or any color you choose in Settings. If you need to keep the transparency, convert the SVG to PNG instead.',
      'The file is drawn the way an image tag draws it, so scripts inside the SVG never run and nothing is fetched from the internet. Text set in a web font loaded from elsewhere falls back to a system font; converting text to outlines in your design tool before exporting avoids the surprise.',
      'A typical use: a company logo delivered as SVG that has to go into a slide deck, a quote or an email signature that only takes JPG.',
    ],
    faq: [
      {
        q: 'Why does my SVG get a white background as JPG?',
        a: 'JPG cannot store transparency, so empty areas need a color. White is the default; pick another background color in Settings, or convert to PNG to keep the transparency.',
      },
      {
        q: 'Which resolution will the JPG have?',
        a: 'The width and height written in the SVG. When the file declares none, it is rendered 1024 pixels wide with its proportions kept.',
      },
      {
        q: 'Is JPG or PNG better for an SVG logo?',
        a: 'PNG keeps flat colors crisp and supports transparency, so it is usually better for logos. Choose JPG when the place you upload to only accepts JPG, and raise the quality to limit artifacts around edges.',
      },
      {
        q: 'Can I convert several SVG icons to JPG at once?',
        a: 'Yes. Drop them all, or a whole folder, and download the JPGs one by one or together in a ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'gif-to-png': {
    title: 'GIF to PNG Converter — Free & Private',
    description:
      'Convert GIF images to lossless PNG in your browser, with transparency kept. Free, no sign-up, no upload, batch ZIP download.',
    answer:
      'To convert GIF to PNG, drop the GIF files on ImgAlchemy and download the PNGs. The conversion is lossless and runs on your device.',
    explainer: [
      'GIF and PNG are both lossless, but PNG was designed in the 1990s precisely to replace GIF. It is not limited to 256 colors, it supports smooth, semi-transparent edges, and editing software, office suites and design tools handle it far better than GIF.',
      'Converting a GIF to PNG keeps every pixel exactly as it is: no quality is lost and fully transparent areas stay transparent. It is the right move when you want to edit an old GIF graphic, put it in a document, or reuse it as a sticker or an overlay. The PNG is often a little smaller too, because its compression is more efficient.',
      'An animated GIF becomes an animated PNG, also called APNG: same frames, same timing, and every browser plays it. Apps that do not know APNG show the first frame as a normal picture. To get a still image from an animation on purpose, convert the GIF to JPG: only its first frame is used.',
      'Old website buttons, clip art and diagrams saved as GIF are the typical candidates: as PNG they open everywhere and can be retouched without losing anything.',
    ],
    faq: [
      {
        q: 'Is converting GIF to PNG lossless?',
        a: 'Yes. Both formats are lossless, so every pixel of the frame is kept exactly.',
      },
      {
        q: 'What happens to an animated GIF converted to PNG?',
        a: 'It stays animated: the result is an APNG with every frame. Apps without APNG support simply show the first one.',
      },
      {
        q: 'Does PNG keep the transparent background of my GIF?',
        a: 'Yes. Transparent pixels stay transparent, and PNG could even store softer, semi-transparent edges.',
      },
      {
        q: 'Why is PNG better than GIF for editing?',
        a: 'PNG has no 256-color limit and every editor supports it, so you can retouch, recolor and save the image again without losing quality.',
      },
    ],
    updated: '2026-12-18',
  },
  'ico-to-png': {
    title: 'ICO to PNG Converter — Free & Private',
    description:
      'Extract a PNG image from an ICO icon or favicon in your browser, with transparency kept. Free, no sign-up, no upload.',
    answer:
      'To convert ICO to PNG, drop the ICO files on ImgAlchemy and download the PNGs. Transparency is kept and the conversion runs on your device.',
    explainer: [
      'ICO is the icon format of Windows and of the classic favicon.ico file of websites. One ICO file usually holds the same icon in several sizes, from 16 to 256 pixels, so that each place it appears can pick the sharpest version. Outside of icons, though, the format is poorly supported: image editors, slide software and design tools often refuse it.',
      'Converting ICO to PNG turns the icon into an ordinary image that opens everywhere, with its transparent background intact. You get one of the sizes stored in the file, usually the largest, which gives the best quality if you resize it afterwards. PNG is lossless, so the result looks exactly like the icon.',
      'It is useful to recover a website logo from its favicon, to put an application icon into documentation or a presentation, or to edit an icon and then rebuild a new ICO from the edited PNG with the PNG to ICO converter.',
      'A whole folder of icons can be converted in one go and downloaded as a ZIP, which is practical when you migrate an old icon set to a modern design tool.',
    ],
    faq: [
      {
        q: 'Which size do I get when converting an ICO file?',
        a: 'One of the sizes stored in the icon, usually the largest. The file card shows the width and height of the result.',
      },
      {
        q: 'Can I get the PNG of a website favicon?',
        a: 'Yes. Save the favicon.ico file of the site, drop it here, and you get a PNG with its transparent background.',
      },
      {
        q: 'Does ICO to PNG keep the transparency?',
        a: 'Yes. The transparent areas of the icon stay transparent in the PNG.',
      },
      {
        q: 'How do I turn the PNG back into an icon?',
        a: 'Use the PNG to ICO converter: it builds a multi-size ICO file from your PNG.',
      },
    ],
    updated: '2026-12-05',
  },
  'webp-to-avif': {
    title: 'WebP to AVIF Converter — Free & Private',
    description:
      'Convert WebP images to AVIF, the lighter next-generation format, in your browser. Free, no sign-up, nothing uploaded.',
    answer:
      'To convert WebP to AVIF, drop the WebP images on ImgAlchemy and download the AVIF files. It is free, and the encoding runs on your device.',
    explainer: [
      'WebP and AVIF are both modern web formats, but AVIF is the newer one. Based on the AV1 video codec, it usually produces files 20 to 30 % smaller than WebP at the same visual quality, with smoother gradients and fewer blocky artifacts in skies and shadows. Every current browser displays it.',
      'Converting WebP to AVIF makes sense for websites that want the lightest possible images: product photos, banners and blog illustrations load faster, which helps Core Web Vitals. Keep in mind that each lossy conversion adds a little loss; if you still have the original JPG or PNG, converting from it gives a slightly better result.',
      'AVIF encoding is heavier than WebP: large images take a few seconds each in the browser. The Effort setting trades speed for size, and the default is a good balance. Transparency is kept.',
      'If an AVIF ends up larger than its WebP, which can happen with images that are already heavily compressed, the file card tells you, and you can simply keep the WebP.',
    ],
    faq: [
      {
        q: 'Is AVIF smaller than WebP?',
        a: 'Usually, by around 20 to 30 % at the same visual quality, especially for photos. Very small or heavily compressed WebP files sometimes gain nothing.',
      },
      {
        q: 'Why does WebP to AVIF take longer than other conversions?',
        a: 'AVIF compression is more complex. Large photos can take a few seconds each; lower Effort in Settings to go faster.',
      },
      {
        q: 'Can every browser display AVIF images?',
        a: 'Current versions of Chrome, Edge, Firefox and Safari all do. Very old browsers do not, so some sites keep a WebP or JPG fallback.',
      },
      {
        q: 'Does AVIF keep the transparency of a WebP?',
        a: 'Yes. AVIF supports full transparency, including semi-transparent edges.',
      },
    ],
    updated: '2026-12-05',
  },
  'tiff-to-png': {
    title: 'TIFF to PNG Converter — Free & Private',
    description:
      'Convert TIFF scans and graphics to lossless PNG in your browser. Free, no sign-up, no upload, every page of a scan, ZIP for batches.',
    answer:
      'To convert TIFF to PNG, drop the TIFF files on ImgAlchemy and download the PNGs. It is lossless, free and runs on your device.',
    explainer: [
      'TIFF is the format of scanners, faxes, print shops and professional imaging. It is reliable and lossless, but browsers cannot display it, most websites refuse it, and many phone apps cannot open it.',
      'PNG keeps the lossless quality of TIFF while being readable everywhere. That makes it the right choice for scanned documents with text, diagrams, maps, screenshots and anything with sharp edges, where the artifacts of JPG would be visible. Transparency stored in a TIFF is kept too.',
      'PNG files are usually smaller than uncompressed TIFF files, but larger than JPG. For photos you only want to share, TIFF to JPG gives lighter files; for documents and graphics you may edit again, PNG is the better target.',
      'ImgAlchemy converts every page of a TIFF file. When a TIFF contains several pages, such as a multi-page scan or a fax, each one becomes a PNG of its own, with its number in the file name.',
      'A common case is an office that scanned its paper archives to TIFF years ago: converted to PNG, the pages can be opened on any computer or phone, attached to an email or shown on an intranet, with the text still perfectly readable.',
    ],
    faq: [
      {
        q: 'Is TIFF to PNG lossless?',
        a: 'Yes. PNG stores every pixel without loss, so the image looks exactly like the TIFF.',
      },
      {
        q: 'Should I convert my scans to PNG or JPG?',
        a: 'PNG for text, drawings and documents you may edit; JPG for photos you only want to share, because the files are much lighter.',
      },
      {
        q: 'What about TIFF files with several pages?',
        a: 'Each page becomes a separate PNG, with its number in the file name. You can remove the pages you don’t need from the list.',
      },
      {
        q: 'Why is my PNG smaller than the TIFF?',
        a: 'Many TIFF files are stored without compression, while PNG always compresses losslessly. The picture is identical; only the way it is stored changes.',
      },
    ],
    updated: '2026-12-05',
  },
  'bmp-to-png': {
    title: 'BMP to PNG Converter — Free, No Upload',
    description:
      'Convert heavy BMP images to lossless PNG files in your browser. Free, unlimited, no upload, batch ZIP download.',
    answer:
      'To convert BMP to PNG, drop the BMP files on ImgAlchemy and download the PNGs. Nothing is lost, and the conversion runs on your device.',
    explainer: [
      'BMP is the old bitmap format of Windows. It usually stores every pixel as is, without compression, so the files are huge for what they show. Screenshots from old systems, Paint drawings and images exported by industrial or scientific software are often BMP.',
      'PNG stores exactly the same pixels with lossless compression. The image is identical, but the file is often several times smaller, and it opens on every phone, browser and website. For screenshots, diagrams, pixel art and anything with text, PNG is better than JPG because edges stay perfectly sharp.',
      'If a BMP has an alpha channel, the transparency is kept in the PNG. You can also convert hundreds of files at once: drop a whole folder and download everything in a ZIP.',
      'A typical case is an archive of old screenshots or scanned forms in BMP: as PNG, it takes a fraction of the disk space and can be shared without any special software.',
    ],
    faq: [
      {
        q: 'Does converting BMP to PNG lose quality?',
        a: 'No. PNG is lossless: every pixel of the BMP is kept exactly.',
      },
      {
        q: 'How much smaller is a PNG than a BMP?',
        a: 'It depends on the image, but screenshots and drawings often become five to ten times smaller; photos shrink less.',
      },
      {
        q: 'Should I choose PNG or JPG for BMP files?',
        a: 'PNG for screenshots, drawings and text, which must stay sharp; JPG for photos, where it gives much lighter files.',
      },
      {
        q: 'Can I convert a folder of BMP files to PNG?',
        a: 'Yes. Choose a folder or drop it on the page; all the images are converted and can be downloaded as a ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-ico': {
    title: 'JPG to ICO Converter — Favicons, Free',
    description:
      'Turn a JPG logo or photo into a multi-size ICO icon or favicon in your browser: 16 to 256 px in one file. Free, no upload.',
    answer:
      'To convert JPG to ICO, drop a JPG on ImgAlchemy and download the ICO file, which contains the 16, 32, 48 and 256-pixel sizes. It is free and runs in your browser.',
    explainer: [
      'An ICO file is what Windows uses for application and shortcut icons, and what browsers look for as favicon.ico at the root of a website. One ICO holds the same picture in several sizes, so a 16-pixel browser tab and a 256-pixel desktop shortcut both get a sharp version.',
      'ImgAlchemy builds that file from your JPG. Each size is fitted into a square, with transparent bands when the picture is not square, and stored as a PNG inside the ICO, which every current system reads. You get 16, 32, 48 and 256 pixels by default and can pick other sizes in Settings.',
      'JPG has no transparency, so the background of your picture stays visible in the icon. For a clean favicon, start from a simple, square image with a bold shape and few details: at 16 pixels, thin text and small elements disappear. If your logo exists as a PNG with a transparent background, the PNG to ICO converter gives a nicer result.',
      'Typical uses: a favicon for a small website or a blog, an icon for a desktop shortcut, or a custom folder icon on Windows.',
    ],
    faq: [
      {
        q: 'Can I make a favicon from a JPG photo?',
        a: 'Yes. Drop it here and you get a favicon.ico with several sizes. Crop the photo to a square first for the best result.',
      },
      {
        q: 'Will my JPG icon have a transparent background?',
        a: 'No. JPG has no transparency, so the background of the picture stays in the icon. Start from a PNG with a transparent background if you need one.',
      },
      {
        q: 'Which icon sizes does the ICO contain?',
        a: 'By default 16, 32, 48 and 256 pixels, which cover browser tabs, shortcuts and high-resolution screens. You can change the set in Settings.',
      },
      {
        q: 'How do I add the favicon.ico to my website?',
        a: 'Put the file at the root of your site so it is served at /favicon.ico, or point to it from the page head with a link rel="icon" tag.',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-pdf': {
    title: 'JPG to PDF Converter — Free, No Upload',
    description:
      'Turn JPG photos into PDF in your browser, one file per photo or merged into one document. A4, Letter or image size. Free, no upload.',
    answer:
      'To convert JPG to PDF, drop your photos on ImgAlchemy with PDF selected and download each PDF, or all of them as one document. It is free and the files never leave your device.',
    explainer: [
      'PDF is the format that forms, offices and online portals ask for: a scanned ID card, a receipt for an expense report, signed pages for an administration, or a set of photos to send as one attachment. A JPG is already an image, but a PDF fixes the page size, prints the same way everywhere and opens in any PDF reader, from a phone to a printer.',
      'ImgAlchemy places each photo on a page and stores it as a high-quality JPEG inside the PDF, so the document stays close to the size of the original. Choose the page in Settings: the size of the image itself, A4 or US Letter, with a margin of up to 50 mm. On A4 and Letter, a landscape photo gets a landscape page, and every image is centered without being enlarged.',
      'With two or more photos, the queue offers Download as one PDF: the pages follow the order of the list, so add the files in the order you want them. Everything happens in your browser, which matters for identity documents and invoices, and the PDF carries no author, date or camera information.',
    ],
    faq: [
      {
        q: 'How do I combine several JPGs into one PDF?',
        a: 'Drop all the photos at once with PDF selected, then click Download as one PDF. The pages follow the order of the list.',
      },
      {
        q: 'Can I choose A4 or Letter pages?',
        a: 'Yes. In Settings, pick A4 or US Letter instead of the image size, and add a margin if the document will be printed.',
      },
      {
        q: 'Will the PDF be bigger than my JPG?',
        a: 'Usually about the same size, since each photo is stored as a high-quality JPEG inside. A JPG that was heavily compressed can come out somewhat larger.',
      },
      {
        q: 'Is it safe to turn ID documents into a PDF here?',
        a: 'Yes. The conversion runs in your browser and nothing is uploaded, so scans of passports, payslips or invoices stay on your device.',
      },
    ],
    updated: '2026-12-05',
  },
  'png-to-pdf': {
    title: 'PNG to PDF Converter — Free & Private',
    description:
      'Convert PNG screenshots and graphics to PDF in your browser, one per file or merged into one. Transparent areas print on white. Free, no sign-up.',
    answer:
      'To convert PNG to PDF, drop the PNG files on ImgAlchemy, choose PDF and download the documents, separately or as one PDF. It is free and runs entirely in your browser.',
    explainer: [
      'PNG is the usual format of screenshots, diagrams, pages saved by scanning apps and graphics exported from design tools. Turning them into PDF makes sense when you need to send a document rather than a picture: a receipt, a slide from a meeting, a chart for a report, or several screenshots that should be read in a fixed order.',
      'In the PDF, each PNG gets its own page. Transparent areas are printed on white, since a document page is white, and the text and lines of a screenshot stay sharp because the image keeps its full resolution with high-quality compression. The page can take the size of the image, A4 or US Letter, with an optional margin, and a wide screenshot gets a landscape page.',
      'When the queue holds several PNG files, Download as one PDF joins them into a single document in the order of the list, ready to attach to an email or to upload to a portal that accepts only one file. The files are processed on your device and never uploaded.',
    ],
    faq: [
      {
        q: 'What happens to the transparent background of my PNG?',
        a: 'It becomes white, like the page of a printed document. Everything that is not transparent keeps its colors.',
      },
      {
        q: 'Can I merge several screenshots into one PDF?',
        a: 'Yes. Add them in the order you want, choose PDF, then use Download as one PDF once they are converted.',
      },
      {
        q: 'Can I search the text of a screenshot in the PDF?',
        a: 'No. The PDF holds the image, not its text; to select or search the words, you would need a separate OCR tool.',
      },
      {
        q: 'Does converting PNG to PDF reduce quality?',
        a: 'Very little. The image keeps its full resolution and is stored with high-quality compression, so text and lines stay sharp.',
      },
    ],
    updated: '2026-12-05',
  },
};
