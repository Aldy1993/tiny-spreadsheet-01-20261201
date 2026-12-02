import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[_D,_V,_R,_N,_A,_U,_C]='#DIV/0!|#VALUE!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|').map(c=>({e:c}));
const X=v=>v&&typeof v.e==='string';
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const CL=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const RF=s=>{s=s.replaceAll('$','');const q=s.split(':'),a=CL(q[0]),b=q[1]?CL(q[1]):a;return q[1]?['g',a[0],a[1],b[0],b[1]]:['r',a[0],a[1]]};
const EP=Date.UTC(1899,11,30);
const AR={IF:33,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
let m,u;
function PS(src){
const T=[],R=/\s*(?:(\d+(?:\.\d+)?)|"([^"]*)"|(\$?[A-Z]\$?[1-9][0-9]{0,2}(?::\$?[A-Z]\$?[1-9][0-9]{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[+\-*/^&=<>()%,]))/gy;
let m2;while(m2=R.exec(src)){if(m2[1]!==undefined)T.push(['n',+m2[1]]);else if(m2[2]!==undefined)T.push(['s',m2[2]]);else if(m2[3]!==undefined)T.push(['r',m2[3]]);else if(m2[4]!==undefined)T.push(['w',m2[4]]);else T.push([m2[5]])}
let p=0;
const O=v=>T[p]&&T[p][0]===v;
const Z=v=>{if(!O(v))throw 0;p++};
const P=()=>{const t=T[p++];if(!t)throw 0;
if(t[0]==='n'||t[0]==='s')return['l',t[1]];
if(t[0]==='r')return RF(t[1]);
if(t[0]==='w'){if(O('(')){p++;const A=[];while(!O(')')){A.push(C());if(!O(','))break;p++}Z(')');return['f',t[1],A]}if(t[1]==='TRUE')return['l',true];if(t[1]==='FALSE')return['l',false];return['l',_N]}
if(t[0]==='('){const x=C();Z(')');return x}
throw 0};
const U=()=>{if(O('-')||O('+')){const o=T[p++][0];return['u',o,U()]}return P()};
const Y=()=>{let a=U();while(O('%')){p++;a=['u','%',a]}return a};
const B=(N,A)=>()=>{let a=N();while(T[p]&&A.includes(T[p][0])){const o=T[p++][0];a=['b',o,a,N()]}return a};
let C=Y;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])C=B(C,o);
const t=C();return t}
function SH(text){
const at=[],F=[];
for(const line of text.split('\n')){if(!line)continue;
const t=line.indexOf('\t'),rf=line.slice(0,t),ct=line.slice(t+1),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=ct[0]==='=';
const x={rf,c,r,f,t:ct.slice(1),a:f?PS(ct.slice(1)):null,v:f?undefined:CT(ct)};at[r*32+c]=x;if(f)F.push(x)}
const RR=/\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?(?![A-Za-z0-9_.(])/g,DP=new Map();
for(const x of F){const o=new Set();for(const mm of x.t.matchAll(RR)){const a=CL(mm[1]+mm[2]),b=mm[3]?CL(mm[3]+mm[4]):a;for(const g of F)if(g.c>=a[0]&&g.c<=b[0]&&g.r>=a[1]&&g.r<=b[1])o.add(g)}DP.set(x,[...o])}
const SK=[];
const D2=x=>{x.s=1;SK.push(x);for(const y of DP.get(x)){if(!y.s)D2(y);else if(y.s===1)for(const z of SK.slice(SK.indexOf(y)))z.i=1}SK.pop();x.s=2};
for(const x of F)if(!x.s)D2(x);
const VL=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.i)return _C;if(x.v===undefined)x.v=EV(x.a)??0;return x.v};
const TN=v=>typeof v==='number'?v:v===null?0:X(v)?v:typeof v==='boolean'?(v?1:0):(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:_V;
const TT=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
const TB=v=>typeof v==='boolean'?v:X(v)?v:v===null?false:typeof v==='number'?v!==0:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:_V;
const RK=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const OD=(a,b)=>{a===null&&(a=typeof b==='number'?0:typeof b==='string'?'':false);b===null&&(b=typeof a==='number'?0:typeof a==='string'?'':false);const x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const RC=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const C2=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(VL(c,r));return o};
const NS=A=>{const o=[];for(const a of A){const q=RC(a);if(q){for(const v of C2(q)){if(X(v))return v;if(typeof v==='number')o.push(v)}}else{const v=TN(EV(a));if(X(v))return v;o.push(v)}}return o};
const LK=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||X(x)||RK(x)!==RK(v))continue;const o=OD(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const J=(A,i)=>{const v=TN(EV(A[i]));return X(v)?v:Math.trunc(v)};
const FN=x=>Number.isFinite(x)?x:_U;
const N4=(A,f)=>{const x=NS(A);return X(x)?x:f(x)};
function SD(A,L){const t=TT(EV(A[0]));if(X(t))return t;const n=A.length>1?J(A,1):1;if(X(n))return n;if(n<0)return _V;return L?t.slice(0,n):n===0?'':t.slice(-n)}
function PT(A,k){let n=TN(EV(A[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return _U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const G={
SUM(A){return N4(A,x=>FN(x.reduce((a,b)=>a+b,0)))},
AVERAGE(A){return N4(A,x=>x.length?FN(x.reduce((a,b)=>a+b,0)/x.length):_D)},
MIN(A){return N4(A,x=>x.length?Math.min(...x):0)},
MAX(A){return N4(A,x=>x.length?Math.max(...x):0)},
COUNT(A){let n=0;for(const a of A){const q=RC(a);if(q){for(const v of C2(q))if(typeof v==='number')n++;continue}const v=EV(a);n+=typeof v==='number'?1:typeof v==='boolean'||(typeof v==='string'&&!X(TN(v)))?1:0}return n},
IF(A){const c=TB(EV(A[0]));return X(c)?c:c?EV(A[1]):EV(A[2])},
VLOOKUP(A){const v=EV(A[0]);if(X(v))return v;if(v===null)return _A;const q=RC(A[1]);if(!q)return _V;const c=J(A,2);if(X(c))return c;const p=A.length===4?TB(EV(A[3])):true;if(X(p))return p;if(c<1)return _V;if(c>q[2]-q[0]+1)return _R;const k=LK(v,C2([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return _A;return VL(q[0]+c-1,q[1]+k)},
INDEX(A){const q=RC(A[0]);if(!q)return _V;let r=J(A,1);if(X(r))return r;let c=1;if(A.length===3){c=J(A,2);if(X(c))return c}if(r<1||c<1)return _V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return _R;return VL(q[0]+c-1,q[1]+r-1)},
MATCH(A){const v=EV(A[0]);if(X(v))return v;if(v===null)return _A;const q=RC(A[1]);if(!q)return _V;let t=1;if(A.length===3){t=J(A,2);if(X(t))return t}if(q[1]!==q[3]&&q[0]!==q[2])return _A;const k=LK(v,C2(q),t);return k<0?_A:k+1},
CONCAT(A){let s='';for(const a of A){const q=RC(a);for(const v of q?C2(q):[EV(a)]){const t=TT(v);if(X(t))return t;s+=t}}return s},
LEFT(A){return SD(A,true)},RIGHT(A){return SD(A,false)},
LEN(A){const t=TT(EV(A[0]));return X(t)?t:t.length},
DATE(A){const p=[];for(let i=0;i<3;i++){const x=J(A,i);if(X(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return _U;const s=Math.round((Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5);return s<61||s>2958465?_U:s},
YEAR(A){return PT(A,0)},MONTH(A){return PT(A,1)},DAY(A){return PT(A,2)}};
function EV(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return VL(n[1],n[2]);
if(k==='g')return _V;
if(k==='u'){if(n[1]==='+')return EV(n[2]);const x=TN(EV(n[2]));return X(x)?x:n[1]==='-'?(x===0?0:-x):x/100}
if(k==='f'){const f=G[n[1]];if(f===undefined)return _N;const a=AR[n[1]];if(a&&(n[2].length<(a/10|0)||n[2].length>a%10))return _V;return f(n[2])}
const op=n[1],a=EV(n[2]),b=EV(n[3]);
if(op==='&'){const s=TT(a);if(X(s))return s;const t=TT(b);return X(t)?t:s+t}
if('<>=<=>'.includes(op)){if(X(a))return a;if(X(b))return b;const o=OD(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=TN(a);if(X(x))return x;const y=TN(b);if(X(y))return y;
if(op==='^'){if(x===0&&y===0)return _U;if(x===0&&y<0)return _D;const p=Math.pow(x,y);return Number.isNaN(p)?_U:FN(p)}
return{'+':FN(x+y),'-':FN(x-y),'*':FN(x*y),'/':y===0?_D:FN(x/y)}[op]}
return[F,VL]}
const CT=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const FM=v=>X(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v===0?0:v);
for(const id of fs.readdirSync(I)){const S=SH(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',S[0].map(x=>x.rf+'\t'+FM(S[1](x.c,x.r))+'\n').join(''))}
