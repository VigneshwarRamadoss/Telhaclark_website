import { execSync } from 'child_process';

function checkRepo() {
    try {
        // List all tracked files
        const output = execSync('git ls-files').toString();
        const files = output.split(/[\r\n]+/);

        const forbiddenPatterns = [
            /^\.next\//,
            /^node_modules\//,
            /^build_output.*\.txt$/,
            /^lint_output.*\.txt$/,
            /.*\.log$/
        ];

        const forbiddenFiles = files.filter(file => {
            return forbiddenPatterns.some(pattern => pattern.test(file));
        });

        if (forbiddenFiles.length > 0) {
            console.error("❌ Forbidden files tracked in git:");
            forbiddenFiles.forEach(f => console.error(`  - ${f}`));
            console.error("\nPlease run: git rm --cached -r <file>");
            process.exit(1);
        } else {
            console.log("✅ Repo is clean (no build artifacts tracked).");
        }
    } catch (error) {
        console.error("❌ Error checking repo files:", error.message);
        process.exit(1);
    }
}

checkRepo();
