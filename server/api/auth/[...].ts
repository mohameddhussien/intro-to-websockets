import { NuxtAuthHandler } from '#auth'
import GithubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'
import { ExtendedNitroRuntimeConfig } from '~~/types/auth'

export default NuxtAuthHandler({
	secret: useRuntimeConfig<ExtendedNitroRuntimeConfig>().apiSecret,
	providers: [
		// You need to use .default here for it to work during SSR. May be fixed via Vite at some point
		// @ts-expect-error
		GithubProvider.default({
			clientId: useRuntimeConfig<ExtendedNitroRuntimeConfig>().githubClientId,
			clientSecret: useRuntimeConfig<ExtendedNitroRuntimeConfig>().githubClientSecret
		}),
		// @ts-expect-error
		GoogleProvider.default({
			clientId: useRuntimeConfig<ExtendedNitroRuntimeConfig>().googleClientId,
			clientSecret: useRuntimeConfig<ExtendedNitroRuntimeConfig>().googleClientSecret,
		})
	],
	callbacks: {
		/* on before signin */
		async signIn({ user, account, profile, email, credentials }) {
			return true
		},
		/* on redirect to another url */
		async redirect({ url, baseUrl }) {
			return baseUrl
		},
		/* on session retrival */
		async session({ session, user, token, newSession, trigger }) {
			return session
		},
		/* on JWT token creation or mutation */
		async jwt({ token, user, account, profile, session, trigger }) {
			return token
		},
	}
})