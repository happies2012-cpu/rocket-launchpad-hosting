# RocketLaunchpad API Documentation

## Base URL

```
https://api.rocketlaunchpad.dev
```

## Authentication

All API requests (except auth endpoints) require a Bearer token:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Endpoints

### Authentication

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe"
}

Response:
{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "token": "jwt_token"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}

Response:
{
  "success": true,
  "user": { ... },
  "token": "jwt_token"
}
```

### Deployments

#### List Deployments
```
GET /api/deployments
Authorization: Bearer TOKEN

Response:
{
  "deployments": [
    {
      "id": "uuid",
      "name": "my-app",
      "status": "running",
      "deployment_url": "my-app-123456.rlpad.dev",
      "created_at": "2024-04-23T00:00:00Z"
    }
  ]
}
```

#### Create Deployment
```
POST /api/deployments
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "name": "my-app",
  "description": "My awesome app",
  "git_repo_url": "https://github.com/user/repo.git",
  "branch": "main"
}

Response:
{
  "deployment": {
    "id": "uuid",
    "name": "my-app",
    "status": "draft",
    "deployment_url": "my-app-123456.rlpad.dev",
    "created_at": "2024-04-23T00:00:00Z"
  }
}
```

### AI Features

#### Analyze Application
```
POST /api/ai/analyze
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "appDescription": "A Next.js web app with React"
}

Response:
{
  "success": true,
  "config": {
    "buildCommand": "npm run build",
    "startCommand": "npm start",
    "environmentVariables": { }
  }
}
```

### Payments

#### Create Checkout Session
```
POST /api/stripe/checkout
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "planId": "pro"
}

Response:
{
  "sessionId": "cs_test_xxx"
}
```

### MCP API

The Model Context Protocol (MCP) provides a unified interface for deployment management:

#### List Deployments (MCP)
```
POST /api/mcp
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "action": "list_deployments",
  "params": {}
}

Response:
{
  "data": [ ... ],
  "total": 5
}
```

#### Get Deployment (MCP)
```
POST /api/mcp
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "action": "get_deployment",
  "params": {
    "deployment_id": "uuid"
  }
}
```

#### Create Deployment (MCP)
```
POST /api/mcp
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "action": "create_deployment",
  "params": {
    "name": "my-app",
    "git_repo_url": "https://github.com/user/repo",
    "branch": "main"
  }
}
```

#### Get Analytics (MCP)
```
POST /api/mcp
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "action": "get_analytics",
  "params": {
    "deployment_id": "uuid"
  }
}

Response:
{
  "data": {
    "uptime": 99.9,
    "requests": 125000,
    "bandwidth": 2400,
    "errors": 12,
    "avg_response_time": 145
  }
}
```

#### Get Logs (MCP)
```
POST /api/mcp
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "action": "get_logs",
  "params": {
    "deployment_id": "uuid"
  }
}
```

## Error Handling

All errors return appropriate HTTP status codes with error messages:

```json
{
  "error": "Deployment not found"
}
```

### Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `404`: Not Found
- `500`: Server Error

## Rate Limiting

- Auth endpoints: 5 requests/minute
- API endpoints: 100 requests/minute
- Upload endpoints: 10 requests/minute

Headers included in response:
- `X-RateLimit-Limit`
- `X-RateLimit-Remaining`
- `X-RateLimit-Reset`

## Webhooks

### Stripe Webhook Events

- `checkout.session.completed`: Payment succeeded
- `customer.subscription.deleted`: Subscription cancelled
- `invoice.payment_failed`: Payment failed

Configure webhook endpoint in Stripe dashboard:
```
https://yourdomain.com/api/stripe/webhook
```

## SDK Examples

### JavaScript/TypeScript
```typescript
import fetch from 'node-fetch';

async function deployApp() {
  const response = await fetch('https://api.rocketlaunchpad.dev/api/deployments', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: 'my-app',
      git_repo_url: 'https://github.com/user/repo'
    })
  });

  const data = await response.json();
  return data.deployment;
}
```

### Python
```python
import requests

response = requests.post(
  'https://api.rocketlaunchpad.dev/api/deployments',
  headers={
    'Authorization': 'Bearer YOUR_TOKEN',
    'Content-Type': 'application/json'
  },
  json={
    'name': 'my-app',
    'git_repo_url': 'https://github.com/user/repo'
  }
)

deployment = response.json()['deployment']
```

### cURL
```bash
curl -X POST https://api.rocketlaunchpad.dev/api/deployments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my-app",
    "git_repo_url": "https://github.com/user/repo"
  }'
```

## Changelog

### v1.0.0 (2024-04-23)
- Initial API release
- Authentication endpoints
- Deployment management
- Payment integration
- MCP protocol support
- AI analysis features
