import { resumeData } from '../site/resume.mjs';

console.log(JSON.stringify(resumeData(process.argv[2] ?? 'ru')));
