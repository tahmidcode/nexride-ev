import React,{useEffect,useState,createContext,useContext} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,Link,NavLink,useParams,useNavigate} from 'react-router-dom'
import './index.css'

const api=async(r,body)=>{const res=await fetch('/api/index.php?r='+r,body?{method:'POST',headers:{'Content-Type':'application/json','X-Requested-With':'fetch'},body:JSON.stringify(body)}:{});const d=await res.json().catch(()=>({error:'Server unavailable. Try again.'}));if(!res.ok)throw d;return d}
const inr=n=>'₹'+Number(n).toLocaleString('en-IN')
const todayISO=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
const Ctx=createContext()
const useStore=(k)=>{const[v,set]=useState(()=>{try{return JSON.parse(localStorage[k])}catch{return[]}});useEffect(()=>{localStorage[k]=JSON.stringify(v)},[v]);return[v,set]}
const toggle=(a,id,max=99)=>a.includes(id)?a.filter(x=>x!==id):a.length<max?[...a,id]:a

function Form({fields,submit,label}){
 const[v,setV]=useState({}),[err,setErr]=useState({}),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false)
 const rules={email:[/^\S+@\S+\.\S+$/,'Enter a valid email'],mobile:[/^[6-9]\d{9}$/,'Enter a 10-digit Indian mobile number'],pin:[/^[1-9]\d{5}$/,'Enter a 6-digit PIN code'],password:[/^(?=.*[A-Za-z])(?=.*\d).{8,}$/,'Use 8+ characters with letters and numbers']}
 const send=async e=>{e.preventDefault();const x={};fields.forEach(([n])=>{const s=(v[n]||'').trim();if(!s)x[n]='Required';else if(rules[n]&&!rules[n][0].test(s))x[n]=rules[n][1]});setErr(x);setMsg('');if(Object.keys(x).length)return
  setBusy(true);try{setMsg(await submit(v))}catch(d){setErr(d.errors||{});setMsg(d.error||'Check the highlighted fields.')}setBusy(false)}
 return <form noValidate onSubmit={send} className="grid gap-3 max-w-lg">{fields.map(([n,l,t='text'])=><label key={n} className="text-sm text-muted">{l}<input className={'field text-white mt-1 '+(err[n]?'!border-red-400':'')} type={t} min={t==='date'?todayISO():undefined} value={v[n]||''} onChange={e=>setV({...v,[n]:e.target.value})}/>{err[n]&&<span className="text-red-400">{err[n]}</span>}</label>)}<button className="btn" disabled={busy}>{busy?'Please wait…':label}</button>{msg&&<p role="status">{msg}</p>}</form>
}
const contact=[['name','Full name'],['email','Email','email'],['mobile','Mobile number','tel']]
const Page=({title,children})=><section className="mx-auto max-w-6xl p-4 py-8"><h1 className="mb-6 text-3xl font-extrabold italic">{title}</h1>{children}</section>

function Card({p}){const{cart,setCart,wish,setWish,cmp,setCmp}=useContext(Ctx)
 return <article className="card"><Link to={'/bike/'+p.id}><img loading="lazy" src={p.image} alt={p.name} className="aspect-[8/5] w-full rounded-xl object-cover"/><h3 className="mt-3 font-extrabold">{p.name}</h3></Link><p className="text-xl font-extrabold">{inr(p.price)} <s className="text-sm text-muted">{inr(p.mrp)}</s></p><p className="my-2 text-sm text-muted">{p.range_km} km range, {p.top_speed} km/h, {p.battery} kWh</p>
 <div className="flex flex-wrap gap-2 text-sm"><button className="btn" disabled={+p.stock<1} onClick={()=>setCart([...new Set([...cart,p.id])])}>{+p.stock<1?'Sold out':cart.includes(p.id)?'In cart':'Add to cart'}</button><button className="ghost" onClick={()=>setWish(toggle(wish,p.id))}>{wish.includes(p.id)?'♥ Saved':'♡ Save'}</button><button className="ghost" onClick={()=>setCmp(toggle(cmp,p.id,3))}>{cmp.includes(p.id)?'Comparing':'Compare'}</button></div></article>}
const Grid=({list})=><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map(p=><Card key={p.id} p={p}/>)}</div>

function Home(){const{bikes}=useContext(Ctx)
 return <><section className="relative flex min-h-[32rem] items-end md:items-center"><img src="/img/hero.jpg" alt="Green electric motorcycle in a night city" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ink via-ink/60 to-transparent"/><div className="relative mx-auto w-full max-w-6xl p-5"><h1 className="text-5xl md:text-7xl font-extrabold italic">THE FUTURE IS<br/><span className="text-lime">ELECTRIC.</span></h1><p className="my-4 text-xl">Move Beyond Limits.</p><Link className="btn mr-3" to="/shop">Explore bikes</Link><Link className="ghost" to="/test-ride">Book a test ride</Link></div></section>
 <Page title="Our premium collection"><Grid list={bikes.slice(0,4)}/></Page><Page title="Why choose NEXRIDE?"><div className="grid gap-6 md:grid-cols-4">{[['Eco friendly','No tailpipe emissions.'],['Battery tech','Compare capacity and range for every model.'],['Test first','Ride before you decide.'],['Support','Reach us for service and questions.']].map(([a,b])=><div key={a} className="border-l-2 border-lime pl-3"><b>{a}</b><p className="text-muted">{b}</p></div>)}</div></Page></>}

function Shop(){const{bikes}=useContext(Ctx);const[q,setQ]=useState(''),[cat,setCat]=useState(''),[max,setMax]=useState(200000),[sort,setSort]=useState('new')
 const list=bikes.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())&&(!cat||p.category===cat)&&+p.price<=max).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:b.id-a.id)
 return <Page title="Electric bikes"><div className="mb-5 grid gap-3 md:grid-cols-4"><input className="field" aria-label="Search" placeholder="Search bikes" value={q} onChange={e=>setQ(e.target.value)}/><select className="field" aria-label="Category" value={cat} onChange={e=>setCat(e.target.value)}><option value="">All types</option><option>Motorcycle</option><option>Scooter</option></select><label className="text-sm">Up to {inr(max)}<input type="range" className="w-full accent-lime" min="60000" max="200000" step="5000" value={max} onChange={e=>setMax(+e.target.value)}/></label><select className="field" aria-label="Sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>{list.length?<Grid list={list}/>:<p>No bikes match. Widen the price or clear the search.</p>}</Page>}

const specs=[['price','Price (₹)'],['battery','Battery (kWh)'],['range_km','Claimed range (km)'],['top_speed','Top speed (km/h)'],['motor_kw','Motor (kW)'],['charge_hours','Charging (hours)'],['warranty_years','Warranty (years)']]
const Table=({list})=><div className="overflow-x-auto"><table className="w-full text-left"><tbody><tr><th/>{list.map(p=><th key={p.id} className="p-2">{p.name}</th>)}</tr>{specs.map(([k,l])=><tr key={k} className={'border-t border-line '+(new Set(list.map(p=>p[k])).size>1?'text-lime':'')}><th className="p-2 text-muted">{l}</th>{list.map(p=><td key={p.id} className="p-2">{p[k]}</td>)}</tr>)}</tbody></table></div>
function Bike(){const{bikes,cart,setCart}=useContext(Ctx);const{id}=useParams(),go=useNavigate();const p=bikes.find(b=>b.id==id);if(!p)return <Page title="Bike not found"/>
 const add=()=>setCart([...new Set([...cart,p.id])])
 return <Page title={p.name}><img src={p.image} alt={p.name} className="w-full max-w-2xl rounded-2xl"/><p className="my-4 text-muted">{p.description}</p><Table list={[p]}/><p className="my-3 text-sm text-muted">Demonstration figures, not independently verified.</p><div className="sticky bottom-16 md:bottom-2 flex gap-2 bg-ink py-3"><button className="btn" disabled={+p.stock<1} onClick={add}>Add to cart</button><button className="ghost" disabled={+p.stock<1} onClick={()=>{add();go('/cart')}}>Buy now</button><Link className="ghost" to="/test-ride">Test ride</Link></div></Page>}
const Pick=({k,title})=>{const c=useContext(Ctx);const list=c.bikes.filter(p=>c[k].includes(p.id));return <Page title={title}>{!list.length?<Link className="btn" to="/shop">Choose bikes</Link>:<>{k==='cmp'&&<Table list={list}/>}<div className="mt-4"><Grid list={list}/></div></>}</Page>}

function Cart(){const{bikes,cart,setCart}=useContext(Ctx);const items=bikes.filter(p=>cart.includes(p.id))
 const[done,setDone]=useState('')
 if(done)return <Page title="Order placed">{done}</Page>
 if(!items.length)return <Page title="Your cart is empty"><Link className="btn" to="/shop">Explore bikes</Link></Page>
 return <Page title="Cart and checkout">{items.map(p=><div key={p.id} className="card mb-2 flex justify-between"><span>{p.name}, {inr(p.price)}</span><button className="text-red-400" onClick={()=>setCart(cart.filter(x=>x!==p.id))}>Remove</button></div>)}<p className="my-4 text-xl font-extrabold">Total {inr(items.reduce((s,p)=>s+ +p.price,0))}</p><Form label="Place order" fields={[...contact,['address','Complete address'],['city','City'],['state','State'],['pin','PIN code']]} submit={async v=>{const d=await api('order',{...v,items:items.map(p=>p.id)});setDone(`Order #${d.id} is awaiting payment. No money has been taken; our team will contact you.`);setCart([])}}/></Page>}

function Account(){const[u,setU]=useState(null),[orders,setO]=useState([]),[reg,setReg]=useState(false)
 const load=()=>api('me').then(d=>{setU(d.user);setO(d.orders)}).catch(()=>{});useEffect(()=>{load()},[])
 if(u)return <Page title={'Hello, '+u.name}>{orders.map(o=><p key={o.id} className="card mb-2">#{o.id} {inr(o.total)}: {o.status}</p>)}{!orders.length&&<p>No orders yet.</p>}<button className="ghost" onClick={async()=>{await api('logout',{});setU(null)}}>Log out</button></Page>
 return <Page title={reg?'Create account':'Log in'}><Form key={String(reg)} label={reg?'Create account':'Log in'} fields={[...(reg?[['name','Full name']]:[]),['email','Email','email'],['password','Password','password']]} submit={async v=>{await api(reg?'register':'login',v);load();return''}}/><button className="mt-3 text-lime" onClick={()=>setReg(!reg)}>{reg?'I have an account':'Create an account'}</button></Page>}

function App(){const[bikes,setB]=useState(null),[fail,setF]=useState('');const[cart,setCart]=useStore('cart'),[wish,setWish]=useStore('wish'),[cmp,setCmp]=useStore('cmp')
 useEffect(()=>{api('products').then(setB).catch(e=>setF(e.error||'Could not load bikes.'))},[])
 const nav=[['/','Home'],['/shop','Explore'],['/compare','Compare'],['/wishlist','Wishlist'],['/account','Account']]
 const links=nav.map(([to,l])=><NavLink end key={to} to={to} className={({isActive})=>isActive?'text-lime':''}>{l}</NavLink>)
 return <Ctx.Provider value={{bikes,cart,setCart,wish,setWish,cmp,setCmp}}><header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ink/90 p-4 backdrop-blur"><Link to="/" className="font-extrabold italic">NEXRIDE <span className="text-lime">EV</span></Link><nav className="hidden md:flex gap-6">{links}<NavLink to="/contact">Contact</NavLink></nav><Link to="/cart">Cart ({cart.length})</Link></header>
 <main className="min-h-screen pb-20">{fail?<Page title={fail}/>:!bikes?<div className="grid gap-4 p-4 md:grid-cols-4">{[1,2,3,4].map(i=><div key={i} className="h-64 animate-pulse rounded-2xl bg-panel"/>)}</div>:<Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/bike/:id" element={<Bike/>}/><Route path="/compare" element={<Pick k="cmp" title="Compare up to three"/>}/><Route path="/wishlist" element={<Pick k="wish" title="Wishlist"/>}/><Route path="/cart" element={<Cart/>}/><Route path="/account" element={<Account/>}/>
 <Route path="/test-ride" element={<Page title="Book a test ride"><Form label="Book test ride" fields={[...contact,['bike','Preferred bike'],['date','Preferred date','date'],['time','Preferred time','time'],['city','City']]} submit={async v=>{await api('booking',v);return'Request received. We will confirm your slot.'}}/></Page>}/>
 <Route path="/contact" element={<Page title="Contact us"><Form label="Send message" fields={[...contact,['message','Message']]} submit={async v=>{await api('contact',v);return'Message sent.'}}/></Page>}/><Route path="*" element={<Page title="Page not found"/>}/></Routes>}</main>
 <footer className="border-t border-line p-6 pb-24 md:pb-6 text-sm text-muted">© {new Date().getFullYear()} NEXRIDE EV. <Link to="/contact">Contact</Link></footer>
 <nav className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-line bg-panel p-4 text-xs md:hidden" style={{paddingBottom:'calc(1rem + env(safe-area-inset-bottom))'}}>{links}</nav></Ctx.Provider>}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
