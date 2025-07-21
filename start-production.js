#!/usr/bin/env node

import { spawn } from 'child_process';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log('🚀 Starting Bangkok Traffic System...\n');

// Configuration
const FRONTEND_DIR = resolve(__dirname);
const BACKEND_DIR = resolve(__dirname, '..', 'bangkok-traffix-backend');
const FRONTEND_PORT = process.env.FRONTEND_PORT || 3000;
const BACKEND_PORT = process.env.BACKEND_PORT || 5000;

// Track running processes
let frontendProcess = null;
let backendProcess = null;

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down services...');
  if (frontendProcess) frontendProcess.kill();
  if (backendProcess) backendProcess.kill();
  process.exit(0);
});

// Start backend
function startBackend() {
  console.log('📡 Starting backend server...');
  backendProcess = spawn('npm', ['start'], {
    cwd: BACKEND_DIR,
    stdio: 'pipe',
    env: { ...process.env, PORT: BACKEND_PORT }
  });

  backendProcess.stdout.on('data', (data) => {
    console.log(`[BACKEND] ${data.toString().trim()}`);
  });

  backendProcess.stderr.on('data', (data) => {
    console.error(`[BACKEND ERROR] ${data.toString().trim()}`);
  });

  backendProcess.on('close', (code) => {
    console.log(`❌ Backend exited with code ${code}`);
  });
}

// Start frontend
function startFrontend() {
  console.log('🌐 Starting frontend server...');
  frontendProcess = spawn('npm', ['start'], {
    cwd: FRONTEND_DIR,
    stdio: 'pipe',
    env: { ...process.env, PORT: FRONTEND_PORT }
  });

  frontendProcess.stdout.on('data', (data) => {
    console.log(`[FRONTEND] ${data.toString().trim()}`);
  });

  frontendProcess.stderr.on('data', (data) => {
    console.error(`[FRONTEND ERROR] ${data.toString().trim()}`);
  });

  frontendProcess.on('close', (code) => {
    console.log(`❌ Frontend exited with code ${code}`);
  });
}

// Main execution
async function main() {
  try {
    // Start both services
    startBackend();
    startFrontend();

    console.log('\n✅ Services started successfully!');
    console.log(`📱 Frontend: http://localhost:${FRONTEND_PORT}`);
    console.log(`🔧 Backend:  http://localhost:${BACKEND_PORT}`);
    console.log('\nPress Ctrl+C to stop all services\n');

  } catch (error) {
    console.error('❌ Failed to start services:', error.message);
    process.exit(1);
  }
}

main();
