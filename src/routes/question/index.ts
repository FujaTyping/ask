import type { ElysiaApp } from "../../index";
import d1_request_header from "../../lib/cloudflare";
import axios from "axios";
import { baseAPI } from "../../config.json"
import { t } from 'elysia';

export default (app: ElysiaApp) => app
    .post("", async ({ body, set }: { body: any, set: any }) => {
        const dateNow = new Date()
        const { message } = body

        try {
            const res = await axios.post(`${baseAPI}/accounts/${d1_request_header.accountid}/d1/database/${d1_request_header.dbid}/query`, {
                sql: "INSERT INTO question (message, created_date) VALUES (?, ?)",
                params: [message, dateNow]
            }, {
                headers: {
                    "Authorization": `Bearer ${d1_request_header.apikey}`,
                    "Content-Type": "application/json"
                },
            })

            set.status = 200
            return { success: res.data.result[0].success }
        } catch (e) {
            set.status = 500
            return e
        }
    }, {
        body: t.Object({
            message: t.String()
        })
    })
    .get("getAll", async ({ body, set }: { body: any, set: any }) => {
        try {
            const res = await axios.post(`${baseAPI}/accounts/${d1_request_header.accountid}/d1/database/${d1_request_header.dbid}/query`, {
                sql: "SELECT * FROM question ORDER BY created_date DESC",
            }, {
                headers: {
                    "Authorization": `Bearer ${d1_request_header.apikey}`,
                    "Content-Type": "application/json"
                },
            })

            set.status = 200
            return res.data.result[0].results
        } catch (e) {
            set.status = 500
            return e
        }
    })