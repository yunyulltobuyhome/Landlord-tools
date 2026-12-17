const { chromium } = require("playwright"); const fs=require("fs"), path=require("path"), os=require("os");
const jobs=JSON.parse(fs.readFileSync(path.join(os.tmpdir(),"naver-jobs.json"),"utf8"));
(async()=>{const b=await chromium.launch({executablePath:"/opt/pw-browsers/chromium"});
 let i=0; for(const [out,w,h,html] of jobs){const f=path.join(os.tmpdir(),`nb-${i++}.html`);fs.writeFileSync(f,html);
  const p=await b.newPage({viewport:{width:w,height:h||800}});await p.goto("file://"+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);
  await p.screenshot({path:out, fullPage:!h}); await p.close();}
 await b.close(); console.log("done", jobs.length);})();
