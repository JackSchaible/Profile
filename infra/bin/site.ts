import * as cdk from "aws-cdk-lib";
import { SiteStack } from "../lib/site-stack";

const app = new cdk.App();

const domainName = app.node.tryGetContext("domainName") as string;
const hostedZoneId = app.node.tryGetContext("hostedZoneId") as
  | string
  | undefined;
if (!hostedZoneId) {
  throw new Error(
    "Pass the Route 53 hosted zone: cdk synth -c hostedZoneId=Z123EXAMPLE",
  );
}

new SiteStack(app, "ProfileSite", {
  // CloudFront certificates must live in us-east-1, so the whole stack does.
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: "us-east-1",
  },
  domainName,
  hostedZoneId,
  createDnsRecords: app.node.tryGetContext("createDnsRecords") !== false,
});
