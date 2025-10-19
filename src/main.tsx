import { renderToReadableStream } from 'react-dom/server';
import type { Server } from 'bun';
import entryServer from '../web/app/server';
import html from '../.html';

let server: Server<unknown>;
server = Bun.serve({
    development: true,
    routes: {
        '/api': () => Response.json({ hello: "world" }),

        // ssr page
        '/': async (req) => new Response(await renderToReadableStream(entryServer())),

        // client page (only used for bun add assets of bundle client)
        '/__internal_html': html,

        // similar of vite <script src="/src/main.tsx"></script>
        '/client.tsx': async () => {
            const html = await (await fetch(server.url + '/__internal_html')).text();
            const develop = /<script type="module" crossorigin src="([^"]+)" data-bun-dev-server-script><\/script>/i;
            const prod = /<script type="module" crossorigin src="([^"]+chunk-[^"]+\.js)"><\/script>/i;
            let match = html.match(develop);
            let content = html;
            const isDev = !!match;
            if (!match) match = html.match(prod);
            if (isDev) {
                // load dev mode of bun
                content = `((a)=>{const b=document.createElement('script');b.type='module',b.crossOrigin='',b.src='${match![1]}',b.setAttribute('data-bun-dev-server-script',''),document.head.appendChild(b),document.addEventListener('visibilitychange',globalThis[Symbol.for('bun:loadData')]=()=>document.visibilityState==='hidden'&&navigator.sendBeacon('/_bun/unref',b.src.slice(-11,-3)));})()`
            } else {
                // only import
                content = `import(${match![1]})`
            }
            return new Response(content)
        }
    }
});