```javascript
export default async function handler(req, res) {

    const code = req.query.code;

    if (!code) {
        return res.status(400).send("Missing authorization code");
    }

    const cookies = req.headers.cookie || "";

    const match = cookies.match(
        /(?:^|;\s*)pkce_verifier=([^;]+)/
    );

    if (!match) {
        return res.status(400).send(
            "Missing PKCE verifier. Please start Login again."
        );
    }

    const codeVerifier =
        decodeURIComponent(match[1]);

    const clientId =
        process.env.DERIV_APP_ID;

    const redirectUri =
        "https://benaa-step-index-bot.vercel.app/api/oauth/callback";

    try {

        const response =
            await fetch(
                "https://auth.deriv.com/oauth2/token",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/x-www-form-urlencoded"
                    },

                    body:
                        new URLSearchParams({
                            grant_type:
                                "authorization_code",

                            code:
                                code,

                            client_id:
                                clientId,

                            redirect_uri:
                                redirectUri,

                            code_verifier:
                                codeVerifier
                        })
                }
            );

        const data =
            await response.json();

        console.log(
            "TOKEN RESPONSE:",
            data
        );

        if (!response.ok) {
            return res
                .status(response.status)
                .json(data);
        }

        res.status(200).json({
            success: true,
            message:
                "Deriv login successful",
            token_received:
                !!data.access_token
        });

    } catch (error) {

        console.error(
            "TOKEN EXCHANGE ERROR:",
            error
        );

        res.status(500).send(
            "Token exchange failed"
        );
    }
}
```
