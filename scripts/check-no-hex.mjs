import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const HEX_REGEX = /#[0-9a-fA-F]{3,8}\b/g;
// Block absolute colors (black, white, linen, charcoal) but allow semantic variables (background, foreground, muted, border, soft)
const HARDCODED_COLOR_REGEX = /\b(bg|text|border)-(black|white|charcoal|linen)\b/g;
const OPACITY_HARDCODED_REGEX = /\b(bg|text|border)-(black|white|charcoal|linen)\/\d+\b/g;

// Allowed files (CSS files where hex is expected)
const EXCLUDED_PATHS = [
    'src\\styles\\theme.css',
    'src\\app\\globals.css',
    'tailwind.config.ts',
    '.git',
    'node_modules',
    '.next',
    'dist',
    'build',
    'coverage',
    'package-lock.json',
    'pnpm-lock.yaml',
    'yarn.lock'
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
        // Skip css files in src/styles/theme.css and src/app/globals.css which are explicitly allowed
        if (file.endsWith('.css') && (file.includes('theme.css') || file.includes('globals.css'))) return;

        // Skip non-code files
        if (!file.match(/\.(tsx|ts|js|jsx)$/)) return;

        const content = fs.readFileSync(file, 'utf8');
        const lines = content.split('\n');

        lines.forEach((line, index) => {
            if (line.includes('// @guardrail-exception:')) return;

            const hexMatches = line.match(HEX_REGEX);
            if (hexMatches) {
                console.error(`❌ Hex color found in ${file}:${index + 1}: ${hexMatches.join(', ')}`);
                errors++;
            }

            const hardcodedMatches = line.match(HARDCODED_COLOR_REGEX);
            if (hardcodedMatches) {
                console.error(`❌ Hardcoded color found in ${file}:${index + 1}: ${hardcodedMatches.join(', ')}`);
                errors++;
            }

            const opacityMatches = line.match(OPACITY_HARDCODED_REGEX);
            if (opacityMatches) {
                console.error(`❌ Hardcoded color with opacity found in ${file}:${index + 1}: ${opacityMatches.join(', ')}`);
                errors++;
            }
        });
    });

    if (errors > 0) {
        console.error(`\nFound ${errors} violations of the "No Hardcoded Colors" guardrail. Use CSS variables or semantic utilities (bg-background, text-foreground, etc.) instead.`);
        process.exit(1);
    } else {
        console.log("✅ No hardcoded color literals found in TSX/TS files.");
    }
}

checkFiles();
