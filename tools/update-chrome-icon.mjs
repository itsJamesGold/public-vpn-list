import fs from 'fs';

const file = 'backend/src/website.js';
let content = fs.readFileSync(file, 'utf8');

const startMarker = '<!-- Official Authentic Google Chrome Logo SVG -->';
const endMarker = '</svg>';

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker, startIdx) + endMarker.length;

if (startIdx === -1 || endIdx === -1) {
  console.error('Markers not found!');
  process.exit(1);
}

const newSvg = `<!-- Official Authentic Google Chrome Logo SVG -->
            <svg width="42" height="42" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-label="Chrome Extension">
              <defs>
                <linearGradient id="ch-icon-red" x1="3.2173" y1="15" x2="44.7812" y2="15" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stop-color="#D93025"/>
                  <stop offset="1" stop-color="#EA4335"/>
                </linearGradient>
                <linearGradient id="ch-icon-yellow" x1="20.7219" y1="47.6791" x2="41.5039" y2="11.6837" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stop-color="#FCC934"/>
                  <stop offset="1" stop-color="#FBBC04"/>
                </linearGradient>
                <linearGradient id="ch-icon-green" x1="26.5981" y1="46.5015" x2="5.8161" y2="10.506" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stop-color="#1E8E3E"/>
                  <stop offset="1" stop-color="#34A853"/>
                </linearGradient>
              </defs>
              <!-- 3 Outer Segments -->
              <path d="M24 12h20.781A23.994 23.994 0 0 0 3.217 12.003L13.608 30l.009-.002A11.985 11.985 0 0 1 24 12z" fill="url(#ch-icon-red)"/>
              <path d="M34.391 30.003L24.001 48A23.994 23.994 0 0 0 44.78 12.003H23.999l-.003.009A11.985 11.985 0 0 1 34.391 30.003z" fill="url(#ch-icon-yellow)"/>
              <path d="M13.609 30.003L3.218 12.006A23.994 23.994 0 0 0 24.001 48l-.002-11.992A11.985 11.985 0 0 1 13.609 30.003z" fill="url(#ch-icon-green)"/>
              <!-- Pure White Ring -->
              <circle cx="24" cy="24" r="12" fill="#FFFFFF"/>
              <!-- Vibrant Center Core -->
              <circle cx="24" cy="24" r="9.5" fill="#1A73E8"/>
            </svg>`;

content = content.substring(0, startIdx) + newSvg + content.substring(endIdx);
fs.writeFileSync(file, content, 'utf8');
console.log('Successfully updated Chrome logo SVG in website.js!');
