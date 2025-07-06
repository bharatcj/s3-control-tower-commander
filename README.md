
# S3 Control Tower

A secure, serverless web dashboard for managing S3 operations across multiple AWS accounts. Built with AWS Well-Architected principles and OWASP security guidelines.

## 🏗️ Architecture Overview

```mermaid
graph TB
    subgraph "Frontend"
        React[React 18 + TypeScript]
        AmplifyUI[Amplify UI Components]
        TailwindCSS[Tailwind CSS]
    end
    
    subgraph "Authentication"
        Cognito[Cognito User Pool]
        IdentityCenter[IAM Identity Center]
        STS[STS AssumeRole]
    end
    
    subgraph "API Layer"
        APIGateway[API Gateway HTTP]
        WebSocket[API Gateway WebSocket]
        Lambda[Lambda Functions]
    end
    
    subgraph "Data Layer"
        DynamoDB[DynamoDB Tables]
        S3Buckets[S3 Buckets]
        ParameterStore[Parameter Store]
    end
    
    subgraph "Processing"
        StepFunctions[Step Functions]
        EventBridge[EventBridge]
        BatchOps[S3 Batch Operations]
    end
    
    subgraph "Monitoring"
        CloudWatch[CloudWatch Logs/Metrics]
        XRay[AWS X-Ray]
        CloudTrail[CloudTrail]
    end
    
    subgraph "Target Accounts"
        Account1[AWS Account 1]
        Account2[AWS Account 2]
        AccountN[AWS Account N]
    end
    
    React --> APIGateway
    React --> WebSocket
    React --> Cognito
    
    APIGateway --> Lambda
    WebSocket --> Lambda
    
    Lambda --> DynamoDB
    Lambda --> S3Buckets
    Lambda --> ParameterStore
    Lambda --> StepFunctions
    
    Lambda --> STS
    STS --> Account1
    STS --> Account2
    STS --> AccountN
    
    StepFunctions --> BatchOps
    EventBridge --> Lambda
    
    Lambda --> CloudWatch
    Lambda --> XRay
```

## 🚀 Features

### Core S3 Operations
- **Bucket Management**: Create, delete, configure versioning, encryption, lifecycle rules, replication, CORS, MFA-delete
- **Object Operations**: Upload (single/multipart), download, preview, delete, rename, copy, move, restore from Glacier
- **Bulk Operations**: Prefix delete, wildcard copy, sync operations, multi-select copy-paste, drag-and-drop uploads
- **Cross-Account Operations**: Secure copy/move between AWS accounts using STS AssumeRole

### Advanced Features
- **Real-time Progress**: WebSocket connections for live job status updates
- **Search & Filters**: Prefix, regex, size, age, storage class filters with saved queries
- **Storage Analytics**: Storage Lens integration and Cost Explorer insights
- **Security Scanning**: Highlight public objects and compliance issues
- **Audit Trail**: Complete CloudTrail integration and DynamoDB audit logging

### Security & Compliance
- **Zero Long-term Keys**: All access via IAM roles and STS
- **OWASP Compliant**: Security headers, CSRF protection, input validation
- **WAF Protection**: Rate limiting and attack protection
- **Encryption**: TLS 1.2+ in transit, SSE-S3/KMS at rest
- **Least Privilege**: Granular IAM permissions per function

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Amplify UI, Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Authentication**: Cognito User Pool + IAM Identity Center
- **API**: API Gateway HTTP + WebSocket, Lambda (Node.js 18)
- **Database**: DynamoDB with Streams
- **Processing**: Step Functions, EventBridge, S3 Batch Operations
- **Infrastructure**: AWS CDK v2 (TypeScript)
- **CI/CD**: GitHub Actions with OIDC
- **Monitoring**: CloudWatch, X-Ray, CloudTrail
- **Testing**: Jest, Playwright, CDK Assertions

## 🏃‍♂️ Quick Start

### Prerequisites
- AWS CLI configured with appropriate permissions
- Node.js 18+ and npm
- AWS CDK v2 installed globally: `npm install -g aws-cdk`

### One-Command Bootstrap
```bash
git clone <repository-url>
cd s3-control-tower
npm install
npx cdk bootstrap
npx cdk deploy
```

### Manual Setup
```bash
# Install dependencies
npm install

# Install infrastructure dependencies
cd infrastructure && npm install && cd ..

# Install frontend dependencies  
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && npm install && cd ..

# Install shared library dependencies
cd shared && npm install && cd ..

# Deploy infrastructure
cd infrastructure
npx cdk deploy S3ControlTowerStack

# Build and deploy frontend
cd ../frontend
npm run build
aws s3 cp dist/ s3://your-frontend-bucket --recursive
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 🔧 Configuration

### Target Account Setup
Each target AWS account needs the `S3ControlTowerTarget` role. Deploy using the provided CloudFormation template:

```bash
aws cloudformation deploy \
  --template-file roles.yml \
  --stack-name s3-control-tower-target-role \
  --capabilities CAPABILITY_IAM \
  --parameter-overrides TrustedAccountId=123456789012
```

### Account Mapping
Configure account mappings in AWS Parameter Store:
```json
{
  "123456789012": "arn:aws:iam::123456789012:role/S3ControlTowerTarget",
  "234567890123": "arn:aws:iam::234567890123:role/S3ControlTowerTarget"
}
```

## 🔐 Security Model

### Cross-Account Access Flow
1. User authenticates with Cognito User Pool
2. Frontend obtains JWT token and calls API Gateway
3. Lambda function validates JWT and retrieves user permissions
4. For cross-account operations, Lambda assumes target account role via STS
5. Operations performed with temporary credentials (max 1 hour)
6. All actions logged to DynamoDB audit table and CloudWatch

### IAM Roles & Policies
- **Lambda Execution Role**: Minimal permissions for specific functions
- **Cross-Account Role**: S3 operations only, time-limited sessions
- **Frontend Role**: Read-only access to user-specific resources
- **Step Functions Role**: Orchestration and batch operation permissions

## 🧪 Testing

### Unit Tests
```bash
# Run all unit tests
npm test

# Run with coverage
npm run test:coverage

# Backend tests
cd backend && npm test

# Frontend tests  
cd frontend && npm test
```

### End-to-End Tests
```bash
# Install Playwright
npx playwright install

# Run E2E tests
npm run test:e2e

# Run specific test
npx playwright test --grep "cross-account"
```

### Infrastructure Tests
```bash
cd infrastructure
npm test
```

## 🚀 Deployment

### Development
```bash
# Start local development
npm run dev

# Frontend only
cd frontend && npm run dev

# Backend testing
cd backend && npm run test:watch
```

### Production
The CI/CD pipeline automatically deploys on push to `main`:

1. **CI Phase**: Lint, test, CDK synth validation
2. **Deploy Phase**: CDK deploy, frontend build, CloudFront invalidation
3. **Verification**: Smoke tests and health checks

### Manual Production Deploy
```bash
# Deploy infrastructure
cd infrastructure
npx cdk deploy --all

# Build and deploy frontend
cd frontend
npm run build
aws s3 sync dist/ s3://$(aws cloudformation describe-stacks --stack-name S3ControlTowerStack --query 'Stacks[0].Outputs[?OutputKey==`FrontendBucket`].OutputValue' --output text)
```

## 📊 Monitoring & Alerting

### CloudWatch Dashboards
- API Gateway request/error rates
- Lambda function duration/errors  
- DynamoDB read/write capacity
- Cross-account operation success rates

### Alarms
- High error rates (>5% in 5 minutes)
- Lambda timeouts or cold starts
- DynamoDB throttling
- Failed cross-account operations

### X-Ray Tracing
Complete request tracing from frontend → API Gateway → Lambda → AWS services

## 🔄 Cross-Account Operations Deep Dive

### How Cross-Account Copy/Move Works

1. **User Initiates Transfer**
   ```typescript
   // Frontend submits job
   const job = await createCrossAccountJob({
     sourceObjects: selectedObjects,
     targetAccount: "234567890123",
     targetBucket: "destination-bucket",
     operation: "copy" | "move"
   });
   ```

2. **Job Processing**
   ```typescript
   // Lambda assumes target role
   const targetCredentials = await sts.assumeRole({
     RoleArn: `arn:aws:iam::${targetAccount}:role/S3ControlTowerTarget`,
     RoleSessionName: `s3-control-tower-${userId}-${timestamp}`
   });
   ```

3. **Batch Operations**
   - Small jobs (<1000 objects): Direct Lambda processing
   - Large jobs: Step Functions with S3 Batch Operations
   - Progress updates via WebSocket connections

4. **Error Handling**
   - Exponential backoff retries
   - Partial failure recovery
   - Detailed error reporting per object

### Step Functions Workflow

```json
{
  "Comment": "Cross-account S3 copy/move workflow",
  "StartAt": "ValidateInputs",
  "States": {
    "ValidateInputs": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:region:account:function:ValidateJob",
      "Next": "CheckJobSize"
    },
    "CheckJobSize": {
      "Type": "Choice",
      "Choices": [
        {
          "Variable": "$.objectCount",
          "NumericLessThan": 1000,
          "Next": "DirectProcess"
        }
      ],
      "Default": "BatchProcess"
    },
    "DirectProcess": {
      "Type": "Map",
      "ItemsPath": "$.objects",
      "MaxConcurrency": 10,
      "Iterator": {
        "StartAt": "CopyObject",
        "States": {
          "CopyObject": {
            "Type": "Task",
            "Resource": "arn:aws:lambda:region:account:function:CopyObject",
            "End": true
          }
        }
      },
      "End": true
    },
    "BatchProcess": {
      "Type": "Task", 
      "Resource": "arn:aws:states:::aws-sdk:s3control:createJob",
      "End": true
    }
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript strict mode
- Add tests for new features
- Update documentation
- Follow conventional commits
- Ensure CDK diff is clean

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📚 [Documentation](docs/)
- 🐛 [Issue Tracker](issues/)
- 💬 [Discussions](discussions/)
- 📧 Email: support@s3controltower.com

## 🙏 Acknowledgments

- AWS CDK Team for excellent infrastructure-as-code tools
- AWS Amplify Team for UI components and authentication
- React and TypeScript communities
- All contributors and testers

---

**Built with ❤️ for AWS Well-Architected and OWASP Security Guidelines**
