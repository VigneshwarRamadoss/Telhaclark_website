import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const FORBIDDEN_WRAPPERS = [
    'Parallax',
    'Tilt',
    'ShutterReveal',
    'BlueprintReveal',
    'ImageParallax'
];

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);
    arrayOfFiles = arrayOfFiles || [];
    files.forEach(file => {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            arrayOfFiles.push(path.join(dirPath, "/", file));
        }
    });
    return arrayOfFiles;
}

function checkFiles() {
    const allFiles = getAllFiles(path.join(rootDir, 'src'), []);
    let errors = 0;

    allFiles.forEach(file => {
        if (!file.match(/\.(tsx|jsx)$/)) return;

        const content = fs.readFileSync(file, 'utf8');
        const lines = content.split('\n');

        lines.forEach((line, index) => {
            if (line.includes('// @guardrail-exception:')) return;

            FORBIDDEN_WRAPPERS.forEach(wrapper => {
                // Check for import or usage
                if (line.includes(`<${wrapper}`) || line.includes(`import ${wrapper}`)) {
                    console.error(`❌ Forbidden wrapper usage found in ${file}:${index + 1}: ${wrapper}`);
                    errors++;
                }
            });
        });
    });

    if (errors > 0) {
        console.error(`\nFound ${errors} files using forbidden wrappers. Use Owning Components instead.`);
        process.exit(1);
    } else {
        console.log("✅ No forbidden wrapper usage found.");
    }
}

checkFiles();
