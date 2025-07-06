
import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { AuthConstruct } from './constructs/auth-construct';
import { ApiConstruct } from './constructs/api-construct';
import { WebSocketConstruct } from './constructs/websocket-construct';
import { DatabaseConstruct } from './constructs/database-construct';
import { FrontendConstruct } from './constructs/frontend-construct';
import { MonitoringConstruct } from './constructs/monitoring-construct';

export class S3ControlTowerStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Environment configuration
    const environment = this.node.tryGetContext('environment') || 'dev';
    const isProd = environment === 'prod';

    // Database construct - foundational layer
    const database = new DatabaseConstruct(this, 'Database', {
      environment,
    });

    // Authentication construct
    const auth = new AuthConstruct(this, 'Auth', {
      environment,
    });

    // WebSocket construct for real-time updates
    const websocket = new WebSocketConstruct(this, 'WebSocket', {
      environment,
      userPool: auth.userPool,
      connectionsTable: database.connectionsTable,
    });

    // Main API construct
    const api = new ApiConstruct(this, 'Api', {
      environment,
      userPool: auth.userPool,
      jobsTable: database.jobsTable,
      auditTable: database.auditTable,
      savedQueriesTable: database.savedQueriesTable,
      connectionsTable: database.connectionsTable,
      websocketApi: websocket.api,
    });

    // Frontend hosting construct
    const frontend = new FrontendConstruct(this, 'Frontend', {
      environment,
      apiUrl: api.apiUrl,
      websocketUrl: websocket.apiUrl,
      userPoolId: auth.userPool.userPoolId,
      userPoolClientId: auth.userPoolClient.userPoolClientId,
      identityPoolId: auth.identityPool.identityPoolId,
    });

    // Monitoring and observability
    const monitoring = new MonitoringConstruct(this, 'Monitoring', {
      environment,
      apiGateway: api.api,
      websocketApi: websocket.api,
      lambdaFunctions: [...api.lambdaFunctions, ...websocket.lambdaFunctions],
      dynamoDbTables: [
        database.jobsTable,
        database.auditTable,
        database.savedQueriesTable,
        database.connectionsTable,
      ],
      cloudFrontDistribution: frontend.distribution,
    });

    // Stack outputs
    new cdk.CfnOutput(this, 'FrontendUrl', {
      value: `https://${frontend.distribution.distributionDomainName}`,
      description: 'Frontend application URL',
    });

    new cdk.CfnOutput(this, 'FrontendBucket', {
      value: frontend.bucket.bucketName,
      description: 'Frontend S3 bucket name',
    });

    new cdk.CfnOutput(this, 'CloudFrontDistributionId', {
      value: frontend.distribution.distributionId,
      description: 'CloudFront distribution ID',
    });

    new cdk.CfnOutput(this, 'ApiGatewayUrl', {
      value: api.apiUrl,
      description: 'API Gateway HTTP API URL',
    });

    new cdk.CfnOutput(this, 'WebSocketUrl', {
      value: websocket.apiUrl,
      description: 'WebSocket API URL',
    });

    new cdk.CfnOutput(this, 'UserPoolId', {
      value: auth.userPool.userPoolId,
      description: 'Cognito User Pool ID',
    });

    new cdk.CfnOutput(this, 'UserPoolClientId', {
      value: auth.userPoolClient.userPoolClientId,
      description: 'Cognito User Pool Client ID',
    });

    new cdk.CfnOutput(this, 'IdentityPoolId', {
      value: auth.identityPool.identityPoolId,
      description: 'Cognito Identity Pool ID',
    });

    // Parameter Store entries for easy reference
    new cdk.aws_ssm.StringParameter(this, 'AccountRolesParameter', {
      parameterName: `/s3-control-tower/${environment}/account-roles`,
      stringValue: JSON.stringify({
        // Example account mappings - update with actual account IDs and role ARNs
        '123456789012': 'arn:aws:iam::123456789012:role/S3ControlTowerTarget',
        '234567890123': 'arn:aws:iam::234567890123:role/S3ControlTowerTarget',
      }),
      description: 'Mapping of AWS account IDs to cross-account role ARNs',
    });

    new cdk.aws_ssm.StringParameter(this, 'NotificationConfigParameter', {
      parameterName: `/s3-control-tower/${environment}/notifications`,
      stringValue: JSON.stringify({
        slack: {
          webhookUrl: '', // Set via AWS Console or CLI
          channel: '#s3-control-tower',
        },
        email: {
          fromAddress: 'noreply@example.com',
          toAddresses: ['admin@example.com'],
        },
      }),
      description: 'Notification configuration for job completion alerts',
    });
  }
}
