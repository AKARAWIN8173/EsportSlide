import slides from './slides.js'
const tiles=[]
import {chromium} from 'playwright'
import sharp from 'sharp'
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({reducedMotion:'reduce'})
await p.goto(new URL('./Esport.html',import.meta.url).href,{waitUntil:'networkidle'})
for(let [width,height] of [[1280,720],[390,844]]){
 await p.setViewportSize({width,height})
 await p.keyboard.press('Home')
 for(let i=0;i<slides.length;i++){
 await p.waitForTimeout(55)
 if(width===1280) tiles.push({input:await sharp(await p.screenshot()).resize(400).png().toBuffer(),left:i%2*400,top:Math.floor(i/2)*225})
 const gap=await p.evaluate(()=>document.querySelector('footer').getBoundingClientRect().top-document.querySelector('article').getBoundingClientRect().bottom)
 if(gap<0)console.log(width,i+1,gap)
 await p.keyboard.press('ArrowRight')
 }
 await p.locator('footer>button').first().click()
 console.log(await p.locator('aside button').last().evaluate(el=>el.getBoundingClientRect().bottom < document.querySelector('footer').getBoundingClientRect().top)); await p.locator('aside button').nth(1).click()
 console.log(await p.locator('h2').innerText())
}
await b.close()





await sharp({create:{width:800,height:Math.ceil(slides.length/2)*225,channels:3,background:'black'}}).composite(tiles).toFile('preview.jpg')


