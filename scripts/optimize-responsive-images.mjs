import sharp from 'sharp';

// Preserve source art; losslessly encode high-quality resized display variants.
for (const width of [620]) {
  await sharp('public/images/japanese-v2/logo.webp').resize({ width }).webp({ lossless: true, effort: 6 })
    .toFile(`public/images/japanese-v2/logo-${width}.webp`);
}
