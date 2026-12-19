import * as path from "node:path";
import * as cdk from "aws-cdk-lib";
import * as acm from "aws-cdk-lib/aws-certificatemanager";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";
import * as origins from "aws-cdk-lib/aws-cloudfront-origins";
import * as route53 from "aws-cdk-lib/aws-route53";
import * as targets from "aws-cdk-lib/aws-route53-targets";
import * as s3 from "aws-cdk-lib/aws-s3";
import { Construct } from "constructs";

export interface SiteStackProps extends cdk.StackProps {
  domainName: string;
  hostedZoneId: string;
  /** Set false if apex A/AAAA records already exist and you want to cut over by hand. */
  createDnsRecords: boolean;
}

/**
 * Static hosting for the Next.js export in App/out:
 * private S3 bucket -> CloudFront (OAC) -> Route 53.
 * Files are uploaded by .github/workflows/deploy-site.yml, not by CDK.
 */
export class SiteStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: SiteStackProps) {
    super(scope, id, props);

    const wwwName = `www.${props.domainName}`;

    const zone = route53.HostedZone.fromHostedZoneAttributes(this, "Zone", {
      hostedZoneId: props.hostedZoneId,
      zoneName: props.domainName,
    });

    const certificate = new acm.Certificate(this, "Certificate", {
      domainName: props.domainName,
      subjectAlternativeNames: [wwwName],
      validation: acm.CertificateValidation.fromDns(zone),
    });

    const bucket = new s3.Bucket(this, "SiteBucket", {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    // The export writes /projects as projects.html; map extensionless paths.
    const urlRewrite = new cloudfront.Function(this, "UrlRewrite", {
      runtime: cloudfront.FunctionRuntime.JS_2_0,
      code: cloudfront.FunctionCode.fromFile({
        filePath: path.join(__dirname, "..", "cloudfront-url-rewrite.js"),
      }),
    });

    const distribution = new cloudfront.Distribution(this, "Distribution", {
      domainNames: [props.domainName, wwwName],
      certificate,
      defaultRootObject: "index.html",
      minimumProtocolVersion: cloudfront.SecurityPolicyProtocol.TLS_V1_2_2021,
      httpVersion: cloudfront.HttpVersion.HTTP2_AND_3,
      priceClass: cloudfront.PriceClass.PRICE_CLASS_100,
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(bucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        responseHeadersPolicy:
          cloudfront.ResponseHeadersPolicy.SECURITY_HEADERS,
        compress: true,
        functionAssociations: [
          {
            function: urlRewrite,
            eventType: cloudfront.FunctionEventType.VIEWER_REQUEST,
          },
        ],
      },
      // A private bucket answers 403 for missing keys; show the real 404 page.
      errorResponses: [403, 404].map((httpStatus) => ({
        httpStatus,
        responseHttpStatus: 404,
        responsePagePath: "/404.html",
        ttl: cdk.Duration.minutes(1),
      })),
    });

    if (props.createDnsRecords) {
      const target = route53.RecordTarget.fromAlias(
        new targets.CloudFrontTarget(distribution),
      );
      new route53.ARecord(this, "AliasA", { zone, target });
      new route53.AaaaRecord(this, "AliasAAAA", { zone, target });
      // www is served by the same distribution; the viewer function 301s it to the apex.
      new route53.ARecord(this, "WwwAliasA", {
        zone,
        recordName: wwwName,
        target,
      });
      new route53.AaaaRecord(this, "WwwAliasAAAA", {
        zone,
        recordName: wwwName,
        target,
      });
    }

    new cdk.CfnOutput(this, "BucketName", {
      value: bucket.bucketName,
      description: "Set as the AWS_SITE_BUCKET repo secret",
    });
    new cdk.CfnOutput(this, "DistributionId", {
      value: distribution.distributionId,
      description: "Set as the AWS_CLOUDFRONT_DISTRIBUTION_ID repo secret",
    });
  }
}
