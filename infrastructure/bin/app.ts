
#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { S3ControlTowerStack } from '../lib/s3-control-tower-stack';

const app = new cdk.App();

// Get deployment environment from context or default to 'dev'
const environment = app.node.tryGetContext('environment') || 'dev';
const stackName = `S3ControlTower-${environment}`;

new S3ControlTowerStack(app, stackName, {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || 'us-east-1',
  },
  description: `S3 Control Tower infrastructure for ${environment} environment`,
  tags: {
    Environment: environment,
    Project: 'S3ControlTower',
    ManagedBy: 'CDK',
  },
});
