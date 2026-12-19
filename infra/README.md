# Site infrastructure (CDK)

Private S3 bucket + CloudFront (origin access control) + ACM certificate + Route 53 alias records for jackschaible.ca. Everything is in `lib/site-stack.ts`; the stack deploys to us-east-1 because CloudFront certificates must live there.

```bash
cd infra && npm install
npx cdk diff   -c hostedZoneId=<zone id>
npx cdk deploy -c hostedZoneId=<zone id>
```

CI runs `cdk deploy` on every merge to `main` and reads the `BucketName` and `DistributionId` outputs itself, so no bucket or distribution secrets are needed. Run `npx cdk bootstrap aws://<account>/us-east-1` once before the first deploy. Site files are uploaded by `.github/workflows/deploy-site.yml`, not by CDK.

If apex A/AAAA records for the domain already exist (for example from another stack), deploy with `-c createDnsRecords=false` and move the records yourself once the distribution works. `cloudfront-url-rewrite.js` maps `/projects` to `projects.html`; the stack attaches it as a viewer-request function.
