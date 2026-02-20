import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

// Only flag numbers that aren't 0 or 1 for non-duration props, or any number for duration/delay/stagger
const MAGIC_NUMBER_REGEX = /\b(duration|delay|y|x|scale|rotate|stagger):\s*[0-9.]+\b/g;
const OPACITY_MAGIC_REGEX = /\bopacity:\s*(?!0|1\b)[0-9.]+\b/g;
const MAGIC_EASE_REGEX = /ease:\s*["'](?!(architectural|linear)\b)[a-zA-Z]+["']/g;

const EXCLUDED_PATHS = [
    'src\\components\\motion\\system\\MotionTokens.ts',
    '.git',
    'node_modules',
    '.next',
    'dist',
    'build'
];

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);
    arrayOfFiles = arrayOfFiles || [];

    files.forEach(file => {
        const fullPath = path.join(dirPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (!EXCLUDED_PATHS.some(excluded => fullPath.includes(excluded))) {
                arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
            }
        } else {
            arrayOfFiles.push(fullPath);
        }
    });

    return arrayOfFiles;
}

function checkFiles() {
    const allFiles = getAllFiles(path.join(rootDir, 'src'), []);
    let errors = 0;

    allFiles.forEach(file => {
        if (!file.match(/\.(tsx|ts)$/)) return;
        if (file.includes('MotionTokens.ts')) return;

        const content = fs.readFileSync(file, 'utf8');
        const lines = content.split('\n');

        lines.forEach((line, index) => {
            if (line.includes('// @guardrail-exception')) return;

            const numMatches = line.match(MAGIC_NUMBER_REGEX);
            if (numMatches) {
                console.error(`❌ Magic motion number found in ${file}:${index + 1}: ${numMatches.join(', ')}`);
                errors++;
            }

            const opacityMatches = line.match(OPACITY_MAGIC_REGEX);
            if (opacityMatches) {
                console.error(`❌ Magic opacity value found in ${file}:${index + 1}: ${opacityMatches.join(', ')}`);
                errors++;
            }

            const easeMatches = line.match(MAGIC_EASE_REGEX);
            if (easeMatches) {
                console.error(`❌ Hardcoded ease found in ${file}:${index + 1}: ${easeMatches.join(', ')}`);
                errors++;
            }
        });
    });

    if (errors > 0) {
        console.error(`\nFound ${errors} violations of the "No Magic Motion Numbers" guardrail. Use MotionTokens.ts instead.`);
        process.exit(1);
    } else {
        console.log("✅ No magic motion numbers found in TSX/TS files.");
    }
}

checkFiles();
