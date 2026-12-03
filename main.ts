import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',DB=Date.UTC(1899,11,30),TR=Math.trunc;
let VS,FM,CF,GR,T,p,ED;
const E=c=>({e:c}),v0=E('VALUE!'),d0=E('DIV/0!'),n0=E('NUM!'),r0=E('REF!'),a0=E('N/A'),m0=E('NAME?'),c0=E('CIRC!');
const Q=v=>v&&v.g||v&&v.r;
function tn(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===undefined)return 0;if(v&&v.e)return v;let s=v.trim(),q=0;if(s.endsWith('%')){q=1;s=s.slice(0,-1).trim()}if(!s||/[^0-9.eE+-]/.test(s))return v0;let n=Number(s);return isNaN(n)?v0:q?n/100:n}
function tt(v){if(v&&v.e)return v;if(typeof v=='string')return v;if(v===undefined)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+Number(v.toPrecision(15))}
function tb(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===undefined)return false;if(v&&v.e)return v;let s=v.trim().toLowerCase();if(s=='true')return true;if(s=='false')return false;return v0}
function ty(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cp(a,b){if(a===undefined)a=ty(b)==0?0:ty(b)==1?'':false;if(b===undefined)b=ty(a)==0?0:ty(a)==1?'':false;let x=ty(a),y=ty(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function AR(o,a,b){if(a&&a.e)return a;if(b&&b.e)return b;let x=tn(a);if(x&&x.e)return x;let y=tn(b);if(y&&y.e)return y;let r;if(o=='+')r=x+y;else if(o=='-')r=x-y;else if(o=='*')r=x*y;else if(o=='/'){if(y==0)return d0;r=x/y}else{if(x==0&&y==0)return n0;if(x==0&&y<0)return d0;r=x**y}if(!isFinite(r))return n0;return r==0?0:r}
function CQ(a,b,o){if(a&&a.e)return a;if(b&&b.e)return b;if(Q(a)||Q(b))return v0;let k=cp(a,b);return o=='='?k==0:o=='<>'?k!=0:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0}
function AN(a,b){let x=tt(a);if(x&&x.e)return x;let y=tt(b);if(y&&y.e)return y;return x+y}
function PC(a){if(a&&a.e)return a;let x=tn(a);if(x&&x.e)return x;return x/100}
function XP(a,b){let u=a.charCodeAt(0)-64,w=b.charCodeAt(0)-64,x=+a.slice(1),y=+b.slice(1),o=[];if(u>w)[u,w]=[w,u];if(x>y)[x,y]=[y,x];for(let r=x;r<=y;r++)for(let c=u;c<=w;c++)o.push(String.fromCharCode(64+c)+r);return o}
function C(r){if(r in VS)return VS[r];if(r in FM)return EC(r);return undefined}
function G(a,b){let x=XP(a,b);return{g:x,w:Math.abs(a.charCodeAt(0)-b.charCodeAt(0))+1,h:Math.abs(+a.slice(1)-+b.slice(1))+1}}
function EC(r){let v=CF[r]();VS[r]=v;return v}
function RC(a){if(a&&a.g)return{c:a.g,w:a.w,h:a.h};if(a&&a.r)return{c:[a.r],w:1,h:1};return null}
function LK(v,L,t){let f=-1;for(let i=0;i<L.length;i++){let x=L[i];if(x===undefined||x&&x.e||ty(x)!=ty(v))continue;let k=cp(x,v);if(t==0){if(k==0)return i}else if(t==1){if(k>0)break;f=i}else{if(k<0)break;f=i}}return f}
function AG(m,A){let L=[];for(let a of A){let cs=a&&a.g?a.g:a&&a.r?[a.r]:null;if(cs)for(let r of cs)L.push([C(r),1]);else L.push([a,0])}
let s=0,n=0,mn=1/0,mx=-1/0,o='',v,z;for(let w of L){v=w[0];if(v&&v.e){if(m=='CN')continue;return v}if(m=='CN'){if(typeof v=='number')n++;else if(!w[1]&&(typeof v=='boolean'||typeof v=='string'&&!(tn(v)&&tn(v).e)))n++;continue}if(m=='CC'){o+=tt(v);continue}if(w[1]){if(typeof v=='number'){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v}}else{z=tn(v);if(z&&z.e)return z;s+=z;n++;if(z<mn)mn=z;if(z>mx)mx=z}}
if(m=='CC')return o;if(m=='CN')return n;if(m=='SU'){if(!isFinite(s))return n0;return s==0?0:s}if(m=='AV'){if(!n)return d0;let r=s/n;if(!isFinite(r))return n0;return r==0?0:r}return m=='MN'?(n?mn:0):(n?mx:0)}
function VK(v,a,c,...q){if(v&&v.e)return v;if(v===undefined)return a0;if(Q(v))return v0;let g=RC(a);if(!g)return v0;c=tn(c);if(c&&c.e)return c;c=TR(c);let ap=q.length?tb(q[0]):true;if(ap&&ap.e)return ap;
if(c<1)return v0;if(c>g.w)return r0;let j=LK(v,g.c.filter((_,i)=>!(i%g.w)).map(C),ap?1:0);if(j<0)return a0;return C(g.c[j*g.w+c-1])}
function IX(a,...b){let g=RC(a);if(!g)return v0;let r,w;if(b.length<2){r=tn(b[0]);if(r&&r.e)return r;r=TR(r);if(g.h==1&&g.w>1){w=r;r=1}else w=1}else{r=tn(b[0]);if(r&&r.e)return r;r=TR(r);w=tn(b[1]);if(w&&w.e)return w;w=TR(w)}
if(r<1||w<1)return v0;if(r>g.h||w>g.w)return r0;return C(g.c[(r-1)*g.w+w-1])}
function MH(v,a,...t){if(v&&v.e)return v;if(v===undefined)return a0;if(Q(v))return v0;let g=RC(a);if(!g)return v0;if(t.length){t=tn(t[0]);if(t&&t.e)return t;t=Math.sign(TR(t))}else t=1;
if(g.h>1&&g.w>1)return a0;let j=LK(v,g.c.map(C),t);if(j<0)return a0;return j+1}
function LT(m,s,...n){if(s&&s.e)return s;let x=tt(s);if(x&&x.e)return x;let z=n.length?tn(n[0]):1;if(z&&z.e)return z;z=TR(z);if(z<0)return v0;return m?x.slice(0,z):z?x.slice(-z):''}
function LN(s){let x=LT(1,s,1/0);return x&&x.e?x:x.length}
function DT(y,m,d){y=tn(y);if(y&&y.e)return y;m=tn(m);if(m&&m.e)return m;d=tn(d);if(d&&d.e)return d;y=TR(y);m=TR(m);d=TR(d);if(y<1900||y>9999)return n0;let t=new Date(0);t.setUTCFullYear(y,m-1,d);let s=Math.round((t-DB)/864e5);if(!(s>=61&&s<=2958465))return n0;return s}
function YM(m,s){if(s&&s.e)return s;let z=tn(s);if(z&&z.e)return z;z=TR(z);if(z<61||z>2958465)return n0;let d=new Date(DB+z*864e5);return m=='Y'?d.getUTCFullYear():m=='M'?d.getUTCMonth()+1:d.getUTCDate()}
Object.assign(globalThis,{E,C,G,AR,CQ,AN,PC,AG,VK,IX,MH,LT,LN,DT,YM,TB:tb});
function TZ(s){let t=[];for(let m of s.match(/"([^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]\w*|\d+\.?\d*|\.\d+|<=|>=|<>|[^\s]/g)||[]){let c=m[0];t.push(c=='"'?JSON.stringify(m.slice(1,-1).replace(/""/g,'"')):/^\$?[A-Za-z]\$?\d+$/.test(m)?`C('${m.toUpperCase().replace(/\$/g,'')}')`:/^[A-Za-z]/.test(m)?(m=m.toUpperCase())=='TRUE'?'true':m=='FALSE'?'false':m:/^[0-9.]/.test(m)?''+(+m):m)}return t}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function PS(t){T=t;p=0;ED=[];return P(0)}
function P(b){let l=U();while(p<T.length){let o=T[p],w=BP[o];if(w===undefined||w<b)break;p++;let r=P(w+1);l=o=='&'?`AN(${l},${r})`:BP[o]==1?`CQ(${l},${r},'${o}')`:`AR('${o}',${l},${r})`}return l}
function U(){if(T[p]=='-'||T[p]=='+'){let o=T[p++];return o=='-'?`AR('-',0,${U()})`:U()}let x=R();while(T[p]=='%'){p++;x=`PC(${x})`}return x}
function R(){let t=T[p++];
if(!/^[A-Z(]/.test(t))return t;
if(t[0]=='('){p++;let x=P(0);p++;return`(${x})`}
if(t.startsWith('C(')){if(T[p]==':'&&T[p+1]&&T[p+1].startsWith('C(')){let q=t.slice(3,-2),r=T[p+1].slice(3,-2);p+=2;ED.push(...XP(q,r));return`G('${q}','${r}')`}ED.push(t.slice(3,-2));return t}
if(T[p]=='('){p++;let a=[];if(T[p]!=')')for(;;){a.push(P(0));if(T[p]==','){p++;continue}break}p++;return CL(t,a)}return`E('NAME?')`}
function CL(f,a){if(f=='IF')return`((t=TB(${a[0]})),t&&t.e?t:t?${a[1]}:${a[2]||'false'})`;
if(f=='LEFT'||f=='RIGHT')return`LT(${f=='LEFT'?1:0},${a.join(',')})`;
if(f=='YEAR'||f=='MONTH'||f=='DAY')return`YM('${f[0]}',${a.join(',')})`;
let z={SUM:['SU',-1],AVERAGE:['AV',-1],MIN:['MN',-1],MAX:['MX',-1],COUNT:['CN',-1],CONCAT:['CC',-1],VLOOKUP:['VK',1],INDEX:['IX',0],MATCH:['MH',1],LEN:['LN'],DATE:['DT']}[f];if(!z)return`E('NAME?')`;
a=a.map((x,i)=>(z[1]<0||z[1]==i)&&x.startsWith('C(')?`({r:${x.slice(3)}})`:x);
return z[1]<0?`AG('${z[0]}',[${a.join(',')}])`:`${z[0]}(${a.join(',')})`}
function ON(r){let s=[...GR[r]],v=new Set(s);while(s.length){let x=s.pop();if(x==r)return true;for(let y of GR[x]||[])if(!v.has(y)){v.add(y);s.push(y)}}return false}
function FV(v){return v===undefined?'0':typeof v=='number'?String(v):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':'#'+v.e}
for(const d of readdirSync(I).sort()){let W=readFileSync(join(I,d,'workbook.txt'),'utf8').split('\n');VS={};FM={};CF={};let F=[];
for(let l of W){let t=l.indexOf('\t');if(t<0)continue;let r=l.slice(0,t),s=l.slice(t+1);
if(s[0]=='='){FM[r]=s.slice(1);F.push(r)}else VS[r]=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
GR={};for(let r of F){try{CF[r]=new Function('let t;return '+PS(TZ(FM[r])))}catch(e){CF[r]=()=>v0}GR[r]=ED||[]}
for(let r of F.filter(ON))VS[r]=c0;
for(let r of F){if(!(r in VS))try{EC(r)}catch(e){VS[r]=v0}}
mkdirSync(join(O,d),{recursive:true});
writeFileSync(join(O,d,'values.txt'),F.map(r=>r+'\t'+FV(VS[r])+'\n').join(''))}
