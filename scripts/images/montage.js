const { chromium } = require("playwright");
const fs=require("fs");
(async()=>{
 const R=require("path").resolve(__dirname,"..","..","public/images/posts");
 const slugs=fs.readdirSync(R);
 for (const kind of ["cover","fig-1"]) {
  const html=`<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(4,600px);gap:6px">${slugs.map(s=>`<img src="file://${R}/${s}/${kind}.png" width=600>`).join("")}</body>`;
  const out=require("os").tmpdir(); fs.writeFileSync(`${out}/m-${kind}.html`,html);
  const b=await chromium.launch(require("fs").existsSync("/opt/pw-browsers/chromium") ? {executablePath:"/opt/pw-browsers/chromium"} : {});
  const p=await b.newPage({viewport:{width:2418,height:1000}});
  await p.goto(`file://${out}/m-${kind}.html`);await p.waitForTimeout(500);
  await p.screenshot({path:`${out}/m-${kind}.png`,fullPage:true}); console.log(`${out}/m-${kind}.png`);await b.close();
 }
})();
