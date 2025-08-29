export default defineOAuthGitHubEventHandler({
  onError: async (event, error) => {
    console.error(`Error while logging in with Github: ${error.message}`)
    return sendRedirect(event, '/')
  },
  onSuccess: async (event, { user }) => {
    const session = await setUserSession(event, { user })
    console.log(`Session User ID: ${session.user?.id}\nSession User: ${session.user?.login}`)
    return sendRedirect(event, '/owner')
  }
})
