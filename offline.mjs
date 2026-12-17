import fs from 'node:fs'
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const inline=s=>s.replace(/\/assets\/([\w.-]+\.(woff2?|webp|png))/g,(_,f,t)=>'data:'+(t.startsWith('woff')?'font/':'image/')+t+';base64,'+fs.readFileSync('dist/assets/'+f).toString('base64'))
let html=read('index.html').replace(/<script[^>]+src="\/([^"]+)"><\/script>/,(_,f)=>'<script type="module">'+inline(read(f))+'</script>').replace(/<link rel="stylesheet"[^>]+href="\/([^"]+)">/,(_,f)=>'<style>'+inline(read(f))+'</style>')
fs.writeFileSync('Esport.html',html)

