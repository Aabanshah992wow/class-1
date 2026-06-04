const shah = 2 + 2 

console.log("=", shah)


const { spawn } = require('child_process');

const pythonProcess = spawn('python', ['script.py']);

pythonProcess.stdout.on('data', (data) => {
    console.log(`Python Output: ${data}`);
});

pythonProcess.stderr.on('data', (data) => {
    console.error(`Python Error: ${data}`);
});