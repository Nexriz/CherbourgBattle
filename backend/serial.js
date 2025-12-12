const SerialPort = require('serialport').SerialPort;
const ReadlineParser = require('@serialport/parser-readline').ReadlineParser;


const enable_arduino = true; 

let port;
let parser;

if (enable_arduino) {
  port = new SerialPort({
    path: '/dev/ttyACM0',
    baudRate: 9600
  });

  parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

} else {
  port = {
    write: (data) => console.log(`[SIMULATION] Write: ${data}`),
    on: (event, cb) => {}
  };
  
  parser = {
    on: (event, cb) => {}
  };
}

module.exports = { port, parser };