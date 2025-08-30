import { NitroRuntimeConfig } from 'nitropack/types';
interface ExtendedNitroRuntimeConfig extends NitroRuntimeConfig {
	apiSecret: string;
	githubClientId: string;
	githubClientSecret: string;
	googleClientId: string;
	googleClientSecret: string;
}

// declare module '#auth-utils' {
//   interface User {
//     id: number
//     avatar_url: string
//     login: string
//   }
// }

export { };
export type { ExtendedNitroRuntimeConfig };

