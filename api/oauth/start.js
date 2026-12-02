```javascript
import crypto from "crypto";

export default function handler(req, res) {

    const clientId = "357u3eTS0KOSxYtUprgND";

    const redirectUri =
        "https://benaa-step-index-bot.vercel.app/api/oauth/callback";

    const codeVerifier =
        crypto.randomBytes(64).toString("hex");

    const codeChallenge =
        crypto
            .createHash("sha256")
            .update(codeVerifier)
            .digest("base64url");

    const state =
        crypto.randomBytes(32).toString("hex");

    const authUrl =
        "https://auth.deriv.com/oauth2/auth" +
        "?response_type=code" +
        "&client_id=" +
        encodeURIComponent(clientId) +
        "&redirect_uri=" +
        encodeURIComponent(redirectUri) +
        "&scope=trade" +
        "&state=" +
        encodeURIComponent(state) +
        "&code_challenge=" +
        encodeURIComponent(codeChallenge) +
        "&code_challenge_method=S256";

    res.setHeader(
        "Set-Cookie",
        "pkce_verifier=" +
        encodeURIComponent(codeVerifier) +
        "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600"
    );

    res.redirect(302, authUrl);
}
```
