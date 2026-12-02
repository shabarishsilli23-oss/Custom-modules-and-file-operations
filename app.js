const fs = require('fs');
     const { add, multiply } = require('./mathModule');

     console.log('Custom Module Demo');
     console.log('10 + 5 =', add(10, 5));
     console.log('10 * 5 =', multiply(10, 5));

     const file = 'sample.txt';

     // Create / overwrite
     fs.writeFileSync(file, 'MERN Full Stack Lab - Experiment 7\n');
     console.log('File created and written successfully.');

     // Read
     let data = fs.readFileSync(file, 'utf8');
     console.log('Initial content:\n' + data);

     // Append
     fs.appendFileSync(file, 'File operations are performed using Node.js fs module.\n');
     console.log('Content appended successfully.');

     // Read updated content
     data = fs.readFileSync(file, 'utf8');
     console.log('Updated content:\n' + data);

     // Rename
     fs.renameSync(file, 'renamedSample.txt');
     console.log('File renamed successfully.');

     // Delete
     fs.unlinkSync('renamedSample.txt');
     console.log('File deleted successfully.');
