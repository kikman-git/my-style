import fs from 'node:fs/promises';
import {chromium} from '@playwright/test';
import {createServer} from 'vite';
import {hairstyles} from '../src/catalog.js';

const browser = await chromium.launch(process.env.STYLE_TEST_BROWSER
  ? {executablePath: process.env.STYLE_TEST_BROWSER}
  : {channel: 'chrome'});
const server = await createServer({server: {host: '127.0.0.1', port: 0}, logLevel: 'error'});
try {
  await server.listen();
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0]);
  await fs.mkdir('public/assets/thumbs', {recursive: true});
  for (const hair of hairstyles) {
    const jpeg = await page.evaluate(async hair => {
      const {drawRealPreview} = await import('/src/real-preview.js');
      const portrait = document.createElement('canvas');
      portrait.width = 800;
      portrait.height = 1000;
      await drawRealPreview(portrait, {hair, color: '#262523', glasses: {family: 'none'}});
      const thumb = document.createElement('canvas');
      thumb.width = 240;
      thumb.height = 300;
      const ctx = thumb.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(portrait, 0, 0, thumb.width, thumb.height);
      return thumb.toDataURL('image/jpeg', 0.84).split(',')[1];
    }, hair);
    await fs.writeFile(`public/assets/thumbs/${hair.id}.jpg`, Buffer.from(jpeg, 'base64'));
  }
} finally {
  await server.close();
  await browser.close();
}
