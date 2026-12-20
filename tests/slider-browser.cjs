const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const {spawn} = require("node:child_process");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "shorty-slider-chrome-"));
const chromeBinary = process.env.SHORTY_CHROME_BIN || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const chrome = spawn(chromeBinary, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--remote-debugging-port=0",
    "--user-data-dir=" + profile, "about:blank"
], {stdio:"ignore"});
chrome.on("exit", () => fs.rmSync(profile, { recursive: true, force: true }));
chrome.on("error", (error) => {
    fs.rmSync(profile, { recursive: true, force: true });
    throw error;
});
async function poll(action, done = Boolean) {
    for (let i=0; i<100; i++) {
        const value = await action();
        if (done(value)) return value;
        await new Promise(resolve => setTimeout(resolve, 70));
    }
    assert.fail("Browser state did not settle: " + action);
}
async function run() {
    const portFile = path.join(profile,"DevToolsActivePort");
    await poll(() => fs.existsSync(portFile));
    const port = fs.readFileSync(portFile,"utf8").split("\n")[0];
    const tabs = await (await fetch("http://127.0.0.1:" + port + "/json")).json();
    const socket = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl);
    await new Promise(resolve => socket.addEventListener("open",resolve,{once:true}));
    let id=0;
    async function send(method, params={}) {
        const requestId=++id;
        return new Promise((resolve,reject) => {
            const onReply = event => {
                const reply=JSON.parse(event.data);
                if (reply.id !== requestId) return;
                socket.removeEventListener("message",onReply);
                if (reply.error) reject(new Error(reply.error.message)); else resolve(reply.result);
            };
            socket.addEventListener("message",onReply);
            socket.send(JSON.stringify({id:requestId,method,params}));
        });
    }
    const evaluate = async code => {
        const result = await send("Runtime.evaluate",{expression:code,returnByValue:true});
        if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || code);
        return result.result.value;
    };
    const inPreview = code => evaluate(`(() => {const frame=document.querySelector("iframe"), d=frame.contentDocument,w=frame.contentWindow;const css=e=>w.getComputedStyle(e); return (${code})();})()`);
    const key = async (value, code, windowsVirtualKeyCode) => {
        const params={key:value,code,windowsVirtualKeyCode};
        if (value === " " || value === "s") params.text = value;
        if (value === "Enter") params.text = "\r";
        await send("Input.dispatchKeyEvent",{type:"keyDown",...params});
        await send("Input.dispatchKeyEvent",{type:"keyUp",...params});
    };
    const origin = new URL(process.argv[2] || "http://127.0.0.1:8120").origin;
    async function open(path, ready) {
        const url = origin + path;
        assert.equal((await fetch(url)).status,200);
        await send("Page.navigate",{url});
        await poll(() => evaluate("location.href === "+JSON.stringify(url)+" && ("+ready+")"));
    }
    const slider = name => "document.querySelector('#"+name+" [data-slider]')";
    const state = name => evaluate(`(() => {
        const root=${slider(name)}, track=root.querySelector("[data-slider-track]");
        return { current: root.querySelector("[data-slider-status]")?.textContent,
            track:track.clientWidth, slide:track.children[0].getBoundingClientRect().width, left:track.scrollLeft,
            count:track.children.length,
            disabled:[...root.querySelectorAll("[data-slider-step] button")].map(b=>b.getAttribute("aria-disabled")),
            page:[...root.querySelectorAll("[data-slider-page]")].findIndex(b=>b.getAttribute("aria-current")==="true"),
            hidden:root.querySelector("[data-slider-controls]")?.hidden,
            motion:getComputedStyle(track).scrollBehavior, scrollbar:getComputedStyle(track).scrollbarWidth};
    })()`);
    const status = (name, value) => poll(() => state(name), s => s.current === value &&
        Math.abs(s.left - (Number(value[0])-1) * s.slide) < 2);
    const click = (name, selector) => evaluate(`${slider(name)}.querySelector(${JSON.stringify(selector)}).click()`);
    const focus = (name, selector) => evaluate(`${slider(name)}.querySelector(${JSON.stringify(selector)}).focus()`);
    async function setWidth(width) {
        await send("Emulation.setDeviceMetricsOverride",{width,height:1000,deviceScaleFactor:1,mobile:false});
        await poll(() => evaluate("innerWidth === "+width));
    }
    const next="[data-slider-step='1'] button", previous="[data-slider-step='-1'] button";
    try {
        await setWidth(1440);
        await open("/slider-check.html","document.querySelector('#wide [data-slider-status]')?.textContent === '1 / 3'");
        assert.equal(await evaluate("document.querySelector('#empty [data-slider]')"),null);
        const single=await state("single");
        assert.equal(single.count,1);
        assert.equal(single.hidden,undefined);
        for (const width of [390,768,1200,1440]) {
            await setWidth(width);
            const wide=await state("wide"), narrow=await state("narrow");
            assert.ok(wide.track <= width && wide.track > narrow.track);
            assert.ok(narrow.track <= 304);
            assert.ok(Math.abs(wide.track-wide.slide)<1 && Math.abs(narrow.track-narrow.slide)<1);
            assert.ok(await evaluate("document.documentElement.scrollWidth <= innerWidth"));
            console.log("Viewport", width, "tracks", wide.track,narrow.track);
        }
        let first = await status("wide","1 / 3");
        assert.deepEqual(first.disabled,["true","false"]);
        assert.equal(first.page,0);
        assert.equal(first.motion,"smooth");
        assert.equal(first.scrollbar,"none");
        await click("wide",previous);
        await status("wide","1 / 3");
        await click("wide",next);
        assert.equal((await status("wide","2 / 3")).page,1);
        assert.equal((await state("narrow")).current,"1 / 3");
        await click("wide","[data-slider-page='2']");
        assert.deepEqual((await status("wide","3 / 3")).disabled,["false","true"]);
        await click("wide",next);
        await status("wide","3 / 3");
        await click("wide",previous);
        await status("wide","2 / 3");
        await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
        assert.equal((await state("wide")).motion,"auto");
        await focus("narrow","[data-slider-track]");
        await key("End","End",35);
        await status("narrow","3 / 3");
        await key("Home","Home",36);
        await status("narrow","1 / 3");
        await key("ArrowRight","ArrowRight",39);
        await status("narrow","2 / 3");
        await key("Tab","Tab",9);
        assert.equal(await evaluate("document.activeElement?.textContent.trim()"),"Zum Ziel");
        await status("narrow","1 / 3");
        await key("Tab","Tab",9);
        assert.equal(await evaluate("document.activeElement?.textContent.trim()"),"Dynamischer Button");
        assert.equal(await evaluate("document.activeElement.matches(':focus-visible')"),true);
        await evaluate("document.addEventListener('keydown', event => { window.sliderChildPrevented = event.defaultPrevented; }, { once: true })");
        await key("ArrowRight","ArrowRight",39);
        assert.equal(await evaluate("window.sliderChildPrevented"),false);
        await focus("narrow","[data-slider-track]");
        await key("End","End",35);
        await status("narrow","3 / 3");
        await key("ArrowLeft","ArrowLeft",37);
        await status("narrow","2 / 3");
        assert.equal(await evaluate(`${slider("narrow")}.querySelector("[data-slider-track]").matches(":focus-visible")`),true);
        for (const selector of [previous,"[data-slider-page='1']", next]) {
            await focus("wide",selector);
            assert.ok(await evaluate(`document.activeElement.matches(":focus-visible") && getComputedStyle(document.activeElement).outlineStyle==="solid"`));
        }
        await setWidth(390);
        await status("wide","2 / 3");
        await send("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
        const point=await evaluate(`(() => {const e=${slider("wide")}.querySelector("[data-slider-track]");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return {x:r.right-25,y:r.y+r.height/2};})()`);
        for (const [type,x] of [["touchStart",point.x],["touchMove",point.x-70],["touchMove",point.x-155],["touchMove",point.x-245],["touchMove",point.x-300],["touchEnd",point.x-300]]) {
            await send("Input.dispatchTouchEvent",{type,touchPoints:type==="touchEnd"?[]:[{x,y:point.y}]});
            await new Promise(r=>setTimeout(r,45));
        }
        const swiped=await poll(()=>state("wide"), s=>s.current !== "2 / 3" && s.left > s.slide*2-2);
        assert.equal(swiped.current,"3 / 3");
        await send("Emulation.setTouchEmulationEnabled",{enabled:false});
        await send("Network.enable");
        await send("Network.setBlockedURLs",{urls:["*assets/pages/slider-check.js*","*assets/components/slider/slider.js*"]});
        await open("/slider-check.html","document.readyState === 'complete' && document.querySelector('#wide [data-slider-track]')");
        const without=await state("wide");
        assert.equal(without.hidden,true);
        assert.equal(without.count,3);
        assert.equal(without.scrollbar,"auto");
        await focus("wide","[data-slider-track]");
        await key("ArrowRight","ArrowRight",39);
        await poll(()=>state("wide"), s=>s.left>0);
        assert.ok(await evaluate("document.querySelector('#wide a[href=\"#target\"]')"));
        await send("Network.setBlockedURLs",{urls:[]});
        await open("/components.html","!!document.querySelector('#instances input')");
        const examples=await inPreview(`()=>{ const area=d.querySelector('[data-guide-id="slider"]'); return [area.querySelectorAll("[data-slider]").length,[...area.querySelectorAll("img")].map(i=>i.complete && i.naturalWidth>0),!!area.querySelector(".kit-slider-narrow")]; }`);
        assert.deepEqual(examples,[2,[true,true,true],true]);
        for (const width of [390,768,1200,1440]) {
            await setWidth(width);
            const mode=width>=1200 ? "full" : String(width);
            await evaluate(`document.querySelector('[data-width="${mode}"]').click()`);
            await poll(() => inPreview(`()=>w.innerWidth`), current=>current===width);
            assert.ok(await inPreview(`()=>{const area=d.querySelector('[data-guide-id="slider"]');return [...area.querySelectorAll('[data-slider-track]')].every(e=>Math.abs(e.clientWidth-e.firstElementChild.getBoundingClientRect().width)<1 && e.clientWidth<=w.innerWidth);}`));
        }
        const result = await inPreview(`() => {
            const area=d.querySelector('[data-guide-id="slider"]');
            const [wide,narrow]=area.querySelectorAll("[data-slider]");
            const track=wide.querySelector("[data-slider-track]");
            const controls=wide.querySelector("[data-slider-controls]");
            const prev=controls.querySelector("[data-slider-step='-1'] button");
            const next=controls.querySelector("[data-slider-step='1'] button");
            const pagination=controls.querySelector(".sk-slider__pagination");
            const dot=pagination.querySelector("[aria-current=true]");
            const rect=e=>e.getBoundingClientRect();
            const center=e=>rect(e).left+rect(e).width/2;
            if (rect(controls).top < rect(track).bottom) throw Error("Controls overlap track");
            if (Math.abs(center(pagination)-center(controls))>1 || !(center(prev)<center(pagination) && center(next)>center(pagination))) throw Error("Control alignment");
            for (const arrow of [prev,next]) {
                if (!arrow.getAttribute("aria-label") || !arrow.querySelector("svg") || arrow.textContent.trim() || rect(arrow).width<44 || rect(arrow).height<44 || css(arrow).borderTopWidth!=="0px" || css(arrow).backgroundColor!=="rgba(0, 0, 0, 0)") throw Error("Arrow styling or accessibility");
            }
            if (rect(dot).width<44 || rect(dot).height<44 || !dot.getAttribute("aria-label") || css(dot).borderWidth!=="0px" || css(dot).backgroundColor!=="rgba(0, 0, 0, 0)") throw Error("Dot controls");
            if (w.getComputedStyle(dot,"::before").backgroundColor==="rgba(0, 0, 0, 0)" || w.getComputedStyle(pagination.querySelector("[aria-current=false]"),"::before").backgroundColor!=="rgba(0, 0, 0, 0)") throw Error("Current dot styling");
            if (css(wide.querySelector("[data-slider-status]")).clipPath==="none" || css(narrow.querySelector("[data-slider-status]")).clipPath!=="none") throw Error("Position visibility");
            if (area.querySelector('svg[aria-label="Suche"], [href="#target"]')) throw Error("Technical fixture visible in Component Page");
            return [getComputedStyle(track).scrollbarWidth, narrow.querySelector("[data-slider-status]").textContent];
        }`);
        assert.deepEqual(result,["none","1 / 2"]);
        await inPreview(`()=>d.querySelector('[data-guide-id="slider"]').scrollIntoView()`);
        console.log("Slider: zero, one, multiple, mixed content, controls, independent instances, keyboard, touch, reduced motion, no JS and Component Page passed.");
    } finally { socket.close(); }
}
run().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>chrome.kill("SIGTERM"));
