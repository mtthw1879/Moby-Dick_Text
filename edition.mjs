import { marked } from 'marked'
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const read = path => readFileSync(path,'utf8')
const raw = read('2701.txt')
assert.equal(createHash('sha256').update(raw).digest('hex'),
  'fbdec625f0c13d410728e0fbb14cf473c5739f05c33b6243b6fb60f9d9b06514', 'Source bytes changed')
const source = raw.slice(raw.indexOf('ETYMOLOGY.'),raw.indexOf("End of Project Gutenberg's"))
  .replaceAll('\r','').split(/^(?=CHAPTER \d+\. |Epilogue$)/m)
const files = readdirSync('chapter').filter(x=>x.endsWith('.md')).sort()
assert.equal(source.length,137)
assert.equal(files.length,137)
const plain = html => html.replaceAll('<br>',' ').replace(/<[^>]+>/g,'').replaceAll('&amp;','&')
  .replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&gt;','>').replaceAll('&lt;','<')
function words(text) {
  return text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
    .replaceAll('£','l').replaceAll('&',' and ').replaceAll('a.d.','ad').match(/[a-z0-9]+/g)
}
function verify(n,actual) {
  const expected = words(source[n])
  const got = words(n===0 ? actual.slice(actual.indexOf('Etymology')) : actual)
  const at = expected.findIndex((x,i)=>got[i]!==x)
  if(at!==-1 || got.length!==expected.length) {
    const pos = at===-1 ? expected.length : at
    const excerpt = a=>a.slice(Math.max(0,pos-4),pos+7).join(' ')
    throw Error(files[n]+' near token '+pos+'\nSource  '+excerpt(expected)+'\nEdition '+excerpt(got))
  }
  for(const mark of ['*','?','!','£']) {
    const count = (s,m)=>s.split(m).length-1
    assert.equal(count(actual,mark),mark==='£' ? (source[n].match(/\bL\d/g)||[]).length : count(source[n],mark),files[n]+' '+mark)
  }
}
const sections = files.map((file,n)=>{
  assert(file.startsWith(String(n).padStart(3,'0')+'-'),file)
  const md = read('chapter/'+file)
  assert(!/</.test(md),file+' contains raw HTML')
  let html = marked.parse(md)
  assert(!/<(?:pre|code|del|table|script|img|a)\b|[_"](?=\s|$)/.test(html),file)
  assert.equal(html.match(/<h1>/g)?.length,1,file)
  const heading = html.match(/^<h1>(.*?)<\/h1>/)[1]
  const prefix = n>0 && n<136 ? 'Chapter '+n+'. ' : ''
  assert(heading.startsWith(prefix),file)
  const title = n===0 ? 'Front matter' : heading.slice(prefix.length)
  const body = html.slice(html.indexOf('</h1>')+5)
  verify(n,plain(html))
  return {file,n,title,body,html}
})
console.log('Verified source, sequence and rendered words in 137 sections.')
if(process.argv.includes('--build')) {
  mkdirSync('dist',{recursive:true})
  const toc = sections.map(({title,n})=>
    '<li><a href="#s'+n+'"><span>'+(n===0?'§':n===136?'¶':n)+'</span>'+title+'</a></li>').join('\n')
  const chapters = sections.map(({n,title,body,html})=>{
    const head = n===0 ? '' : '<header>'+(n===136?'':'<small>Chapter '+n+'</small>')+'<h1>'+title+'</h1></header>'
    const navigation = '<nav>'+(n?'<a href="#s'+(n-1)+'">← Previous</a>':'<span></span>')+
      '<a href="#contents">Contents</a>'+(n<136?'<a href="#s'+(n+1)+'">Next →</a>':'<span></span>')+'</nav>'
    return '<article id="s'+n+'">'+head+(n?body:html)+navigation+'</article>'
  }).join('\n')
  const license = read('license.txt').replaceAll('&','&amp;').replaceAll('<','&lt;')
  const book = read('reader.html').replace('<!--contents-->',()=>toc).replace('<!--chapters-->',()=>chapters)
    .replace('<!--license-->',()=>license)
  const ids = new Set([...book.matchAll(/ id="(.*?)"/g)].map(x=>x[1]))
  for(const [,target] of book.matchAll(/href="#([^"]+)"/g)) assert(ids.has(target),target)
  writeFileSync('dist/Moby-Dick.html',book)
  writeFileSync('CONTENTS.md','# Contents\n\n'+sections.map(({file,n,title})=>
    '- ['+(n&&n<136?n+'. ':'')+plain(title)+'](chapter/'+file+')').join('\n')+'\n')
}
