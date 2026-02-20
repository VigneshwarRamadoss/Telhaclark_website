import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const FORBIDDEN_IMPORTS = [
    'GrainOverlay',
    'CustomCursor',
    'SunlightShadows',
    'ApertureTransition',
    'MotionModules'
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
    // Check all files in src/app and src/components/sections (where pages/components live)
    // EXCLUDING Atmosphere.tsx itself which is the only allowed place.
    const appFiles = getAllFiles(path.join(rootDir, 'src', 'app'), []);
    const compFiles = getAllFiles(path.join(rootDir, 'src', 'components', 'sections'), []);
    const allFiles = [...appFiles, ...compFiles];

    let errors = 0;

    allFiles.forEach(file => {
        if (!file.match(/\.(tsx|jsx)$/)) return;

        const content = fs.readFileSync(file, 'utf8');
        const lines = content.split('\n');

        lines.forEach((line, index) => {
            if (line.includes('// @guardrail-exception:')) return;

            FORBIDDEN_IMPORTS.forEach(imp => {
                if (line.includes(imp)) {
                    console.error(`❌ Forbidden effect import found in ${file}:${index + 1}: ${imp}. Use <Atmosphere /> instead.`);
                    errors++;
                }
            });
        });
    });

    if (errors > 0) {
        process.exit(1);
    } else {
        console.log("✅ Atmosphere sanity check passed (no direct effect imports in app).");
    }
}

checkFiles();
