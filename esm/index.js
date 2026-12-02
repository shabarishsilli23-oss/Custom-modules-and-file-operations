import { add, subtract, PI } from './mathUtils.js';

import stringUtils from './stringUtils.js';
import * as arrayUtils from './arrayUtils.js';
import greet, { readData, saveData } from './fileUtils.js';

console.log(add(2, 3));
console.log(stringUtils.upper('hello'));
console.log(arrayUtils.sum([1, 2, 3]));
greet();
