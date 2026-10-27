import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    console.error('Usage: node scripts/prepare-gallery.mjs <gallery-slug>');
    process.exit(1);
}

const sourceRoot = path.resolve('public/images/gallery');
const thumbRoot = path.resolve('public/thumbs/images/gallery');
const sourceDir = path.resolve(sourceRoot, slug);
const thumbDir = path.resolve(thumbRoot, slug);
if (!sourceDir.startsWith(sourceRoot + path.sep) || !thumbDir.startsWith(thumbRoot + path.sep)) {
    throw new Error('Gallery path is outside the expected directory');
}

const maxBytes = 10 * 1024 * 1024;
const imagePattern = /\.(jpe?g|png|webp|gif)$/i;
const tempPattern = /__tmp(?:__tmp)*\.(jpe?g|png|webp|gif)$/i;
sharp.cache(false);
sharp.concurrency(1);

await fs.access(sourceDir);
await fs.mkdir(thumbDir, { recursive: true });

const entries = await fs.readdir(sourceDir, { withFileTypes: true });
const oldTemps = entries.filter(entry => entry.isFile() && tempPattern.test(entry.name));
const oldThumbTemps = (await fs.readdir(thumbDir, { withFileTypes: true }))
    .filter(entry => entry.isFile() && tempPattern.test(entry.name));
for (const entry of oldTemps) await fs.unlink(path.join(sourceDir, entry.name));
for (const entry of oldThumbTemps) await fs.unlink(path.join(thumbDir, entry.name));
console.log(`Removed ${oldTemps.length} abandoned source files and ${oldThumbTemps.length} abandoned thumbnails.`);

const photos = entries
    .filter(entry => entry.isFile() && imagePattern.test(entry.name) && !entry.name.includes('__tmp'))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b, 'pl'));
console.log(`Processing ${photos.length} photos in ${slug}.`);

let resized = 0;
let thumbed = 0;
const errors = [];

for (const [index, filename] of photos.entries()) {
    const sourcePath = path.join(sourceDir, filename);
    const sourcePart = `${sourcePath}.processing`;
    const thumbName = filename.replace(/\s+/g, '_').replace(/\.(png|gif|webp)$/i, '.jpg');
    const thumbPath = path.join(thumbDir, thumbName);
    const thumbPart = `${thumbPath}.processing`;

    try {
        const sourceStat = await fs.stat(sourcePath);
        if (sourceStat.size > maxBytes) {
            const metadata = await sharp(sourcePath).metadata();
            let edge = Math.min(3000, Math.max(metadata.width ?? 1, metadata.height ?? 1));
            let outputBytes = Infinity;
            const format = (metadata.format || '').toLowerCase();

            for (let attempt = 0; attempt < 10 && outputBytes > maxBytes; attempt++) {
                let pipeline = sharp(sourcePath).rotate().resize({
                    width: edge,
                    height: edge,
                    fit: 'inside',
                    withoutEnlargement: true,
                });
                if (format === 'png') pipeline = pipeline.png({ compressionLevel: 9, effort: 4 });
                else if (format === 'webp') pipeline = pipeline.webp({ quality: 82 });
                else if (format === 'gif') pipeline = pipeline.gif();
                else pipeline = pipeline.jpeg({ quality: 85, mozjpeg: true });

                await pipeline.toFile(sourcePart);
                outputBytes = (await fs.stat(sourcePart)).size;
                if (outputBytes > maxBytes) {
                    await fs.unlink(sourcePart);
                    edge = Math.max(1200, Math.floor(edge * 0.84));
                }
            }
            if (outputBytes > maxBytes) throw new Error('Could not reduce source below 10 MB');
            await fs.rename(sourcePart, sourcePath);
            resized++;
        }

        await sharp(sourcePath)
            .rotate()
            .resize({ width: 400, withoutEnlargement: true })
            .jpeg({ quality: 70, mozjpeg: true })
            .toFile(thumbPart);
        await fs.rename(thumbPart, thumbPath);
        thumbed++;
    } catch (error) {
        errors.push(`${filename}: ${error.message}`);
        await fs.rm(sourcePart, { force: true });
        await fs.rm(thumbPart, { force: true });
    }

    if ((index + 1) % 10 === 0 || index + 1 === photos.length) {
        console.log(`${index + 1}/${photos.length}: ${resized} resized, ${thumbed} thumbnails, ${errors.length} errors`);
    }
}

if (errors.length) {
    for (const error of errors) console.error(error);
    process.exitCode = 1;
}
