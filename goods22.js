// Sprites use 12 × 12 integer coordinates and no external fonts.
const specs={
 Pangan:['#ffca48','#a75f28','#fff8aa','.....b/..b.bab/..abbca.b/...aabbaa/..c.baa/...aab.ca/....abca/..ga.b.g/...ggbgg/.....b/.....b'],
 Kayu:['#bd6a35','#653129','#ffd281','.......bb/......baab/.....baaab/....baaabb/..bbbaabbba/.bccaabbbaa/bcaccbbbbaa/bcabcbbaab/bcccbbbabb/.bbbbccaab/.....bbbb'],
 Batu:['#9faec4','#56617b','#e8f4ee','..../...bbbbb/..bccccab/.bcccaaabb/.bcaaaaaab/bcaaaaaabb/bbaaaaabbbb/baaaaabbabb/.bbbbbbbbb'],
 Garam:['#d2e6ec','#7096b3','#ffffff','.....c/....cca/....caab..c/...ccabb.ca/..ccaaabcca/..caabbccab/.ccaabccaab/bccccaaaabb/.bbbbbbbbb'],
 'Barang dagang':['#d88a42','#6a3935','#ffe19a','..bbbbbbbb/.bcccccccab/.bbaaaaaabb/.bcbaaabbab/.babbabbaa b/.baabcb aaab/.baabbbaaab/.babbabbaa b/.bcbaaaabb b/.bcccccccab/.bbbbbbbbbb'],
 Alat:['#afc9cd','#825130','#effaff','....cccc/..ccaaaac/.caaabbaa/caa.bb..a/a..bb/...bb/..bb/..bb/.bb/.bb'],
 Papan:['#e4ab5e','#914529','#ffea99','......bbb/.....bcab/....bcabb.b/...bcabb.bc/..bcabb.bca/.bcabb.bcab/bcabb.bcabb/babb.bcabb/.bb.bcabb/...bcabb/....bbb'],
 Besi:['#90a9c5','#475976','#eff8ff'],Perunggu:['#ce7844','#763933','#ffcc78'],Emas:['#ffc32d','#af5a19','#ffff9d'],
 Tembaga:['#d78056','#934638','#ffd995'],Timah:['#c3dcd9','#707d92','#f8ffff'],'Bijih besi':['#91a0b8','#485169','#d6d0c9'],'Bijih emas':['#ffbf38','#795b42','#fff296']
}
const ore='.....bb/...bbcab/..bacccaab/.bacbabbaa/.bcaabaabb/bbabbaaccab/babbcacaaab/bbaababbabb/.babaabbab/..bbbbbbb'
const bar='..../.....bbbbb/....bacccab/...bacccabb/..bacccabaa/.bccccaaabb/bcccccabbb/bbaaaabbb/.bbbbbbb'
const cache=new Map()
export function item22(name){
 if(cache.has(name))return cache.get(name)
 if(!Object.hasOwn(specs,name))return ''
 const [a,b,c,p]=specs[name],palette={a,b,c,g:'#65ad51'}
 const rows=(p||(['Besi','Emas','Perunggu'].includes(name)?bar:ore)).replaceAll(' ','').split('/')
 const html='<svg class="item22" viewBox="0 0 12 12" width="24" height="24" aria-hidden="true" shape-rendering="crispEdges">'+Object.entries(palette).map(([key,col])=>{
 let d=''
 rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v===key)d+='M'+x+' '+(y+1)+'h1v1h-1z'}))
 return d?'<path fill="'+col+'" d="'+d+'"/>':''
 }).join('')+'</svg>'
 cache.set(name,html);return html
}
export const stock22=Object.keys(specs)
