/**
 * End-to-end check that Strapi's S3 upload provider can write to MinIO with the
 * exact options Strapi will pass at runtime. Run with:
 *   node apps/cms/scripts/probe-upload.cjs
 *
 * Reads creds from apps/cms/.env. Logs the public URL so you can verify in a
 * browser. Safe to re-run — uploads to a unique key each call.
 */
// Hand-parse .env (no dotenv dep needed for a 30-line probe).
{
  const envPath = require('path').join(__dirname, '..', '.env');
  for (const line of require('node:fs').readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2];
  }
}

const provider = require('@strapi/provider-upload-aws-s3');
const fs = require('node:fs');
const path = require('node:path');

const env = (k, d) => process.env[k] ?? d;

const inst = provider.init({
  s3Options: {
    credentials: {
      accessKeyId: env('AWS_ACCESS_KEY_ID'),
      secretAccessKey: env('AWS_ACCESS_SECRET'),
    },
    region: env('AWS_REGION', 'us-east-1'),
    endpoint: env('AWS_ENDPOINT'),
    forcePathStyle: true,
    params: { Bucket: env('AWS_BUCKET') },
  },
  baseUrl: env('AWS_PUBLIC_BASE_URL'),
});

(async () => {
  const tmp = path.join('/tmp', `wellsgroup-probe-${Date.now()}.txt`);
  fs.writeFileSync(tmp, `probe ${new Date().toISOString()}\n`);

  const file = {
    hash: `probe_${Date.now()}`,
    ext: '.txt',
    mime: 'text/plain',
    name: 'probe.txt',
    path: 'probe',
    stream: fs.createReadStream(tmp),
  };

  await inst.uploadStream(file);
  console.log('upload ok →', file.url);

  const res = await fetch(file.url);
  console.log('public GET status', res.status, '/ body:', (await res.text()).trim());

  fs.unlinkSync(tmp);
})().catch((e) => {
  console.error('probe failed:', e.message);
  process.exit(1);
});
