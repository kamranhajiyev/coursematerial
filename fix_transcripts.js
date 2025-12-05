const fs = require('fs');

const file = 'd:/desktop/ai websites/course material/mater-main/src/data/lessons.ts';
let content = fs.readFileSync(file, 'utf8');

// Replace all transcript strings with template literals
content = content.replace(/transcript: "([^"]+)"/g, (match, p1) => {
    // Unescape \n to actual newlines
    const unescaped = p1.replace(/\\n/g, '\n');
    return `transcript: \`${unescaped}\``;
});

fs.writeFileSync(file, content, 'utf8');
console.log('Fixed all transcripts!');
