// Starts the three stand-ins the app talks to: the outside sign-in provider (3010), the content system (3020)
// and the staging API (3030).
import { startContent } from './content.mjs';
import { startProvider } from './provider.mjs';
import { startStaging } from './staging.mjs';

await startProvider({ port: 3010 });
await startContent({ port: 3020 });
await startStaging({ port: 3030 });
console.log('Stand-ins ready: Sample ID on http://localhost:3010, content on http://localhost:3020, staging API on http://localhost:3030');
