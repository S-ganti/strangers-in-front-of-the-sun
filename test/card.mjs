// The picture shown when the link is shared.
import path from 'node:path'; import { start, site } from './serve.mjs'
const s = await start({ w: 1200, h: 630 }), p = s.page; await p.goto(s.base + '?idle=off&scale=1'); await p.waitForFunction(() => __w.W.rooms.length === 11 && __w.W.rooms.every(r => r?.done)); await p.addStyleTag({ content: 'nav,#intro p,#go,#now,#index,#shot,#ring{display:none!important}' }); await p.waitForTimeout(1200); await p.screenshot({ path: path.join(site, 'card.jpg'), type: 'jpeg', quality: 90 }); await s.stop()
