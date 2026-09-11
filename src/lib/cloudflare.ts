import "dotenv"

const d1_request_header = {
    apikey: process.env.CLOUDFLARE_API_KEY,
    accountid: process.env.CLOUDFLARE_ACCOUNT_ID,
    dbid: process.env.CLOUDFLARE_DATABASE_ID
}

export default d1_request_header