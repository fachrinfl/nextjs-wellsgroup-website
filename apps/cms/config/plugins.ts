import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  // S3 / MinIO upload provider — media goes to MinIO at cdn.wellsgroup.io.
  upload: {
    config: {
      provider: 'aws-s3',
      providerOptions: {
        s3Options: {
          credentials: {
            accessKeyId: env('AWS_ACCESS_KEY_ID'),
            secretAccessKey: env('AWS_ACCESS_SECRET'),
          },
          region: env('AWS_REGION', 'us-east-1'),
          endpoint: env('AWS_ENDPOINT'),
          forcePathStyle: true, // required for MinIO
          params: {
            Bucket: env('AWS_BUCKET'),
          },
        },
        baseUrl: env('AWS_PUBLIC_BASE_URL'),
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
});

export default config;
