import { ContextProvider } from "@/lib/interfaces";
import { GoogleOAuthProvider } from '@react-oauth/google';

export default function GoogleOAuthProviderWrapper({children}:ContextProvider){
    return(
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID ?? ""}>
            {children}
        </GoogleOAuthProvider>
    )
}