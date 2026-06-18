const path = require('path');
const fs = require('fs');
const os = require('os');
const EventEmitter = require('events');
 
/* _____________________________________
   PATH MODULE  (Q1 - Q9)
_______________________________________
 
// Q1: 
function logCurrentPath() {
  console.log({ File: __filename, Dir: __dirname });
}
 
// Q2: 
function getFileName(filePath) {
  return path.basename(filePath);
}
 
// Q3: 
function buildPath(pathObj) {
  return path.format(pathObj);
}
 
// Q4: 
function getFileExtension(filePath) {
  return path.extname(filePath);
}
 
// Q5: 
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}
 
// Q6: 
function isPathAbsolute(filePath) {
  return path.isAbsolute(filePath);
}
 
// Q7: 
function joinSegments(...segments) {
  return path.join(...segments);
}
 
// Q8: 
function resolveToAbsolute(relativePath) {
  return path.resolve(relativePath);
}
 
// Q9: 
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}
 
/* __________________________________
   FS MODULE  (Q10, 11, 14, 15, 16)
_____________________________________
 
// Q10: 
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error('Error deleting file:', err.message);
      return;
    }
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}
 
// Q11: 
function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath);
    console.log('Success');
  } catch (err) {
    console.error('Error creating folder:', err.message);
  }
}
 
// Q14: 
function readFileSyncAndLog(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`the file content => "${content}"`);
}
 
// Q15: 
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.error('Error writing file:', err.message);
      return;
    }
    console.log('File written successfully.');
  });
}
 
// Q16: 
function checkExists(targetPath) {
  return fs.existsSync(targetPath);
}
 
/* __________________________________
   EVENTS MODULE  (Q12, Q13)
_____________________________________
 
const emitter = new EventEmitter();
 
// Q12: 
emitter.on('start', () => {
  console.log('Welcome event triggered!');
});
 
// Q13: 
emitter.on('login', (username) => {
  console.log(`User logged in: ${username}`);
});
 
/* ============================
   OS MODULE  (Q17)
============================ */
 
// Q17: 
function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}
 
 