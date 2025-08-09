import fs from 'fs';

async function readBinaryFile(filePath: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

async function main() {
  try {
    const filePath = './files/example.bin';
    const data = await readBinaryFile(filePath);
    console.log('Binary file data:', data);
  } catch (error) {
    console.error('Error reading binary file:', error);
  }
}

main();