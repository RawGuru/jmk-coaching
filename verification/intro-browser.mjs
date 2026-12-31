import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = "http://127.0.0.1:3000";
const mock = base + "/__mock-application";
const browser = await chromium.launch({headless: true});
try {
  for (const viewport of [{width:1280,height:800},{width:390,height:844}]) {
    const context = await browser.newContext({viewport, serviceWorkers:"block"});
    const external = [], posts = [];
    let reject = true;
    // Never contact Formspree, Google, booking, or any other external origin.
    await context.route("**/*", async route => {
      const req = route.request();
      if (req.url() === mock && req.method() === "POST") {
        posts.push(req.postDataJSON());
        await route.fulfill({status:reject?400:200,contentType:"application/json",body:JSON.stringify({ok:!reject})});
      } else if (new URL(req.url()).origin !== base) {
        external.push(req.url());
        await route.abort();
      } else if (req.method() !== "GET" && req.method() !== "HEAD") {
        await route.abort();
      } else await route.continue();
    });
    const page = await context.newPage();
    const assertNoOverflow = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1), "horizontal overflow");
    await page.goto(base);
    const ctas = page.getByRole("link",{name:"Start with one useful step",exact:true});
    assert.equal(await ctas.count(),2);
    for (const cta of await ctas.all()) assert.equal(await cta.getAttribute("href"),"/apply?intro=1");
    await assertNoOverflow();
    await ctas.first().click();
    await page.waitForURL("**/apply?intro=1");
    await page.getByRole("heading",{name:/five-minute video conversation/i}).waitFor();
    const form=page.locator("form");
    assert.equal(await form.getAttribute("action"),mock,"mock destination must be baked in");
    assert.equal(await form.locator("textarea[required]").count(),4);
    assert.equal(await form.locator('input[name="program"]').count(),0);
    await assertNoOverflow();
    const submit=page.getByRole("button",{name:"Send my experiment for review"});
    await page.locator("#name").fill("Local fixture");
    await page.locator("#email").fill("fixture@example.invalid");
    await page.locator('input[name="consent"]').check();
    // Native required controls reject empty answers; application rejects whitespace.
    await submit.click();
    assert.equal(posts.length,0);
    for (const id of ["goal","driving","firstStep","observation"]) await page.locator("#"+id).fill(" ");
    await submit.click();
    await page.getByRole("alert").filter({hasText:"Please complete each question"}).waitFor();
    assert.equal(posts.length,0);
    const answers={goal:"Walk comfortably",driving:"Started too fast",firstStep:"Walked one minute",observation:"A shorter walk felt manageable"};
    for (const [id,value] of Object.entries(answers)) await page.locator("#"+id).fill(value);
    await submit.click();
    await page.getByRole("alert").filter({hasText:"could not be sent"}).waitFor();
    assert.equal(posts.length,1);
    assert.equal(await page.locator("#observation").inputValue(),answers.observation);
    reject=false;
    await submit.click();
    await page.waitForURL("**/call?intro=1");
    assert.equal(posts.length,2);
    const p=posts[1];
    assert.equal(p.intro_request,true);
    assert.equal(p._subject,"Introductory video conversation request");
    assert.equal(p.first_step,answers.firstStep);
    assert.equal(p.observation,answers.observation);
    assert.equal(p.format,"Remote");
    await page.getByText("I will read what you tried and what you noticed.",{exact:false}).waitFor();
    assert.equal(await page.locator("iframe").count(),0);
    await page.goto(base+"/call");
    await page.getByRole("heading",{name:"Your application is in."}).waitFor();
    assert.equal(await page.locator("iframe").count(),0);
    assert.equal(await page.locator('a[href*="booking.invalid"]').count(),0);
    for(const [param,value] of [["fundamentals","One-hour combat fundamentals"],["virtual","Private virtual coaching"]]){
      await page.goto(base+"/apply?program="+param);
      const paid=page.locator("form");
      assert.equal(await paid.getAttribute("action"),mock);
      assert.equal(await paid.locator('input[name="program"]:checked').inputValue(),value);
      assert.equal(await paid.locator("#firstStep").count(),0);
      assert.equal(await paid.locator('input[name="consent"]').isChecked(),false);
      await assertNoOverflow();
    }
    await page.getByRole("navigation").first().getByRole("link",{name:"Physical Development",exact:true}).click();
    await page.waitForURL("**/physical-development");
    await page.getByRole("link",{name:"Athletic & Martial Arts Development.",exact:true}).click();
    await page.waitForURL("**/athletic-development");
    await page.getByRole("heading",{name:"Athletic & Martial Arts Development",exact:true}).waitFor();
    for (const price of ["From $800/month","From $350/month per participant","From $250/month per participant"]) {
      assert.equal(await page.getByText(price,{exact:false}).count(),1);
    }
    await assertNoOverflow();
    await page.getByRole("link",{name:"Apply for Coaching",exact:true}).click();
    await page.waitForURL("**/apply?program=athletic-development");
    assert.equal(await page.locator('input[name="program"]:checked').inputValue(),"Athletic & Martial Arts Development");
    assert.equal(await page.locator('input[name="consent"]').isChecked(),false);
    await assertNoOverflow();
    await page.getByRole("navigation").first().getByRole("link",{name:"Coaching for Athletes and Parents",exact:true}).click();
    await page.waitForURL("**/athletes-and-parents");
    await page.getByRole("heading",{name:"Coaching for Athletes and Parents",exact:true}).waitFor();
    for (const price of ["$1,000:","$3,000:","$5,400:"]) {
      assert.equal(await page.getByText(price,{exact:true}).count(),1);
    }
    await page.getByText("The initial $1,000 assessment applies entirely toward either longer engagement.",{exact:true}).waitFor();
    await assertNoOverflow();
    await page.getByRole("link",{name:"Apply for Coaching",exact:true}).click();
    await page.waitForURL("**/apply?program=athletes-and-parents");
    assert.equal(await page.locator('input[name="program"]:checked').inputValue(),"Coaching for Athletes and Parents");
    assert.equal(await page.locator('input[name="consent"]').isChecked(),false);
    await page.getByText(/a parent or guardian should apply using their own name and email/).waitFor();
    await assertNoOverflow();
    await page.locator("#name").fill("Parent fixture");
    await page.locator("#email").fill("parent@example.invalid");
    await page.locator("#location").fill("Pittsburgh");
    await page.locator("#start").fill("January");
    await page.locator("label.chip").filter({hasText:/^Remote$/}).click();
    assert.equal(await page.locator('input[name="format"]:checked').inputValue(),"Remote");
    await page.locator("#goal").fill("Develop consistent habits over the season");
    await page.locator('input[name="consent"]').check();
    await page.getByRole("button",{name:"Submit application",exact:true}).click();
    await page.waitForURL("**/call");
    assert.equal(posts.length,3);
    assert.equal(posts[2].program,"Coaching for Athletes and Parents");
    assert.equal(posts[2]._subject,"Application: Coaching for Athletes and Parents [NOT SURE]");
    assert.equal(posts[2].email,"parent@example.invalid");
    assert.equal(posts[2].intro_request,undefined);
    await page.goto(base+"/services");
    await page.getByRole("heading",{name:"Coaching for Athletes and Parents",exact:true}).waitFor();
    await page.getByRole("link",{name:"See coaching for athletes and parents",exact:true}).click();
    await page.waitForURL("**/athletes-and-parents");
    await assertNoOverflow();
    assert.equal(posts.length,3);
    // The Lab is independently visible to someone who is not seeking martial arts.
    await page.getByRole("navigation").first().getByRole("link",{name:"Physical Development",exact:true}).click();
    await page.waitForURL("**/physical-development");
    await page.getByRole("heading",{name:"Physical Development",exact:true}).waitFor();
    await page.getByText("Learn new physical skills and become more capable throughout life.",{exact:true}).waitFor();
    await page.getByText(/No athletic background or interest in competitive sports is necessary/).waitFor();
    await page.getByText(/Martial arts and grappling are optional/).waitFor();
    await page.getByRole("link",{name:"Athletic & Martial Arts Development.",exact:true}).waitFor();
    await assertNoOverflow();
    await page.getByRole("link",{name:"Apply for Physical Development",exact:true}).click();
    await page.waitForURL("**/apply?program=physical-development");
    assert.equal(await page.locator('input[name="program"]:checked').inputValue(),"Physical Development");
    assert.equal(await page.locator('input[name="consent"]').isChecked(),false);
    await page.getByText(/a parent or guardian should apply using their own name and email/).waitFor();
    await assertNoOverflow();
    await page.locator("#name").fill("Lab fixture");
    await page.locator("#email").fill("lab@example.invalid");
    await page.locator("#location").fill("Pittsburgh");
    await page.locator("#start").fill("January");
    await page.locator("label.chip").filter({hasText:/^In person$/}).click();
    assert.equal(await page.locator('input[name="format"]:checked').inputValue(),"In person");
    await page.locator("#goal").fill("Learn how to juggle three balls");
    await page.locator('input[name="consent"]').check();
    await page.getByRole("button",{name:"Submit application",exact:true}).click();
    await page.waitForURL("**/call");
    assert.equal(posts.length,4);
    assert.equal(posts[3].program,"Physical Development");
    assert.equal(posts[3]._subject,"Application: Physical Development [NOT SURE]");
    assert.equal(posts[3].intro_request,undefined);
    await page.goto(base+"/services");
    await page.getByRole("heading",{name:"Physical Development",exact:true}).waitFor();
    await page.getByRole("link",{name:"See physical development",exact:true}).click();
    await page.waitForURL("**/physical-development");
    await assertNoOverflow();
    await page.goto(base+"/athletic-development");
    await page.getByRole("link",{name:"Explore Physical Development.",exact:true}).click();
    await page.waitForURL("**/physical-development");
    assert.equal(posts.length,4);
    assert.ok(!external.some(url=>/formspree|googletagmanager|googleadservices|booking\.invalid/i.test(url)), "unexpected attempted external provider request");
    console.log("PASS",viewport.width,"homepage links, required and whitespace gates, intercepted failure/retry/success, both receipts without booking, paid preselection, no provider request");
    await context.close();
  }
} finally { await browser.close(); }
