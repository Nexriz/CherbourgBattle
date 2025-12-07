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
  

} 
module.exports = { port, parser };