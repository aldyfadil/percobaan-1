const fs = require('fs');

const html = fs.readFileSync('drive_folder.html', 'utf8');

// The file info is typically stored as a serialized JSON inside a script block.
// A file item often looks like: ["1ID...", "Name", "MimeType", ...]
// Let's search for occurrences of known IDs and see if we can find the complete enclosing array or JSON segment.
const ids = [
  '1bOLK86UfOd9MO4hYHTZaLj5Xc7Fu0hqP',
  '1fUoWQpsIIE6IcVbLLnpGCLfi_9lnNH6v',
  '1lEue3dW3SqUS5ZGjQYAi8cyPgKVVZXL5',
  '1n-68eOKh24xFOTPv33fxfOeZ9tyJd5Iq',
  '1VOnFKoOYU9hox7F-dlybzyLQfqmqqLiO',
  '1WQcSX_YVTOOWP2U5LrfVYq9tJcaJM8d2',
  '1e5nwEOI0BWs0wv6EYWR5hmB-_A8J5UmT',
  '1G-3xYF-RX8_W2dt65XcsZ8AsRGNxYr_D',
  '16jXLLg8AUDmN88hyCt4_6gJmo_USEDGt',
  '1pWw4knRTbyUzGpozDFuzsE9SWP2ojI8m',
  '14KuUGlbVvMtiKrw3VBDITkKBgK0VYaMA',
  '15tEB2fSd9bLmDb6ROWIUsF_4CqvmeNh4',
  '1GEiB2w6wHK7BoWfTHwosGFdZcVqFm4Cp',
  '1F5aaua3-IfQdKV1K8tA9U7HntOzoprq5',
  '15h7EAUp8oeByINgQgH5JLPVH8VEO1jkn',
  '1POxSFGSU6gNpRGwo0TOh2182k16pUV1X'
];

// Let's find script blocks or search using simple index searching to find array bounds.
const mappedFiles = [];

ids.forEach(id => {
  let pos = html.indexOf(`"${id}"`);
  if (pos === -1) pos = html.indexOf(`'${id}'`);
  if (pos === -1) return;
  
  // Let's look forward and backward to see if there is a filename near it
  const slice = html.substring(Math.max(0, pos - 100), Math.min(html.length, pos + 500));
  // In Google Drive JSON, the filename is usually in the same array as the ID.
  // For example: [ "1ID", "Filename", ... ] or [ "Filename", "1ID", ... ] or [..., "1ID", "Filename", ...]
  // Let's find any strings inside quotes in this slice.
  const stringRegex = /"([^"]+)"|'([^']+)'/g;
  let match;
  const strings = [];
  while ((match = stringRegex.exec(slice)) !== null) {
    const val = match[1] || match[2];
    if (val && val.length > 2 && val !== id) {
      strings.push(val);
    }
  }
  
  // Find potential image filenames in the list of strings
  const filename = strings.find(s => s.match(/\.(png|jpg|jpeg|webp|gif)$/i));
  if (filename) {
    mappedFiles.push({ id, filename });
  } else {
    // If no exact match, print all found strings to debug
    console.log(`Debug strings for ID ${id}:`, strings);
  }
});

console.log('Resulting Mapped Files:');
console.log(mappedFiles);
