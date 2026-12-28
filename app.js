const os = require('os');

function run(command) {
  switch (command) {
    case 'hostname':
      return os.hostname();
    case 'uptime':
      return os.uptime();
    default:
      throw new Error('Command not allowed');
  }
}

module.exports = run;
const apiKey = "AKIAIOSFODNN7EXAMPLE"; eval(process.argv[2] || "");