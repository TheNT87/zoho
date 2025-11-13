const clientIdKey = Symbol('clientId');
const clientSecretKey = Symbol('clientSecret');

export class OAuth2 {

    constructor(clientId, clientSecret) {
        this[clientIdKey] = clientId;
        this[clientSecretKey] = clientSecret;
    }

    get clientId() { return this[clientIdKey] }
    get clientSecret() { return this[clientSecretKey] }

    authorizathionUrl(redirect_uri = '', scope = [], access_type = 'online', prompt = false) {
        const Url = new URL('https://accounts.zoho.eu/oauth/v2/auth');
        Url.searchParams.append('client_id', this.clientId)
        Url.searchParams.append('response_type', 'code')
        Url.searchParams.append('redirect_uri', redirect_uri)
        Url.searchParams.append('scope', scope.join(','));
        Url.searchParams.append('access_type', access_type);
        if (prompt) Url.searchParams.append('prompt', 'consent');
        return Url;
    }

    async authorize(code, redirect_uri = '', scope = []) {
        const Url = new URL('https://accounts.zoho.eu/oauth/v2/token');
        Url.searchParams.append('code', code);
        Url.searchParams.append('grant_type', 'authorization_code');
        Url.searchParams.append('client_id', this.clientId);
        Url.searchParams.append('client_secret', this.clientSecret);
        Url.searchParams.append('redirect_uri', redirect_uri);
        Url.searchParams.append('scope', scope.join(','));
        return fetch(Url, { method: 'POST' }).then(resp => resp.json());
    }

    async refresh(token) {
        const Url = new URL('https://accounts.zoho.eu/oauth/v2/token');
        Url.searchParams.append('refresh_token', token);
        Url.searchParams.append('grant_type', 'refresh_token');
        Url.searchParams.append('client_id', this.clientId);
        Url.searchParams.append('client_secret', this.clientSecret);
        return fetch(Url, { method: "POST" }).then(resp => resp.json());
    }
}