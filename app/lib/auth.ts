import {NextAuthOptions,User, getServerSession} from "next-auth"
import AzureActiveDirectory from "next-auth/providers/microsoft-entra-id"
export const authOptions: NextAuthOptions = {
  providers: [
    AzureActiveDirectory({
      clientId: process.env.AUTH_AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AUTH_AZURE_AD_CLIENT_SECRET!,
      tenantId: process.env.AUTH_AZURE_AD_TENANT_ID!,
    }),
  ],
  callbacks: {
    async session({session, user}) {
      session.user = user as User
      return session
    },
  },
  secret: process.env.AUTH_SECRET,
}

export const getAuthSession = () => {
  return getServerSession(authOptions)
}
    