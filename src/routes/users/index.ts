import type { ElysiaApp } from "../../index";
import d1_request_header from "../../lib/cloudflare";
import axios from "axios";
import { baseAPI } from "../../config.json"
import { t } from 'elysia';
import argon2 from 'argon2';

export default (app: ElysiaApp) => app
    .get("authorize", async ({ headers, set }: { headers: any, set: any }) => {
        const { username, password } = headers

        try {
            const res = await axios.post(`${baseAPI}/accounts/${d1_request_header.accountid}/d1/database/${d1_request_header.dbid}/query`, {
                sql: `SELECT hash FROM users WHERE username = '${username}'`
            }, {
                headers: {
                    "Authorization": `Bearer ${d1_request_header.apikey}`,
                    "Content-Type": "application/json"
                },
            })

            const hash = res.data.result[0].results[0].hash
            try {
                if (await argon2.verify(hash, password)) {
                    set.status = 200;
                    return { success: true }
                } else {
                    set.status = 401;
                    return "Unauthorized"
                }
            } catch (e) {
                set.status = 500;
                return e
            }
        } catch (e) {
            set.status = 500
            return e
        }
    }, {
        headers: t.Object({
            username: t.String(),
            password: t.String()
        })
    })
    // FOR DEVELOPMENT ONLY
    // .get("hash", async ({ headers, set }: { headers: any, set: any }) => {
    //     const { message } = headers;
    //     try {
    //         const hash = await argon2.hash(message);

    //         set.status = 200;
    //         return hash;
    //     } catch (e) {
    //         set.status = 500;
    //         return e
    //     }
    // }, {
    //     headers: t.Object({
    //         message: t.String()
    //     })
    // })