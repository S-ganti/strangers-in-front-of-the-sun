// node test/card.mjs   the picture a shared link shows
import { start } from './serve.mjs'
const s = await start({ w: 1200, h: 630 }); await s.page.goto(s.base + '?idle=off&scale=1'); await s.page.waitForFunction(() => window.__s?.S.mode === 'title', null, { timeout: 60000 }); await s.page.addStyleTag({ content: 'nav,#start,#clock{display:none!important}' }); await s.page.waitForTimeout(4000); await s.page.screenshot({ path: 'docs/card.jpg', type: 'jpeg', quality: 88 }); await s.stop()
