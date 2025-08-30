declare global {
	namespace NodeJS {
		interface ProcessEnv {
			NUXT_OAUTH_GITHUB_CLIENT_ID: string;
			NUXT_OAUTH_GITHUB_CLIENT_SECRET: string;
			NUXT_SESSION_PASSWORD: string;
			NUXT_HUB_PROJECT_KEY: string;
			NUXT_AUTH_SECRET: string;
		}
	}
}