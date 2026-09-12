import type { ElysiaApp } from "../../index";
import d1_request_header from "../../lib/cloudflare";
import axios from "axios";
import { baseAPI } from "../../config.json"
import { t } from 'elysia';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
import { minLength } from "zod";

GlobalFonts.registerFromPath('./src/assets/GoogleSans.ttf', 'GoogleSans');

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
    .get("shareStory", async ({ query, set }) => {
        const { message } = query

        const canvas = createCanvas(1080, 1920)
        const ctx = canvas.getContext('2d')
        const template = await loadImage('./src/assets/StoryTemplate.png')

        ctx.drawImage(template, 0, 0, template.width, template.height);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#000'
        let fontSize = 72;
        do {
            ctx.font = `${(fontSize -= 10)}px GoogleSans`;
        } while (ctx.measureText(message).width > canvas.width - 300);
        ctx.fillText(message, canvas.width / 2, canvas.height / 3.15);

        set.headers['Content-Type'] = 'image/png'
        const story = await canvas.encode('png')
        return story
    }, {
        query: t.Object({
            message: t.String()
        })
    })