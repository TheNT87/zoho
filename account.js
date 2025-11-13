export async function get_all_accounts(token = '') {
    return fetch('https://mail.zoho.eu/api/accounts', {
        headers: {
            Accept: "application/json",
            'Content-Type': "application/json",
            Authorization: `Zoho-oauthtoken ${token}`
        }
    }).then(resp => resp.json()).catch(console.error)
}