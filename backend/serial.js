const SerialPort = require('serialport').SerialPort;
const ReadlineParser = require('@serialport/parser-readline').ReadlineParser;

const port = new SerialPort({
  path: '/dev/ttyACM0',  // à adapter si différent
  baudRate: 9600 
});

const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

module.exports = { port, parser };
