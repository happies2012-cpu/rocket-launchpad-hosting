#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_URL = process.env.RLPAD_API_URL || 'https://rocket-launchpad-hosting.vercel.app';
const CONFIG_FILE = path.join(process.env.HOME || '.', '.rlpad', 'config.json');

function ensureConfigDir() {
  const dir = path.dirname(CONFIG_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadConfig() {
  ensureConfigDir();
  if (fs.existsSync(CONFIG_FILE)) {
    return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));
  }
  return {};
}

function saveConfig(config) {
  ensureConfigDir();
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf-8');
}

function makeRequest(method, path, token, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(API_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = https.request(options, res => {
      let data = '';
      res.on('data', chunk => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve(data);
        }
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

async function handleLogin(email, password) {
  console.log('Logging in...');
  try {
    const response = await makeRequest('POST', '/api/auth/login', null, { email, password });
    
    if (response.error) {
      console.error('Login failed:', response.error);
      process.exit(1);
    }

    const config = loadConfig();
    config.token = response.token;
    config.user = response.user;
    saveConfig(config);

    console.log(`✓ Logged in as ${response.user.email}`);
  } catch (error) {
    console.error('Login error:', error.message);
    process.exit(1);
  }
}

async function handleLogout() {
  const config = loadConfig();
  delete config.token;
  delete config.user;
  saveConfig(config);
  console.log('✓ Logged out');
}

async function handleDeploy(name, repoUrl, branch = 'main') {
  const config = loadConfig();
  if (!config.token) {
    console.error('Not logged in. Run: rlpad login');
    process.exit(1);
  }

  console.log('Creating deployment...');
  try {
    const response = await makeRequest('POST', '/api/deployments', config.token, {
      name,
      git_repo_url: repoUrl,
      branch,
    });

    if (response.error) {
      console.error('Deployment failed:', response.error);
      process.exit(1);
    }

    const deployment = response.deployment;
    console.log(`✓ Deployment created: ${deployment.name}`);
    console.log(`  URL: https://${deployment.deployment_url}`);
    console.log(`  Status: ${deployment.status}`);
  } catch (error) {
    console.error('Deploy error:', error.message);
    process.exit(1);
  }
}

async function handleStatus() {
  const config = loadConfig();
  if (!config.user) {
    console.log('Not logged in');
    return;
  }

  console.log(`Logged in as: ${config.user.email}`);
  console.log(`Subscription: ${config.user.subscription_tier}`);
}

const commands = {
  login: async (args) => {
    if (args.length < 2) {
      console.error('Usage: rlpad login <email> <password>');
      process.exit(1);
    }
    await handleLogin(args[0], args[1]);
  },
  logout: async () => {
    handleLogout();
  },
  deploy: async (args) => {
    if (args.length < 2) {
      console.error('Usage: rlpad deploy <name> <repo-url> [branch]');
      process.exit(1);
    }
    await handleDeploy(args[0], args[1], args[2] || 'main');
  },
  status: async () => {
    await handleStatus();
  },
  version: () => {
    console.log('RocketLaunchpad CLI v1.0.0');
  },
  help: () => {
    console.log(`
RocketLaunchpad CLI v1.0.0

Commands:
  login <email> <password>    Log in to your account
  logout                      Log out from your account
  deploy <name> <repo-url>    Create a new deployment
  status                      Show current login status
  version                     Show CLI version
  help                        Show this help message
    `);
  },
};

const [, , cmd, ...args] = process.argv;

if (commands[cmd]) {
  commands[cmd](args).catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
  });
} else {
  commands.help();
}
