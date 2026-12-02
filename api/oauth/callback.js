export default async function handler(req, res) {

    const code = req.query.code;

    if (!code) {
        return res.status(400).send("Missing authorization code");
    }

    res.status(200).send(
        "OAuth callback received successfully. Code received."
    );
}
