const { spawn } = require('child_process');
let pythonProcess = null;

function startBackend() {
  console.log("Starting local FastAPI backend...");
  // In dev, we spawn poetry. In prod, we will spawn the compiled .exe
  pythonProcess = spawn('poetry', ['run', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', '8000'], {
    cwd: '../backend',
    shell: true
  });

  pythonProcess.stdout.on('data', (data) => console.log(`Backend: ${data}`));
  pythonProcess.stderr.on('data', (data) => console.error(`Backend Error: ${data}`));
}

function stopBackend() {
  if (pythonProcess) {
    console.log("Shutting down local backend...");
    pythonProcess.kill();
  }
}

module.exports = { startBackend, stopBackend };