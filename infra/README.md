# Site infrastructure (CDK)

Private S3 bucket + CloudFront (origin access control) + ACM certificate + Route 53 alias records for jackschaible.ca. Everything is in `lib/site-stack.ts`; the stack deploys to us-east-1 because CloudFront certificates must live there.

```bash
cd infra && npm install
npx cdk diff   -c hostedZoneId=<zone id>
npx cdk deploy -c hostedZoneId=<zone id>
```

Then set the `BucketName` and `DistributionId` stack outputs as the `AWS_SITE_BUCKET` and `AWS_CLOUDFRONT_DISTRIBUTION_ID` repo secrets. The site files are uploaded by `.github/workflows/deploy-site.yml`, not by CDK.

If apex A/AAAA records for the domain already exist (for example from another stack), deploy with `-c createDnsRecords=false` and move the records yourself once the distribution works. `cloudfront-url-rewrite.js` maps `/projects` to `projects.html`; the stack attaches it as a viewer-request function.
