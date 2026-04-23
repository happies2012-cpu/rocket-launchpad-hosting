# RocketLaunchpad CLI Tool

The `rlpad` CLI tool allows you to manage deployments and your account from the command line.

## Installation

### Global Installation

```bash
npm install -g @rocketlaunchpad/cli
```

Or use directly with npx:

```bash
npx @rocketlaunchpad/cli
```

## Configuration

Configuration is stored in `~/.rlpad/config.json`

## Commands

### Authentication

#### Login
```bash
rlpad login <email> <password>
```

Authenticates with your RocketLaunchpad account and saves the authentication token locally.

**Example:**
```bash
rlpad login user@example.com mypassword123
```

#### Logout
```bash
rlpad logout
```

Removes your authentication token from local storage.

#### Status
```bash
rlpad status
```

Shows your current login status and subscription tier.

**Output:**
```
Logged in as: user@example.com
Subscription: pro
```

### Deployments

#### Deploy Application
```bash
rlpad deploy <name> <repo-url> [branch]
```

Creates a new deployment from a Git repository.

**Parameters:**
- `name`: Display name for the deployment
- `repo-url`: Git repository URL (GitHub, GitLab, Bitbucket, etc.)
- `branch`: Git branch to deploy (default: `main`)

**Examples:**
```bash
# Deploy from main branch
rlpad deploy my-app https://github.com/user/my-repo

# Deploy from specific branch
rlpad deploy my-app https://github.com/user/my-repo develop

# Deploy with spaces in name (use quotes)
rlpad deploy "My App" https://github.com/user/my-repo
```

**Response:**
```
✓ Deployment created: my-app
  URL: https://my-app-1234567890.rlpad.dev
  Status: draft
```

### Other Commands

#### Version
```bash
rlpad version
```

Shows the CLI version.

#### Help
```bash
rlpad help
```

Shows help information for all commands.

## Environment Variables

You can set the API URL for a custom instance:

```bash
export RLPAD_API_URL=https://custom-instance.com
rlpad status
```

## Configuration File

The CLI stores your configuration in `~/.rlpad/config.json`:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "subscription_tier": "pro"
  }
}
```

## Error Handling

Common errors and solutions:

### Not logged in
```
Error: Not logged in. Run: rlpad login
```
Solution: Log in first with `rlpad login`

### Invalid credentials
```
Error: Invalid credentials
```
Solution: Check your email and password

### Deployment already exists
```
Error: User already has a deployment with this name
```
Solution: Use a unique deployment name

## Advanced Usage

### Scripting

You can use the CLI in scripts:

```bash
#!/bin/bash
rlpad login $EMAIL $PASSWORD
rlpad deploy app-$VERSION https://github.com/user/repo main
```

### CI/CD Integration

**GitHub Actions:**
```yaml
- name: Deploy with RocketLaunchpad CLI
  run: |
    npm install -g @rocketlaunchpad/cli
    rlpad login ${{ secrets.RLPAD_EMAIL }} ${{ secrets.RLPAD_PASSWORD }}
    rlpad deploy my-app https://github.com/${{ github.repository }}
```

**GitLab CI:**
```yaml
deploy:
  script:
    - npm install -g @rocketlaunchpad/cli
    - rlpad login $RLPAD_EMAIL $RLPAD_PASSWORD
    - rlpad deploy my-app https://gitlab.com/$CI_PROJECT_PATH
```

## Development

### Building from Source

```bash
git clone https://github.com/happies2012-cpu/rocket-launchpad-hosting.git
cd rocket-launchpad-hosting/cli

# Install dependencies
npm install

# Link for local testing
npm link

# Build
npm run build

# Test
npm test
```

## Troubleshooting

### Token Expired
If you get authentication errors:
```bash
rlpad logout
rlpad login
```

### Network Issues
Check your internet connection and ensure the API is accessible:
```bash
curl https://api.rocketlaunchpad.dev/api/health
```

### Clear Cache
If you have issues with stored configuration:
```bash
rm ~/.rlpad/config.json
rlpad login
```

## Support

For CLI-related issues:
- Check documentation: `rlpad help`
- Email: support@rocketlaunchpad.dev
- GitHub Issues: https://github.com/happies2012-cpu/rocket-launchpad-hosting/issues
