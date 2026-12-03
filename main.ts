import*as f from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',DB=Date.UTC(1899,11,30),TR=Math.trunc;
let VS,FM,CF,GR,T,p,ED;
const E=c=>({e:c}),v0=E('VALUE!'),d0=E('DIV/0!'),n0=E('NUM!'),r0=E('REF!'),a0=E('N/A');
function tn(v){if(typeof v=='number')return v;if(v==null||typeof v=='boolean')return+v;if(v?.e)return v;let s=v.trim(),q=s.endsWith('%');if(q)s=s.slice(0,-1).trim();let n=+s;return s&&n==n?q?n/100:n:v0}
function tt(v){if(v?.e)return v;return typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)}
function TB(v){if(typeof v=='boolean')return v;if(typeof v=='number')return!!v;if(v==null)return false;if(v?.e)return v;let s=v.trim().toLowerCase();return{true:true,false:false}[s]??v0}
function ty(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cp(a,b){a??=[0,'',false][ty(b)];b??=[0,'',false][ty(a)];let x=ty(a),y=ty(b);if(x!=y)return x-y;x==1&&(a=a.toLowerCase(),b=b.toLowerCase());return(a>b)-(a<b)}
function A(o,a,b){let x=tn(a),y=tn(b);if(x?.e)return x;if(y?.e)return y;if(o=='/'&&!y)return d0;if(o=='^'&&!x)return y?y<0?d0:0:n0;let r=eval('x'+(o=='^'?'**':o)+'y');return isFinite(r)?r:n0}
function J(a,b,o){if(a?.e)return a;if(b?.e)return b;if(a?.l||b?.l)return v0;let k=cp(a,b);return eval('k'+(o=='<>'?'!=':o=='='?'==':o)+'0')}
function N(a,b){let x=tt(a),y=tt(b);return x?.e?x:y?.e?y:x+y}
const H=a=>{let x=tn(a);return x?.e?x:x/100}
function XP(a,b){let u=a.charCodeAt()-64,w=b.charCodeAt()-64,x=+a.slice(1),y=+b.slice(1),o=[];if(u>w)[u,w]=[w,u];if(x>y)[x,y]=[y,x];for(let r=x;r<=y;r++)for(let c=u;c<=w;c++)o.push(String.fromCharCode(64+c)+r);return{l:o,w:w-u+1,h:y-x+1}}
function C(r){return r in VS?VS[r]:r in FM?VS[r]=CF[r]():void 0}
function RC(a){return a?.l?{...a,c:a.l}:v0}
function LK(v,L,t){let f=-1;for(let i=0;i<L.length;i++){let x=L[i];if(x==null||x?.e||ty(x)!=ty(v))continue;let k=cp(x,v);if(!t){if(!k)return i}else{if(t>0?k>0:k<0)break;f=i}}return f}
function S(m,A){let L=[];for(let a of A){let cs=a?.l||0;if(cs)for(let r of cs)L.push([C(r),1]);else L.push([a,0])}
let s=0,n=0,mn=1/0,mx=-1/0,o='',z;for(let[v,f]of L){if(v?.e){if(m=='CN')continue;return v}if(m=='CN'){if(typeof v=='number')n++;else if(!f&&(typeof v=='boolean'||typeof v=='string'&&!tn(v)?.e))n++;continue}if(m=='CC'){o+=tt(v);continue}if(f){if(typeof v=='number'){s+=v;n++;mn=v<mn?v:mn;mx=v>mx?v:mx}}else{z=tn(v);if(z?.e)return z;s+=z;n++;mn=z<mn?z:mn;mx=z>mx?z:mx}}
if(m=='CC')return o;if(m=='CN')return n;if(m=='SU')return isFinite(s)?s||0:n0;if(m=='AV'){if(!n)return d0;let r=s/n;return isFinite(r)?r||0:n0}return n?(m=='MN'?mn:mx):0}
function K(v,a,c,...q){if(v?.e)return v;if(v==null)return a0;if(v?.l)return v0;let g=RC(a);if(g?.e)return g;c=tn(c);if(c?.e)return c;c=TR(c);let ap=q.length?TB(q[0]):true;if(ap?.e)return ap;
if(c<1||c>g.w)return c<1?v0:r0;let j=LK(v,g.c.filter((_,i)=>!(i%g.w)).map(C),ap?1:0);if(j<0)return a0;return C(g.c[j*g.w+c-1])}
function X(a,...b){let g=RC(a);if(g?.e)return g;let r=tn(b[0]);if(r?.e)return r;r=TR(r);let w=1;if(b.length>1){w=tn(b[1]);if(w?.e)return w;w=TR(w)}else if(g.h==1&&g.w>1){w=r;r=1}
if(r<1||w<1||r>g.h||w>g.w)return r<1||w<1?v0:r0;return C(g.c[(r-1)*g.w+w-1])}
function M(v,a,...t){if(v?.e)return v;if(v==null)return a0;if(v?.l)return v0;let g=RC(a);if(g?.e)return g;if((t=t.length?tn(t[0]):1)?.e)return t;t=Math.sign(TR(t));
if(g.h>1&&g.w>1)return a0;let j=LK(v,g.c.map(C),t);if(j<0)return a0;return j+1}
function L(m,s,...n){let x=tt(s);if(x?.e)return x;let z=tn(n[0]??1);if(z?.e)return z;z=TR(z);if(z<0)return v0;return m?x.slice(0,z):z?x.slice(-z):''}
function Y(s){let x=tt(s);return x?.e?x:x.length}
function D(y,m,d){y=tn(y);if(y?.e)return y;m=tn(m);if(m?.e)return m;d=tn(d);if(d?.e)return d;y=TR(y);m=TR(m);d=TR(d);let s=(new Date(0).setUTCFullYear(y,m-1,d)-DB)/864e5;return s>=61&&s<=2958465?s:n0}
function B(m,s){let z=tn(s);if(z?.e)return z;z=TR(z);if(z<61||z>2958465)return n0;let d=new Date(DB+z*864e5);return m=='M'?d.getUTCMonth()+1:d['getUTC'+(m=='Y'?'FullYear':'Date')]()}
Object.assign(globalThis,{E,C,XP,A,J,N,H,S,K,X,M,L,Y,D,B,TB});
function TZ(s){let t=[];for(let m of s.match(/"([^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]\w*|\d+\.?\d*|\.\d+|<=|>=|<>|[^\s]/g)||[]){let c=m[0];if(c=='"'){t.push(JSON.stringify(m.slice(1,-1).replace(/""/g,'"')));continue}m=m.toUpperCase();t.push(/^\$?[A-Za-z]\$?\d+$/.test(m)?`C('${m.replace(/\$/g,'')}')`:m=='TRUE'?'true':m=='FALSE'?'false':m==+m?''+ +m:m)}return t}
function PS(t){T=t;p=0;ED=[];return P(0)}
function P(b){let l=U();while(T[p]){let o=T[p],w={60:1,61:1,62:1,38:2,43:3,45:3,42:4,47:4,94:5}[o.charCodeAt(0)];if(!w||w<b)break;p++;let r=P(w+1);l=o=='&'?`N(${l},${r})`:w==1?`J(${l},${r},'${o}')`:`A('${o}',${l},${r})`}return l}
function U(){if('-+'.includes(T[p])){let o=T[p++];return o=='-'?`A('-',0,${U()})`:U()}let x=R();for(;T[p]=='%';p++)x=`H(${x})`;return x}
function R(){let t=T[p++];
if(!/^[A-Z(]/.test(t))return t;
if(t[0]=='('){let x=P(0);p++;return`(${x})`}
if(t.startsWith('C(')){let q=t.slice(3,-2);if(T[p]==':'&&T[p+1]&&T[p+1].startsWith('C(')){let r=T[p+1].slice(3,-2);p+=2;ED.push(...XP(q,r).l);return`XP('${q}','${r}')`}ED.push(q);return t}
if(T[p]=='('){p++;let a=[];while(T[p]&&T[p]!=')'){a.push(P(0));if(T[p]!=',')break;p++}p++;return CL(t,a)}return`E('NAME?')`}
function CL(f,a){if(f=='IF')return`((t=TB(${a[0]})),t.e?t:t?${a[1]}:${a[2]||'false'})`;
if(f=='LEFT'||f=='RIGHT')return`L(${f[0]=='L'?1:0},${a.join(',')})`;
if(f=='YEAR'||f=='MONTH'||f=='DAY')return`B('${f[0]}',${a.join(',')})`;
let z={SUM:['SU',-1],AVERAGE:['AV',-1],MIN:['MN',-1],MAX:['MX',-1],COUNT:['CN',-1],CONCAT:['CC',-1],VLOOKUP:['K',1],INDEX:['X',0],MATCH:['M',1],LEN:['Y'],DATE:['D']}[f];if(!z)return`E('NAME?')`;
a=a.map((x,i)=>(z[1]<0||z[1]==i)&&x[0]=='C'?`XP('${x.slice(3,-2)}','${x.slice(3,-2)}')`:x);
let j=a.join(',');return z[1]<0?`S('${z[0]}',[${j}])`:`${z[0]}(${j})`}
function ON(r){let s=[...GR[r]],v=new Set(s);while(s.length){let x=s.pop();if(x==r)return true;for(let y of GR[x]||[])!v.has(y)&&v.add(y)&&s.push(y)}return false}
function FV(v){return v==null?0:typeof v=='number'?v:typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':'#'+v.e}
for(let d of f.readdirSync(I)){let W=f.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n');VS={},FM={},CF={};let F=[];
for(let l of W){let[r,s]=l.split('\t');if(s==null)continue;
if(s[0]=='=')FM[r]=s.slice(1),F.push(r);else VS[r]=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
GR={};for(let r of F){try{CF[r]=new Function('return '+PS(TZ(FM[r])))}catch{CF[r]=()=>v0}GR[r]=ED}
for(let r of F.filter(ON))VS[r]=E('CIRC!');
for(let r of F)try{C(r)}catch{VS[r]=v0}
f.mkdirSync(O+'/'+d,{recursive:true});
f.writeFileSync(O+'/'+d+'/values.txt',F.map(r=>r+'\t'+FV(VS[r])+'\n').join(''))}
