import fs from 'fs';

 export default function greet() {
   console.log('Hello from fileUtils');
 }

 export function readData(path) {
   return fs.readFileSync(path, 'utf8');
 }

 export function saveData(path, data) {
   fs.writeFileSync(path, data);
 }
