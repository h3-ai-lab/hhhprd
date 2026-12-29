(()=>{
'use strict'
const $ = s => document.querySelector(s)
const root = $('#app'), key = 'dino.redeem.2'
let en = localStorage.getItem(key+'.lang')==='en'
const t = (z,e) => en ? e : z
const esc = v => String(v??'').replace(/[<>&"']/g,s=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[s]))
const icons = {
 ticket:'M3 5H21V9A3 3 0 0 0 21 15V19H3V15A3 3 0 0 0 3 9Z M9 5V7 M9 11V13 M9 17V19',
 lp:'M3 4H21V20H3Z M3 9H21 M7 13H14 M7 16H11',
 open:'M13 4H20V11 M20 4L10 14 M10 5H4V20H19V14',
 down:'M12 3V15 M7 10L12 15L17 10 M4 16V20H20V16',
 plus:'M12 4V20 M4 12H20', left:'M15 5L8 12L15 19',right:'M9 5L16 12L9 19',
 close:'M6 6L18 18 M18 6L6 18', copy:'M9 9H20V21H9Z M15 6V3H4V15H6',
 check:'M4 12L10 18L20 6', search:'M16 16L21 21 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 card:'M2 5H22V19H2Z M2 10H22 M6 15H10', clock:'M12 6V12L16 14 M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 refresh:'M20 10A8 8 0 1 0 19 16 M20 4V10H14',lock:'M4 10H20V21H4Z M8 10V7a4 4 0 0 1 8 0V10',
}
const ico = k => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
const button = (text,act,cls='',attr='') => `<button type="button" class="${cls}" data-act="${act}" ${attr}>${text}</button>`
const lang = () => `<span class="lang">${button('中','zh',en?'':'sel')}${button('EN','en',en?'sel':'')}</span>`
const day=86400000
const stamp = ms => new Date(ms+8*3600000).toISOString().slice(0,16).replace('T',' ')
const parse = v => Date.parse(v+':00+08:00')
const local = ms => new Date(ms).toLocaleString(en?'en-GB':'zh-CN',{dateStyle:'medium',timeStyle:'short'})
const count = n => n.toLocaleString('en-US')
const line = k => k==='KR'?t('韩国','Korea'):t('中国香港','Hong Kong')
const catalog = [
  {id:'KR-P07',tier:'Pro',days:7,price:'₩4,900'},
  {id:'KR-M30',tier:'Max',days:30,price:'₩39,000'},
  {id:'HK-P30',tier:'Pro',days:30,price:'HK$128'}
]
const sku = id => catalog.find(s=>s.id===id)
const gift = id => sku(id).tier+' · '+sku(id).days+t(' 天',' days')
const options = [
  {id:'LP-KR88',name:['会员权益领取','Membership rewards'],channel:'KOC-07',type:'KOC',example:true},
  {id:'LP-KR07',name:['达人体验','Creator access'],channel:'KOC-07',type:'KOC'},
  {id:'LP-KR11',name:['社群体验','Community access'],channel:'GROUP-11',type:'KOC'},
  {id:'LP-KR30',name:['春季会员','Spring membership'],channel:'SALE-30',type:'SALE'},
  {id:'LP-KR02',name:['会员套餐','Membership plans'],channel:'KOC-02',type:'KOC'},
  {id:'LP-KR00',name:['体验课报名','Trial registration'],channel:'AD-03',type:'AD',lead:true},
  {id:'LP-HK30',name:['伙伴专享','Partner access'],channel:'SALE-88',type:'SALE'},
  {id:'LP-HK88',name:['伙伴礼遇','Partner rewards'],channel:'SALE-88',type:'SALE',example:true},
  {id:'LP-KR19',name:['合作活动','Partner promotion'],channel:'EVENT-19',type:'EVENT',channelOnly:true}
]
const plans={'KOC-07':['KR-P07'],'GROUP-11':['KR-P07'],'SALE-30':['KR-M30'],'KOC-02':['KR-P07','KR-M30'],'SALE-88':['HK-P30']}
const plan=x=>plans[x.channel]||[]
const liveMode=x=>db.modes[x.id]??'pay'
const codeOnly=x=>!x.lead&&liveMode(x)==='code'
const alphabet='23456789ABCDEFGHJKMNPQRSTUVWXYZ'
const randomCode = () => Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>alphabet[n%alphabet.length]).join('')
const splitCode = s => s.match(/.{1,4}/g)?.join('-')||''
const norm = s => s.toUpperCase().replace(/[\s-]/g,'')
const at = Date.now()
function seed(){
  const state={batches:[],seq:2040}
  const rows=[
    [['冬季体验 · KOC','Winter access · KOC'],0,120,1,-6,24,46,0],
    [['伙伴见面会','Partner meetup'],2,80,1,-3,12,32,2],
    [['校园体验周','Campus week'],0,200,2,4,19,0,1],
    [['Max 会员体验','Max member access'],1,50,1,-8,11,20,1],
    [['社区共创计划','Community creators'],0,100,2,-20,10,64,0,true],
    [['阅读月活动','Reading month'],2,160,1,-43,-4,142,2],
    [['秋季体验 · KOC','Autumn access · KOC'],0,60,1,-54,-24,48,1]
  ]
  const seen=new Set(['D7KRM6QWT8PX'])
  rows.forEach(([name,idx,n,cap,start,end,used,owner,pause],i)=>{
    const id='RC-'+(3027-i), product=catalog[idx].id, lp=options[idx===2?7:0]
    const b={name,id,product,cap,start:at+start*day,end:at+end*day,owner,pause,codes:[]}
    for(let j=0;j<n;j++){
      let code=randomCode()
      while(seen.has(code))code=randomCode()
      if(!i&&!j)code='D7KRM6QWT8PX'
      seen.add(code)
      const h=[], c={code,h,out:false}
      let status=j>=n-used?'done':''
      if(i===0)status=({1:'pending',2:'review',3:'failed',4:'cancelled'})[j]||status
      if(i===0&&j===n-1)status=''
      if(status){
        const when=Math.min(b.end,at)-day*(j/n+.15)
        h.push({status,who:String(860000+i*1000+j),when,checked:when+12000,
          granted:['done','cancelled'].includes(status)?when+12000:null,
          revoked:status==='cancelled'?when+day*.1:null,lp:lp.id,channel:lp.channel,
          no:'RD-'+(++state.seq),reason:{review:'conflict',failed:'account',pending:'waiting'}[status]})
        c.out=true
      }else if(j>n*.3)c.out=true
      b.codes.push(c)
    }
    state.batches.push(b)
  })
  return state
}
let db=JSON.parse(localStorage.getItem(key)||'null')||seed()
// Preserve previously created batches, exported codes and claim history.
function upgrade(){
  if(db.modes)return
  db.pages=[]
  db.modes={'LP-KR88':'code','LP-HK88':'code'}
  delete db.enabled
  const occupied=new Set(db.batches.flatMap(b=>b.codes.map(c=>c.code)))
  const add=(name,product,first)=>{
    const codes=Array.from({length:20},(_,i)=>{
      let code=i?randomCode():first
      while(occupied.has(code))code=randomCode()
      occupied.add(code)
      return {code,h:[],out:false}
    })
    db.batches.unshift({name,id:'RC-'+(+db.batches[0].id.slice(3)+1),product,codes,owner:1,cap:1,start:at-3600000,end:at+90*day})
  }
  add(['30 天礼遇','30-day reward'],'KR-M30','MX3HR8TV7KQP')
  add(['7 天礼遇','7-day reward'],'KR-P07','K7PXM2QWV9XT')
}
upgrade()
function save(){localStorage.setItem(key,JSON.stringify(db))}
save()
let page='lp', role=0, batchID='', lpID='LP-KR88', setting=liveMode(options[0]), modal='', toastTimer, activeCode, args={}, draft={}, pageNum=1, listNum=1, errorText=''
let customer='728601', entry='', payResult=null, busy=false, prior='list'
let creating=false,newLP=null,previewID='',chosenLP='',editorState=null
const profiles=()=>[t('运营主管','Operations lead'),t('营销运营','Marketing'),t('客服','Support')]
const users=['728601','728602','728603']
const allowed=()=>role?['KR']:['KR','HK']
const visible=()=>db.batches.filter(b=>!role||(role===1?b.owner===1:b.product.startsWith('KR')))
const batch=()=>visible().find(b=>b.id===batchID)
const lp=()=>[...options,...db.pages].find(x=>x.id===lpID)
const nameOf=b=>Array.isArray(b.name)?t(...b.name):b.name
const owner=b=>['Avery','Min','Chloe'][b.owner]
const last=c=>c.h.at(-1)
const num=(b,c)=>b.id+'-'+String(b.codes.indexOf(c)+1).padStart(5,'0')
const mask=c=>'••••-'+c.code.slice(-4)
const phase=b=>Date.now()>=b.end?'expired':b.pause?'paused':Date.now()<b.start?'soon':'live'
const status=(b,c)=>last(c)&&last(c).status!=='failed'?last(c).status:phase(b)
const done=c=>!!last(c)?.granted
const types=['live','soon','paused','expired']
const labels=()=>({live:t('进行中','Active'),soon:t('未开始','Scheduled'),paused:t('已暂停','Paused'),expired:t('已到期','Expired'),ready:t('可兑换','Available'),pending:t('处理中','Processing'),review:t('待复核','Under review'),done:t('已兑换','Redeemed'),cancelled:t('已撤销','Revoked'),failed:t('未发放','Not granted')})
const label=(k,isCode=false)=>labels()[isCode&&k==='live'?'ready':k]
const chip=(k,isCode=false)=>`<span class="chip ${k}">${label(k,isCode)}</span>`
const output=c=>c.out?t('已导出','Exported'):t('未导出','Not exported')
const why=k=>({waiting:t('等待入账','Awaiting grant'),conflict:t('订阅状态需核对','Check subscription status'),account:t('账号不符合发放条件','Account ineligible'),service:t('暂时无法查询，请稍后重试','Unable to check. Try again later.')})[k]||'—'
const reset=()=>({q:'',line:'',product:'',phase:'',out:''})
let list=reset(), detail=reset()
const f=()=>page==='detail'?detail:list
const opt=(val,k,v)=>`<option value="${esc(k)}" ${val===k?'selected':''}>${esc(v)}</option>`
const select=(id,val,opts,title,attr='')=>`<select id="${id}" aria-label="${esc(title)}" ${attr}>${opts.map(([v,s])=>opt(val,v,s)).join('')}</select>`
const field=(name,body)=>`<label><span>${name}</span>${body}</label>`
const inp=(id,val='',props='')=>`<input id="${id}" value="${esc(val)}" ${props}>`
const caption=(m,s)=>`<div class="stack">${m}<small>${s}</small></div>`
const pair=(m,s)=>`<div class="pair"><dt>${m}</dt><dd>${s}</dd></div>`
const headline=(title,tools='',sub='')=>`<div class="headline"><div><h1>${title}</h1>${sub}</div><div class="tools">${tools}</div></div>`
const brand=()=>`<div class="brand"><img src="favicon.svg" width="31" height="31" alt="">Dino AI</div>`
const lpName=x=>t(...x.name)+' · '+x.id+(x.lead?'':' · '+modeName(liveMode(x)))
function header(){
  const name=t('兑换码管理','Redemption codes')
  return `<header>${brand()}<nav>${button(ico('ticket')+name,'list',page!=='lp'?'current':'')}
    ${role===2?'':button(ico('lp')+t('落地页管理','Landing pages'),'lp',page==='lp'?'current':'')}</nav>
    <div class="account">${lang()}${select('role',String(role),profiles().map((r,i)=>[String(i),r]),t('账号角色','Account role'))}<b class="avatar">${['A','M','S'][role]}</b></div></header>`
}
const listData=()=>visible().filter(b=>(!list.line||b.product.startsWith(list.line))&&(!list.product||b.product===list.product)&&(!list.phase||phase(b)===list.phase)&&[...Array.isArray(b.name)?b.name:[b.name],b.id].join(' ').toLowerCase().includes(list.q.trim().toLowerCase()))
function items(b){
  return b.codes.filter((c,i)=>(!detail.phase||status(b,c)===detail.phase)&&(!detail.out||detail.out===(c.out?'yes':'no'))&&
    [b.id+'-'+String(i+1).padStart(5,'0'),...c.h.flatMap(a=>[a.no,role===1?'':a.who])].join(' ').toLowerCase().includes(detail.q.trim().toLowerCase()))
}
function filters(){
  const d=page==='detail', v=f(), ph=d?t(role===1?'码编号或业务号':'码编号、账号或业务号',role===1?'Code ID or reference':'Code ID, account or reference'):t('批次名称或编号','Batch name or ID')
  const choose=(id,title,opts)=>select(id,v[id],[['',title],...opts],title)
  return `<div class="filters">${d?'':choose('line',t('全部业务线','All Business Lines'),allowed().map(k=>[k,line(k)]))}
    <div class="search">${ico('search')}${inp('q',v.q,`type="search" autocomplete="off" placeholder="${ph}" aria-label="${ph}"`)}</div>
    ${d?'':choose('product',t('全部 SKU','All SKUs'),catalog.filter(s=>allowed().includes(s.id.slice(0,2))&&s.id.startsWith(v.line)).map(s=>[s.id,s.id+' · '+gift(s.id)]))}
    ${choose('phase',d?t('全部码状态','All code statuses'):t('全部批次状态','All batch statuses'),[...types,...d?['pending','review','done','cancelled']:[]].map(k=>[k,label(k,d)]))}
    ${d?choose('out',t('全部导出状态','All export statuses'),[['yes',output({out:true})],['no',output({})]]):''}
    ${button(ico('refresh')+t('重置','Reset'),'reset','plain')}</div>`
}
function grid(cols,rows,n,p){
  const steps=Math.max(1,Math.ceil(n/10))
  return `<div class="scroller"><table><thead><tr>${cols.map(s=>`<th>${s}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr>${r.map((s,i)=>`<td data-column="${esc(cols[i].split('<')[0])}">${s}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    ${n?'':`<div class="empty">${ico('search')}${t('没有匹配的记录','No matching records')}${button(t('清空筛选','Clear filters'),'reset','link')}</div>`}
    <footer>${t('共 '+count(n)+' 条',count(n)+' records')}<div class="tools">${button(ico('left'),'prev','square',`aria-label="${t('上一页','Previous page')}" ${p<=1?'disabled':''}`)}
    ${p} / ${steps} ${button(ico('right'),'next','square',`aria-label="${t('下一页','Next page')}" ${p>=steps?'disabled':''}`)}</div></footer>`
}
function progress(b){
  const n=b.codes.filter(done).length
  return `<div class="progress"><b>${count(n)}</b> / ${count(b.codes.length)}<progress value="${n}" max="${b.codes.length}"></progress></div>`
}
const formula=()=>button('ⓘ','formula','info',`aria-label="${t('口径','Definition')}" title="${t('口径','Definition')}"`)
function batchTable(){
  const data=listData()
  const cols=[t('批次名称','Batch'),t('业务线','Business Line'),t('指定 SKU','SKU'),t('有效期','Validity')+' · UTC+8',t('每人限兑','Per account'),t('已兑换数 / 生成数量','Redeemed / Generated')+formula(),t('批次状态','Status'),t('操作','Actions')]
  const rows=data.slice((listNum-1)*10,listNum*10).map(b=>[
    caption(button(esc(nameOf(b)),'detail:'+b.id,'name'),b.id),line(b.product.slice(0,2)),
    caption(gift(b.product),b.product),caption(stamp(b.start),stamp(b.end)),b.cap+t(' 次',''),
    progress(b),chip(phase(b)),`<div class="tools">${button(t('明细','Details'),'detail:'+b.id,'link')}${role!==2&&['live','soon'].includes(phase(b))?button(t('导出发放码','Export codes'),'issue:'+b.id,'link'):''}</div>`
  ])
  return grid(cols,rows,data.length,listNum)
}
function listView(){
  return headline(t('兑换码管理','Redemption codes'),role===2?'':button(ico('open')+t('打开兑换入口','Open redemption page'),'checkout')+button(ico('plus')+t('新建批次','New batch'),'new','primary'))+
    `<section>${filters()}<div id="table">${batchTable()}</div></section>`
}
function codeTable(){
  const b=batch(), data=items(b)
  const cols=[t('码编号 / 兑换码','Code ID / Code'),t('导出状态','Export'),t('码状态','Code status'),...role===1?[]:[t('领取账号','Recipient')],t('兑换时间','Redeemed')+' · UTC+8',t('落地页 ID','LP ID'),t('兑换业务号','Reference'),t('操作','Actions')]
  const rows=data.slice((pageNum-1)*10,pageNum*10).map(c=>{
    const a=last(c)
    return [caption(num(b,c),mask(c)),output(c),chip(status(b,c),true),...role===1?[]:[done(c)?a.who:'—'],done(c)?stamp(a.granted):'—',a?.lp||'—',a?.no||'—',button(t('查看记录','History'),'history:'+b.codes.indexOf(c),'link')]
  })
  return grid(cols,rows,data.length,pageNum)
}
function detailView(){
  const b=batch(), active=['live','soon'].includes(phase(b))
  const actions=(!role&&phase(b)!=='expired'?button(b.pause?t('恢复批次','Resume batch'):t('暂停批次','Pause batch'),'pause'):'')+
    (role!==2?button(ico('down')+t('导出兑换状态','Export statuses'),'report')+
    (active?(!role?button(t('补导已导出码','Re-export codes'),'reissue'):'')+button(ico('down')+t('导出发放码','Export codes'),'issue:'+b.id,'primary'):''):'')
  return (editorState?button(ico('left')+t('返回落地页配置','Back to page editor'),'lp','link backToLP'):'')+
    button(ico('left')+t('兑换码管理','Redemption codes'),'back','plain back')+
    headline(esc(nameOf(b))+' '+chip(phase(b)),actions)+
    `<section class="summary">${pair(t('批次编号','Batch ID'),b.id)}${pair(t('业务线','Business Line'),line(b.product.slice(0,2)))}${pair(t('指定 SKU','SKU'),b.product+' · '+gift(b.product))}
    ${pair(t('有效期','Validity')+' · UTC+8',stamp(b.start)+' – '+stamp(b.end))}${pair(t('每人限兑','Per account'),b.cap+t(' 次',''))}${pair(t('负责人','Owner'),owner(b))}${pair(t('已兑换数 / 生成数量','Redeemed / Generated')+formula(),progress(b))}</section>
    ${role===2?'':pagePicker(b)}
    <section>${filters()}<div id="table">${codeTable()}</div></section>`
}

const pageLine=x=>x.id.slice(3,5)
const modeName=mode=>mode==='code'?t('仅兑换码','Code only'):t('普通支付','Standard payment')
const pageChoices=()=>[...options,...db.pages].filter(x=>!x.channelOnly&&allowed().includes(pageLine(x)))
const codePages=k=>pageChoices().filter(x=>!x.lead&&codeOnly(x)&&(!k||pageLine(x)===k))
const lpSelect=(rows=pageChoices(),id='lpID',value=lpID)=>select(id,value,rows.map(x=>[x.id,lpName(x)]),t('落地页名称','Page'))
const batchChoices=x=>visible().filter(b=>b.product.startsWith(pageLine(x))&&phase(b)==='live'&&b.codes.some(c=>status(b,c)==='live'))
const skuLabel=id=>gift(id)+' · '+id
const currentPage=()=>creating?newLP:lp()
const isDirty=()=>creating||setting!==liveMode(lp())
function resumeEditor(){
  if(!editorState)return editPage(lpID)
  ;({lpID,setting,creating,newLP,previewID}=editorState)
  editorState=null
  nav('lp')
}
function editPage(id){
  editorState=null
  lpID=id; creating=false; newLP=null; setting=liveMode(lp()); previewID='';nav('lp')
}
const routes=k=>options.filter(x=>pageLine(x)===k&&!x.lead&&!x.example)
function startLP(k=allowed()[0]){
  editorState=null
  creating=true
  const sample=routes(k)[0]
  newLP={channel:sample.channel,type:sample.type,name:['',''],id:'LP-'+k+(100+db.pages.length)}
  setting='pay';previewID='';nav('lp')
}
function changeRoute(x){
  newLP.type=x.type;newLP.channel=x.channel
  previewID='';show()
}
function saveLP(){
  const x=currentPage()
  if(role===2||!allowed().includes(pageLine(x))||x.lead)return
  if(creating&&!x.name[0].trim())return fail(t('请填写落地页名称','Enter a page name.'))
  if(setting==='pay'&&!plan(x).length)return fail(t('当前渠道没有可售 SKU，请先配置渠道商品。','Add products to this channel before saving standard payment.'))
  if(!creating&&isDirty()&&modal!=='switchMode')return show('switchMode')
  if(creating)db.pages.unshift({...x,name:x.name.map(n=>n.trim())})
  db.modes[x.id]=setting
  save()
  editPage(x.id)
  toast(t('已保存','Saved')+' · '+modeName(setting))
}
function pageMeta(x){
  const k=pageLine(x),r=routes(k)
  const basic=creating?[
    field(t('业务线','Business Line'),select('newLine',k,allowed().map(key=>[key,line(key)]),t('业务线','Business Line'))),
    field(t('渠道类型','Channel type'),select('newType',x.type,[...new Set(r.map(y=>y.type))].map(v=>[v,v]),t('渠道类型','Channel type'))),
    field(t('渠道','Channel'),select('newChannel',x.channel,r.filter(y=>y.type===x.type).map(y=>[y.channel,y.channel]),t('渠道','Channel')))
  ]:[pair(t('业务线','Business Line'),line(k)),pair(t('渠道类型','Channel type'),x.type),pair(t('渠道','Channel'),x.channel)]
  return `<div class="facts">${basic.join('')}${pair(t('页面类型','Page type'),x.lead?t('获客落地页','Lead capture'):t('支付落地页','Checkout'))}${pair(t('页面样式','Page style'),k+'_SKIN_J')}</div>`
}
function modePicker(x){
  const choice=(value,icon,description)=>`<label class="option ${setting===value?'active':''}">
    <input type="radio" name="mode" value="${value}" ${setting===value?'checked':''}>
    <span>${ico(icon)}${modeName(value)}</span><small>${description}</small></label>`
  const goods=plan(x)
  return `<h3 id="ways">${t('支付方式','Payment method')}</h3>
    <div role="radiogroup" aria-labelledby="ways" class="two modes">
    ${choice('pay','card',t('按渠道商品报价，用户付款购买','Charge for the products offered by this channel.'))}
    ${choice('code','ticket',t('LP 不选 SKU，用户凭码免费领取','No LP SKU required. A code determines the free benefit.'))}</div>
    ${setting==='code'?`<div class="source">${ico('ticket')}<div><b>${t('权益由兑换码决定','The code determines the benefit')}</b>
      <p>${t('用户输入兑换码后，按所属批次的 SKU 发放。此页接受'+line(pageLine(x))+'业务线的有效码，无需绑定批次。','Look up the SKU from the code’s batch. This page accepts valid codes for the '+line(pageLine(x))+' Business Line. No batch binding is required.')}</p></div></div>`:
     `<h3>${t('渠道商品','Channel products')} · SKU</h3>${goods.length?`<div class="products">${goods.map(id=>`<div>${caption('<strong>'+gift(id)+'</strong>',id)}<b>${sku(id).price}</b></div>`).join('')}</div>`:
       `<p class="hint">${t('该渠道暂无可售 SKU，不能保存普通支付。请先配置渠道商品。','This channel has no products. Add products before saving standard payment.')}</p>`}
      <h3>${t('优惠配置','Promotions')}</h3><div class="meta">${pair(t('是否使用优惠','Promotions'),t('未使用优惠','Off'))}
      ${pair(t('全部用户适用','All users'),t('是','Yes'))}${pair(t('展示优惠码输入入口','Show promo code field'),t('否','No'))}</div>`}`
}
function preview(x){
  const code=setting==='code', rows=code?batchChoices(x):[], chosen=rows.find(b=>b.id===previewID)
  const sample=chosen?.codes.find(c=>status(chosen,c)==='live')
  const option=b=>button(`<span>${esc(nameOf(b))}</span><small>${b.id} · ${b.product}</small>`,'preview:'+b.id,'batchChoice',`aria-pressed="${b.id===previewID}"`)
  return `<section class="sidePreview"><div class="pheading"><h2>${t('用户端预览','Page preview')}</h2><small>${x.id}</small></div>
  ${code?`<div class="chooseBatch">
  <div class="pheading"><b>${t('按批次预览','Preview by batch')}</b>${button(t('清空预览','Clear preview'),'preview','link',!chosen?'disabled':'')}</div>
  ${rows.length?`<div class="batchChoices">${rows.map(option).join('')}</div>`:`<p>${t('暂无可预览的批次，仍可保存此页面。','No eligible batches yet. You can still save this page.')}</p>`}
  <small>${t('点选批次查看权益。仅预览脱敏码，不绑定批次，不占用兑换次数。','Choose a batch to preview its benefit. No batch is linked or code consumed.')}</small></div>`:''}
  <div class="previewStage ${code?'giftStage':''}"><div class="previewInner">
    ${code?`<div class="previewTitle">${ico('ticket')}${chosen?t('核对兑换信息','Review redemption'):t('兑换会员权益','Redeem membership')}</div>
    ${chosen?`<div class="mockField">${mask(sample)}</div>`:`<div class="emptyPreview">${ico('ticket')}${t('等待输入兑换码','Waiting for a code')}</div>`}
    ${chosen?benefitCard(chosen.product):`<p>${t('核对后将显示这枚码对应的会员档位和有效天数。','Check your code to see the membership tier and duration.')}</p>`}
    <div class="secure">${ico('lock')}${t('无需付款，不开启自动续费','No payment or auto-renewal')}</div>`:
    `<div class="previewTitle">${ico('card')}${t('确认支付','Checkout')}</div>${plan(x).length?priceRows(x)+pair(t('支付方式','Payment method'),t('银行卡','Card')):`<p>${t('暂无商品','No products yet')}</p>`}`}</div></div>
    ${code?`<div class="pfoot">${chosen?button(t('查看批次','View batch')+' '+chosen.id+ico('right'),'detail:'+chosen.id,'link'):button(ico('plus')+t('新建批次','New batch'),'new','link')}${button(t('兑换码管理','Redemption codes'),'list','plain')}</div>`:''}
    </section>`
}
function lpView(){
  const x=currentPage()
  const top=creating?'':lpSelect()+button(ico('plus')+t('新增支付落地页','New checkout page'),'addLP')+
    (x.lead?'':button(ico('open')+t('打开支付页','Open checkout'),'checkout','primary',isDirty()?'disabled':''))
  return headline(t('落地页管理','Landing pages'),top)+`<div class="layout">
    <section class="editor"><div class="pheading"><h2>${creating?t('新增支付落地页','New checkout page'):t('编辑落地页','Edit landing page')}</h2>
    ${x.lead?'':`<span class="chip ${isDirty()?'paused':'live'}">${isDirty()?t('未保存','Unsaved'):t('已保存','Saved')}</span>`}</div>
    ${pageMeta(x)}
    ${x.lead?'':modePicker(x)}
    <div class="meta bottom">${pair(t('落地页 ID','Landing page ID'),x.id)}${creating?field(t('落地页名称','Page name'),inp('lpName',x.name[0],`maxlength="40" placeholder="${t('填写页面名称','Enter a page name')}"`)):pair(t('落地页名称','Page name'),esc(t(...x.name)))}</div>
    <div role="alert" class="err">${!modal?errorText:''}</div>
    <footer>${button(creating||isDirty()?t('取消','Cancel'):t('返回','Back'),creating||isDirty()?'cancelPage':'list')}
    ${x.lead?'':button(creating?t('确认创建','Create page'):t('确认保存','Save changes'),'save','primary',!isDirty()||setting==='pay'&&!plan(x).length?'disabled':'')}</footer>
    </section>${x.lead?'':preview(x)}</div>`
}
const checkoutTitle=()=>codeOnly(lp())?t('兑换会员权益','Redeem membership'):t('确认支付','Checkout')
const benefitCard=id=>`<div class="benefitCard"><span>${ico('ticket')}</span><div>${caption('<strong>Dino AI '+gift(id)+'</strong>','SKU · '+id)}</div><b>${t('免费领取','Free')}</b></div>`
const priceRows=x=>`<div class="purchase">${plan(x).map(k=>`<div>${caption('<b>Dino AI '+gift(k)+'</b>',k)}<b>${sku(k).price}</b></div>`).join('')}</div>`
function checkout(){
  const x=lp(), code=codeOnly(x), a=payResult, state=a?.status
  const recent=recentAttempt()
  const result=state?`<div class="result"><div class="seal ${state}">${ico(state==='done'?'check':state==='failed'||state==='cancelled'?'close':'clock')}</div>
    <h1>${state==='done'?t('兑换成功','Redemption successful'):label(state)}</h1>
    <p>${({done:t('权益已入账。生效安排请查看会员中心。','Added to your account. See Membership for your schedule.'),
      pending:t('正在核对发放结果，请勿重复兑换。','Checking your grant. Please do not redeem again.'),
      review:t('请保留兑换业务号并联系客服。','Keep this reference and contact support.'),
      failed:t('当前账号不符合发放条件。本次未占用兑换码。','Account ineligible. Your code was released.'),
      cancelled:t('赠送已撤销，该码无法再次使用。','Grant revoked. This code cannot be used again.')})[state]}</p>
    ${pair(t('账号','Account'),a.who)}${pair(t('权益','Benefit'),skuLabel(a.product))}${pair(t('兑换业务号','Reference'),a.no)}
    ${['pending','review'].includes(state)?button(t('查询结果','Check status'),'customerQuery','primary wide'):''}
    ${button(code?t('兑换其他码','Redeem another code'):t('返回','Back'),'returnPay','wide')}</div>`:''
  return `<header class="payhead">${brand()}<div class="account">${lang()}${button(ico('left')+t('返回','Back'),'returnAdmin','plain')}</div></header>
    <main class="checkout"><section class="bill">${result||`<h1>${checkoutTitle()}</h1>
    <div class="holder">${t('当前账号','Account')} ${select('customer',customer,users.map(u=>[u,'ID '+u]),t('切换账号','Switch account'))}</div>
    ${recent?button(ico('clock')+t('最近一次兑换','Last redemption')+' · '+label(recent.status)+ico('right'),'recent','recent'):''}
    ${code?`<div class="entry">${field(t('输入兑换码','Enter redemption code'),inp('code',entry,'autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="32" placeholder="XXXX-XXXX-XXXX"'))}</div>
    <p class="muted">${t('核对后将显示这枚码对应的会员档位和有效天数。','Check your code to see the membership tier and duration.')}</p>`:
    priceRows(x)+pair(t('支付方式','Payment method'),t('银行卡','Credit or debit card'))}
    <div class="err" role="alert">${!modal?errorText:''}</div>
    ${code?button(t('核对兑换信息','Review redemption'),'review','primary wide'):button(t('查看付款明细','View payment details'),'price','primary wide')}
    <div class="secure">${ico('lock')} ${code?t('本次领取不扣款，不开启自动续费','No charge or automatic renewal'):t('核对商品与应付金额','Review your items and total')}</div>`}</section>
    <small class="origin">${esc(t(...x.name))} · ${x.id}</small></main>`
}


function pagePicker(b,dialogPicker=false){
  const k=b.product.slice(0,2), all=codePages(k)
  if(!all.some(x=>x.id===chosenLP))chosenLP=(all.find(x=>x.id===lpID)||all[0])?.id||''
  return `<div class="accessRow"><div>${caption('<strong>'+t('可用支付页','Eligible pages')+'</strong>',t('同一业务线 · 仅兑换码','Same Business Line · Code only'))}</div>
    ${all.length?`${lpSelect(all,dialogPicker?'exportLP':'chosenLP',chosenLP)}${button(ico('open')+t('打开支付页','Open checkout'),'goMatch')}`:
      `<span>${t('暂无可用页面，请先配置仅兑换码的支付页。','No available page. Configure a code-only checkout first.')}</span>${button(t('去配置','Configure'),'addLP:'+k,'link')}`}
    </div>`
}
function recentAttempt(){
  return db.batches.flatMap(b=>b.codes.flatMap(c=>c.h.filter(a=>a.who===customer&&a.lp===lpID).map(a=>({...a,product:b.product})))).sort((a,b)=>b.when-a.when)[0]
}
function dialog(title,body,buttons=''){
  return `<div class="veil"><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
  <div class="dtop"><h2 id="modalTitle">${title}</h2>${lang()}${button(ico('close'),'close','square',`aria-label="${t('关闭','Close')}"`)}</div>
  <div class="dbody">${body}<div class="err" role="alert">${errorText}</div></div>
  ${buttons?`<div class="dfoot">${buttons}</div>`:''}</section></div>`
}
const cancel=()=>button(t('取消','Cancel'),'close')
const confirmBtns=(txt,act,back='')=>(back||cancel())+button(txt,act,'primary')
function newBatch(){
  const d=draft
  return dialog(t('新建批次','New batch'),`<div class="form">
  ${field(t('业务线','Business Line'),select('d-line',d.line,allowed().map(k=>[k,line(k)]),t('业务线','Business Line')))}
  ${field(t('批次名称','Batch name'),inp('d-name',d.name,`maxlength="40" placeholder="${t('输入批次名称','Enter batch name')}"`))}
  ${field(t('指定 SKU','SKU'),select('d-product',d.product,[['',t('选择一个 SKU','Select one SKU')],...catalog.filter(s=>s.id.startsWith(d.line)).map(s=>[s.id,gift(s.id)+' · '+s.id])],'SKU'))}
  <div class="two">${field(t('开始时间','Start')+' · UTC+8',inp('d-start',d.start,'type="datetime-local"'))}
  ${field(t('结束时间','End')+' · UTC+8',inp('d-end',d.end,'type="datetime-local"'))}</div>
  <div class="two">${field(t('生成数量','Codes to generate'),inp('d-n',d.n,'type="number" min="1" max="10000"'))}
  ${field(t('每人限兑','Per account'),inp('d-cap',d.cap,'type="number" min="1" max="10000"'))}</div>
  <small>${t('一码一次。同一账号在本批次所有适用页面累计限次。','Single-use codes. The account limit applies across all eligible pages in this batch.')}</small></div>`,
  confirmBtns(t('下一步','Continue'),'checkNew'))
}
function historyView(b,c){
  const rows=c.h.slice().reverse()
  const a=last(c)
  return dialog(t('兑换记录','Redemption history'),`<div class="holder">${num(b,c)} · ${mask(c)} ${chip(status(b,c),true)}</div>
  ${pair(t('发放批次','Batch'),esc(nameOf(b))+' · '+b.id)}
  ${pair(t('指定 SKU','SKU'),skuLabel(b.product))}
  ${rows.length?rows.map(r=>`<div class="history">${pair(t('兑换业务号','Reference'),r.no)}
  ${role===1?'':pair(t('受理账号','Account'),r.who)}${pair(t('申请时间','Requested'),stamp(r.when))}
  ${pair(t('落地页 ID / 渠道','LP ID / Channel'),r.lp+' / '+r.channel)}${pair(t('结果','Result'),chip(r.status))}
  ${r.reason?pair(t('原因','Reason'),why(r.reason)):''}${r.granted?pair(t('兑换时间','Redeemed'),stamp(r.granted)):''}
  ${r.revoked?pair(t('撤销时间','Revoked'),stamp(r.revoked)):''}
  ${pair(t('最近核对时间','Last checked'),stamp(r.checked))}</div>`).join('')+'<small>UTC+8</small>':`<p>${t('暂无兑换申请','No redemption requests yet')}</p>`}`,
  role!==1&&['pending','review'].includes(a?.status)?button(ico('refresh')+t('查询结果','Check status'),'query','primary'):'')
}
const scopeCodes=b=>page==='detail'?items(b):b.codes
const issueCandidates=b=>scopeCodes(b).filter(c=>['soon','live'].includes(status(b,c))&&c.out===!!args.again)
function popup(){
  const b=batch(),d=draft
  switch(modal){
    case 'pick':{
      const rows=codePages(list.line)
      if(!rows.length)return dialog(t('打开兑换入口','Open redemption page'),t('未找到可访问的仅兑换码支付页。','No accessible code-only page.'),cancel()+button(t('去配置','Configure'),'addLP:'+list.line,'primary'))
      if(!rows.some(x=>x.id===chosenLP))chosenLP=rows[0].id
      return dialog(t('打开兑换入口','Open redemption page'),field(t('落地页名称','Page'),lpSelect(rows,'chosenLP',chosenLP))+pair(t('权益来源','Benefit source'),t('兑换码所属批次','Batch linked to the code')),confirmBtns(t('打开支付页','Open checkout'),'visit'))
    }
    case 'switchMode':return dialog(t('确认切换支付方式','Change payment method'),pair(t('落地页','Page'),lpID)+pair(t('支付方式','Payment method'),modeName(liveMode(lp()))+' → '+modeName(setting))+
      `<p>${setting==='code'?t('保存后，原链接将停止新购买，清除本页商品和优惠配置，改为凭码领取。渠道商品库保持不变。','New purchases will stop at this URL. Page products and promotions will be removed. The channel catalog is unchanged.'):t('保存后，原链接不再接受新兑换，将按当前渠道商品报价。原批次和已受理的申请不受影响。','This URL will stop accepting new codes and show current channel prices. Batches and accepted requests are unaffected.')}</p>`,
      confirmBtns(t('确认切换','Confirm change'),'applyMode'))
    case 'new':return newBatch()
    case 'checkNew':return dialog(t('确认生成','Confirm batch'),
      pair(t('批次名称','Batch'),esc(d.name))+pair(t('指定 SKU','SKU'),line(d.line)+' · '+d.product+' · '+gift(d.product))+
      pair(t('有效期','Validity')+' · UTC+8',d.start.replace('T',' ')+' – '+d.end.replace('T',' '))+
      pair(t('生成数量','Quantity'),count(+d.n))+pair(t('每人限兑','Per account'),+d.cap)+
      `<p class="hint">${t('生成后无法修改商品、数量、有效期或每人限次。','The SKU, quantity, dates and limit cannot be changed after generation.')}</p>`,
      confirmBtns(t('确认生成','Generate codes'),'generate',button(t('返回修改','Edit'),'editDraft')))
    case 'history':return historyView(b,b.codes[activeCode])
    case 'pause':return dialog(b.pause?t('恢复批次','Resume batch'):t('暂停批次','Pause batch'),
      `<b>${esc(nameOf(b))}</b><p>${b.pause?t('未到期的码将按原有效期恢复。','Codes will follow their original validity window.'):t('暂停后停止新兑换和发放导出，已受理申请继续处理，已到账权益保留。','New redemptions and code exports will stop. Existing requests and grants are unaffected.')}</p>${field(t('操作原因','Reason'),inp('reason',args.reason,'maxlength="120"'))}`,
      confirmBtns(b.pause?t('确认恢复','Resume'):t('确认暂停','Pause'),'setPause'))
    case 'issue':{
      const n=issueCandidates(b).length
      return dialog(args.again?t('补导已导出码','Re-export codes'):t('导出发放码','Export codes'),
        pair(t('批次','Batch'),esc(nameOf(b)))+pair(t('权益','Benefit'),b.product+' · '+gift(b.product))+
        pair(t('符合条件','Eligible codes'),count(n))+
        (n?`<div class="form">${field(t('导出数量','Quantity'),inp('qty',args.qty,`type="number" min="1" max="${n}"`))}
        ${args.again?field(t('补导原因','Reason for re-export'),inp('reason',args.reason,'maxlength="120"')):''}</div>
        <p class="hint">${args.again?t('补导原码，请勿重复发放。','These are existing codes. Avoid duplicate distribution.'):t('仅导出未导出的码。','Only codes not yet exported are included.')}
        ${t('文件含明码，请妥善保管。导出不代表用户已收到或兑换。','Keep this file private. Export does not confirm delivery or redemption.')}</p>`:
        `<p>${t('当前范围内没有符合条件的码。','No eligible codes in the current selection.')}</p>`),
        n?confirmBtns(ico('down')+t('下载 .xls','Download .xls'),'download'):button(t('关闭','Close'),'close'))
    }
    case 'receipt':return dialog(t('已生成发放表','Codes exported'),`<p>${count(args.total)} ${t('枚兑换码已导出。请将页面地址和兑换码分别交付。','codes exported. Share the page URL and code separately.')}</p>
    ${pair(t('指定 SKU','SKU'),skuLabel(b.product))}
    <small>${t('本次首码','First code')} · ${args.number}</small><div class="sample"><b>${args.first}</b>${button(ico('copy')+t('复制','Copy'),'copy')}</div>${pagePicker(b,true)}`,
    button(t('完成','Done'),'close','primary'))
    case 'price':return dialog(t('付款明细','Payment details'),plan(lp()).map(id=>pair(gift(id),sku(id).price)).join('')+pair(t('支付方式','Payment method'),t('银行卡','Credit or debit card')),button(t('返回支付页','Back to checkout'),'close','primary'))
    case 'review':return dialog(t('确认兑换','Confirm redemption'),benefitCard(args.product)+pair(t('领取账号','Recipient'),'ID '+customer)+pair(t('兑换码','Redemption code'),mask(args.c))+`<p class="hint">${t('确认后绑定此账号，无法转给他人。','This benefit will be bound to this account. It cannot be transferred.')}</p>`,confirmBtns(t('确认兑换','Confirm redemption'),'redeem',button(t('更换兑换码','Change code'),'changeCode')))
    case 'formula':return dialog(t('兑换进度 · 口径','Redemption progress'),`<p>${t('已兑换数 / 生成数量。按本批次截至当前的码编号去重。已兑换数含已入账后撤销的码，不含处理和复核中的码。生成数量为全部已生成码数，数量为 0 时不绘制进度。','Redeemed ÷ generated. Count distinct code IDs in the batch to date. Redeemed includes grants later revoked and excludes pending requests and reviews. Generated includes every code created. No bar appears if none were generated.')}</p>`)
    default:return ''
  }
}

function draw(){
  document.documentElement.lang=en?'en':'zh-CN'
  document.title=(page==='pay'?checkoutTitle():page==='lp'?t('落地页管理','Landing pages'):t('兑换码管理','Redemption codes'))+' · Dino AI'
  document.body.classList.toggle('pay',page==='pay')
  document.body.classList.toggle('open',!!modal)
  const main=page==='pay'?checkout():header()+'<main>'+(page==='list'?listView():page==='detail'?detailView():lpView())+'</main>'
  root.innerHTML=(modal?'<div inert>'+main+'</div>'+popup():main)
  if(modal) $('.dialog button.sel')?.focus({preventScroll:true})
}
function toast(s){
  clearTimeout(toastTimer)
  const el=$('#notice')
  el.textContent=s
  el.hidden=false
  toastTimer=setTimeout(()=>el.hidden=true,2900)
}
function fail(s){
  errorText=s
  const el=$(modal?'.dialog .err':'.err')
  if(el)el.textContent=s
  else toast(s)
  return false
}
function show(m=''){errorText='';modal=m;draw()}
function nav(p){
  if(page==='lp'&&(p==='list'||p==='detail')&&role!==2){
    editorState={lpID,setting,creating,newLP,previewID}
  }
  page=p
  show()
  window.scrollTo(0,0)
}
function rerows(){
  if(page==='list')listNum=1
  else pageNum=1
  $('#table').innerHTML=page==='list'?batchTable():codeTable()
}
const validInt=(s,n)=>Number.isInteger(+s)&&+s>0&&+s<=n
function validDraft(){
  let d=draft
  if(!d.name.trim())return fail(t('请填写批次名称','Enter a batch name.'))
  if(!sku(d.product)||!d.product.startsWith(d.line))return fail(t('请选择指定 SKU','Select a SKU.'))
  if(!d.start||!d.end||!(parse(d.end)>Math.max(parse(d.start),Date.now())))return fail(t('结束时间须晚于开始和当前时间','End time must be later than both the start and now.'))
  if(!validInt(d.n,10000))return fail(t('生成数量须为 1 至 10,000 的整数','Enter a whole number from 1 to 10,000.'))
  if(!validInt(d.cap,+d.n))return fail(t('每人限兑须为正整数，且不能超过生成数量','Use a positive whole number no greater than the batch size.'))
  return true
}
function createBatch(){
  const d=draft, seen=new Set(db.batches.flatMap(b=>b.codes.map(c=>c.code)))
  const id='RC-'+(Number(db.batches[0].id.slice(3))+1)
  const codes=Array.from({length:+d.n},()=>{
    let code=randomCode()
    while(seen.has(code))code=randomCode()
    seen.add(code)
    return {code,h:[],out:false}
  })
  db.batches.unshift({id,owner:role,name:d.name.trim(),product:d.product,start:parse(d.start),end:parse(d.end),cap:+d.cap,pause:false,codes})
  save()
  list=reset();listNum=1;openBatch(id)
  toast(t('已生成 ','Generated ')+count(+d.n)+t(' 枚兑换码',' codes'))
}
function openBatch(id){
  chosenLP=''; batchID=id; detail=reset();pageNum=1;nav('detail')
}
function workbook(rows,name){
  if(!window.XLSX)return fail(t('文件生成失败，请重试','Export failed. Try again.'))
  const book=XLSX.utils.book_new()
  const sheet=XLSX.utils.aoa_to_sheet(rows.map(r=>r.map(v=>String(v??''))))
  sheet['!cols']=rows[0].map((s,i)=>({wch:Math.min(56,Math.max(18,...rows.slice(0,6).map(r=>String(r[i]??'').length*1.6)))}))
  XLSX.utils.book_append_sheet(book,sheet,'Dino')
  const blob=new Blob([XLSX.write(book,{bookType:'biff8',type:'array'})],{type:'application/vnd.ms-excel'})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download=name+'.xls'
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  return true
}
function exportCodes(b){
  const eligible=issueCandidates(b)
  if(!validInt(args.qty,eligible.length))return fail(t('请填写范围内的整数','Choose a valid whole number.'))
  if(args.again&&!args.reason.trim())return fail(t('请填写补导原因','Enter a reason.'))
  const codes=eligible.slice(0,+args.qty)
  const head=t(['批次编号','批次名称','业务线','SKU ID','权益','码编号','兑换码明文','开始时间 UTC+8','结束时间 UTC+8','每人限兑'],['Batch ID','Batch','Business Line','SKU ID','Benefit','Code ID','Redemption code','Start UTC+8','End UTC+8','Per account'])
  const rows=codes.map(c=>[b.id,nameOf(b),line(b.product.slice(0,2)),b.product,gift(b.product),num(b,c),splitCode(c.code),stamp(b.start),stamp(b.end),b.cap])
  if(!workbook([head,...rows],b.id+'-codes'))return
  codes.forEach(c=>c.out=true)
  b.files??=[]
  b.files.push({at:Date.now(),role,reason:args.reason,ids:rows.map(r=>r[5])})
  save()
  args={first:rows[0][6],number:rows[0][5],total:rows.length}
  show('receipt')
}
function report(b){
  const rows=items(b)
  if(!rows.length)return toast(t('没有可导出的记录','No records to export.'))
  const head=t(['批次编号','业务线','SKU ID','码编号','脱敏码','导出状态','码状态','领取账号','兑换时间 UTC+8','落地页 ID','渠道','兑换业务号','最近申请结果','最近核对时间 UTC+8'],
    ['Batch ID','Business Line','SKU ID','Code ID','Masked code','Export','Code status','Recipient','Redeemed UTC+8','LP ID','Channel','Reference','Last result','Last checked UTC+8'])
  const data=rows.map(c=>{
    const a=last(c)
    return [b.id,line(b.product.slice(0,2)),b.product,num(b,c),mask(c),output(c),label(status(b,c),true),done(c)?a.who:'',done(c)?stamp(a.granted):'',a?.lp,a?.channel,a?.no,a?label(a.status):'',a?stamp(a.checked):'']
  })
  if(role===1)[head,...data].forEach(r=>r.splice(7,1))
  if(workbook([head,...data],b.id+'-status'))toast(t('已导出兑换状态','Statuses exported'))
}
function openPay(id=lpID){
  const target=pageChoices().find(x=>x.id===id&&!x.lead)
  if(!target||role===2)return
  if(page!=='lp'&&!codeOnly(target))return
  lpID=id;prior=page;entry='';payResult=null;args={};nav('pay')
}
function verify(submit){
  if(page!=='pay'||!codeOnly(lp()))return
  const code=norm(entry)
  if(!/^[A-Z0-9]{12}$/.test(code))return fail(t('请输入 12 位字母或数字','Enter 12 letters or digits.'))
  const b=db.batches.find(row=>row.codes.some(c=>c.code===code))
  const c=b?.codes.find(o=>o.code===code)
  const invalid=t('兑换码不可用，请核对兑换码和领取页面。','Code unavailable. Check the code and landing page.')
  if(!b||!sku(b.product)||b.product.slice(0,2)!==pageLine(lp()))return fail(invalid)
  const a=last(c)
  if(a&&a.status!=='failed'){
    if(a.who!==customer)return fail(invalid)
    payResult={...a,product:b.product};entry='';show();return
  }
  if(phase(b)!=='live')return fail(({soon:t('尚未开始，可兑换时间为 ','Available from ')+local(b.start),expired:t('兑换码已到期','This code has expired.'),paused:t('兑换已暂停，请联系发放方。','Redemption paused. Contact the distributor.')})[phase(b)])
  const used=b.codes.filter(o=>last(o)?.who===customer&&last(o).status!=='failed').length
  if(used>=b.cap)return fail(t('本批次已达到每人限兑次数。','You have reached the limit for this batch.'))
  if(!submit){args={c,product:b.product,batch:b.id,lp:lpID,who:customer};show('review');return}
  if(args.c.code!==code||args.product!==b.product||args.batch!==b.id||args.lp!==lpID||args.who!==customer)return fail(invalid)
  const now=Date.now(), state=customer==='728602'?'pending':customer==='728603'?'failed':'done'
  const r={who:customer,lp:lpID,channel:lp().channel,product:b.product,batch:b.id,mode:'code',no:'RD-'+(++db.seq),
    when:now,checked:now,granted:state==='done'?now:null,status:state,reason:({pending:'waiting',failed:'account'})[state]}
  c.h.push(r)
  save();payResult=r;entry='';show()
}
function check(a){
  if(a.status==='pending'){
    a.status='done';a.granted=Date.now();a.reason=''
  }
  a.checked=Date.now();save()
  toast(t('最近核对时间 ','Last checked ')+stamp(a.checked)+' UTC+8')
}
function move(n){
  if(page==='detail')pageNum+=n
  else listNum+=n
  draw()
}
root.addEventListener('input',e=>{
  const el=e.target, id=el.id
  if(id==='q'){f().q=el.value;rerows();return}
  if(id==='code')entry=el.value
  if(id==='lpName')newLP.name=[el.value,el.value]
  if(id.startsWith('d-'))draft[id.slice(2)]=el.value
  if(['reason','qty'].includes(id))args[id]=el.value
  if(errorText){errorText='';document.querySelectorAll('.err').forEach(n=>n.textContent='')}
})
root.addEventListener('change',e=>{
  const {id,value}=e.target
  if(id==='role'){
    role=+value; editorState=null;page='list';list=reset();listNum=1;lpID=options[0].id;setting=liveMode(lp());creating=false;chosenLP=previewID='';batchID='';nav('list')
    return
  }
  if(id==='lpID')return editPage(value)
  if(id==='chosenLP'||id==='exportLP'){chosenLP=value;return}
  if(e.target.name==='mode'){setting=value;previewID='';show();return}
  if(id==='newLine'){
    const name=newLP.name,mode=setting
    startLP(value);newLP.name=name;setting=mode;draw();return
  }
  if(id==='newType'||id==='newChannel')return changeRoute(routes(pageLine(newLP)).find(x=>x[id==='newType'?'type':'channel']===value))
  if(id==='customer'){customer=value;entry='';payResult=null;show();return}
  if(id.startsWith('d-')){
    draft[id.slice(2)]=value
    if(id==='d-line'){draft.product='';draw()}
    return
  }
  if(['line','product','phase','out'].includes(id)){
    f()[id]=value
    if(id==='line')f().product=''
    if(page==='list')listNum=1
    else pageNum=1
    draw()
  }
})
function run(action){
  const [act,id]=action.split(':')
  const b=batch()
  switch(act){
    case 'zh':case 'en':{
      const old=en;en=act==='en'
      if(old!==en){localStorage.setItem(key+'.lang',act);$('#notice').hidden=true;translateError();draw()}
      break
    }
    case 'list':case 'back':nav('list');break
    case 'detail':openBatch(id);break
    case 'lp':if(page!=='lp')resumeEditor();break
    case 'addLP':startLP(id||allowed()[0]);break
    case 'cancelPage':editPage(lpID);break
    case 'preview':previewID=id||'';draw();break
    case 'save':case 'applyMode':saveLP();break
    case 'checkout':
      if(page==='list'){chosenLP=lpID;show('pick');break}
      if(isDirty())return toast(t('请先保存变更','Save your changes first.'))
      openPay();break
    case 'visit':openPay(chosenLP);break
    case 'goMatch':if(codePages(b.product.slice(0,2)).some(x=>x.id===chosenLP))openPay(chosenLP);break
    case 'returnAdmin':entry='';payResult=null;setting=liveMode(lp());args={};nav(prior);break
    case 'reset':
      if(page==='list'){list=reset();listNum=1}else{detail=reset();pageNum=1}
      draw();break
    case 'prev':move(-1);break
    case 'next':move(1);break
    case 'close':args={};show();break
    case 'new':{
      const now=Date.now()
      draft={line:page==='lp'?pageLine(currentPage()):list.line||allowed()[0],name:'',product:'',n:100,cap:1,start:stamp(now).replace(' ','T'),end:stamp(now+30*day).replace(' ','T')}
      show('new');break
    }
    case 'checkNew':if(validDraft())show('checkNew');break
    case 'editDraft':show('new');break
    case 'generate':if(modal==='checkNew'&&validDraft())createBatch();break
    case 'pause':args={reason:''};show('pause');break
    case 'setPause':
      if(!args.reason.trim())return fail(t('请填写操作原因','Enter a reason.'))
      if(phase(b)==='expired')return fail(t('批次已到期','Batch expired.'))
      b.pause=!b.pause;b.reason=args.reason;save();pageNum=1;show();break
    case 'history':activeCode=+id;show('history');break
    case 'query':check(last(b.codes[activeCode]));pageNum=1;draw();break
    case 'issue':case 'reissue':
      if(id)batchID=id
      args={again:act==='reissue',reason:''}
      args.qty=issueCandidates(batch()).length;show('issue');break
    case 'download':if(modal==='issue')exportCodes(b);break
    case 'copy':
      if(!navigator.clipboard)return toast(t('请选中兑换码手动复制','Select the code and copy it manually.'))
      navigator.clipboard.writeText(args.first).then(()=>toast(t('已复制','Copied'))).catch(()=>toast(t('请选中兑换码手动复制','Select the code and copy it manually.')))
      break
    case 'report':report(b);break
    case 'formula':case 'price':show(act);break
    case 'changeCode':entry='';args={};show();$('#code')?.focus();break
    case 'review':verify(false);break
    case 'redeem':if(modal==='review')verify(true);break
    case 'recent':payResult=recentAttempt();entry='';show();break
    case 'customerQuery':{
      const r=db.batches.flatMap(o=>o.codes.flatMap(c=>c.h)).find(a=>a.no===payResult.no&&a.who===customer)
      if(r){check(r);payResult={...r,product:payResult.product};draw()}
      break
    }
    case 'returnPay':entry='';payResult=null;show();$('#code')?.focus();break
  }
}
function translateError(){
  if(!errorText)return
  errorText=''
  if(page==='lp'&&creating&&!modal&&!newLP.name[0].trim())errorText=t('请填写落地页名称','Enter a page name.')
  else if(['new','checkNew'].includes(modal))validDraft()
  else if(page==='pay'&&codeOnly(lp())&&!modal)verify(false)
  else if(modal==='pause')errorText=t('请填写操作原因','Enter a reason.')
  else if(modal==='issue')errorText=validInt(args.qty,issueCandidates(batch()).length)?t('请填写补导原因','Enter a reason.'):t('请填写范围内的整数','Choose a valid whole number.')
}
root.addEventListener('click',ev=>{
  const action=ev.target.closest('[data-act]')?.dataset.act
  if(!action||busy)return
  busy=true
  try{run(action)}catch(err){
    db=JSON.parse(localStorage.getItem(key)||'null')||db
    fail(t('操作未完成，请刷新后重试。','Action failed. Refresh and retry.'))
    console.error(err)
  }finally{busy=false}
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&modal){args={};show()}
  if(e.key==='Enter'&&e.target.id==='code'&&!modal)verify(false)
})
window.addEventListener('storage',e=>{
  if(e.key!==key||!e.newValue)return
  db=JSON.parse(e.newValue)
  if(page==='pay'&&payResult){
    const old=db.batches.flatMap(o=>o.codes.flatMap(c=>c.h)).find(a=>a.no===payResult.no&&a.who===customer)
    if(old)payResult={...old,product:payResult.product}
  }
  if(page==='pay'){entry='';args={}}
  creating=false;previewID='';editorState=null
  pageNum=listNum=1;setting=liveMode(lp())
  show();toast(t('数据已更新，请重新核对','Data updated. Check again.'))
})
draw()

})()
