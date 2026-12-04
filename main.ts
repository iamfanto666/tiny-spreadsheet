import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,Nm,Na,Nu,Ci]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const q=v=>v&&v.e;
const nn=v=>typeof v==='number',ss=v=>typeof v==='string',bb=v=>typeof v==='boolean';
const F=x=>x-x===0?x:Nu;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|[<>]=?|=|[-+*/^&%(),]))/g;
const NM=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(src,L){
 const t=[...src.matchAll(TK)];
 let i=0;const o=v=>t[i]?.[5]===v;
 const b=(n,p)=>()=>{let a=n();while(p.includes(t[i]?.[5]))a=[6,t[i++][5],a,n()];return a};
 const r=()=>{
  let a;
  if(o('-')||o('+'))a=[4,t[i++][5],r()];
  else{
   const x=t[i++];
   if(x[1])a=[0,+x[1]];
   else if(x[2])a=[0,x[2].slice(1,-1).replace(/""/g,'"')];
   else if(x[3]){const p=x[3].replaceAll('$','').split(':').map(A),b=p[0],c=p[1]||b,n=[1,Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[0],c[0]),Math.max(b[1],c[1]),p.length];L.push(n);a=n}
   else if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const y=[];for(;!o(')');){y.push(C());if(o(','))i++;else break}i++;a=[2,w,y]}else a=w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3,w]}
   else a=C(),i++;
  }
  while(o('%')){i++;a=[5,a]}
  return a;
 };
 const C=b(b(b(b(b(r,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
 return C();
}
function S(x){
 const M=new Map(),Y=[];
 for(const L of x.split('\n')){
  if(!L)continue;
  const[f,s]=L.split('\t'),[c,r]=A(f),o={};
  if(s[0]==='='){o.d=[];o.a=P(s.slice(1),o.d);Y.push([f,c,r])}else o.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  M.set(r*32+c,o);
 }
 for(const[k,o]of M)if(o.a){const d=[];for(const z of o.d)for(const[g2,x]of M)if(x.a){const c=g2%32,r=g2/32|0;if(c>=z[1]&&c<=z[3]&&r>=z[2]&&r<=z[4])d.push(g2)}o.p=d}
 const cy=(k,t=k,s=new Set([k]))=>{for(const y of M.get(k).p){if(y===t)return 1;if(!s.has(y)){s.add(y);if(cy(y,t,s))return 1}}return 0};
 for(const[k,o]of M)if(o.a&&cy(k))o.c=1;
 const g=(c,r)=>{const k=r*32+c,o=M.get(k);if(!o||!o.a)return o?o.v:null;if(o.c)return Ci;if('v'in o)return o.v;const e=J(o.a);return o.v=e===null?0:e};
 const N=z=>{if(nn(z)||q(z))return z;if(z===null)return 0;if(bb(z))return+z;const m=NM.exec(z);return m?+m[1]/(m[2]?100:1):V};
 const T=z=>{if(ss(z)||q(z))return z;if(z===null)return'';if(bb(z))return z?'TRUE':'FALSE';return''+ +z.toPrecision(15)};
 const B=z=>{if(bb(z)||q(z))return z;if(z===null)return false;if(nn(z))return z!==0;const u=z.toUpperCase();return{TRUE:true,FALSE:false}[u]??V};
 const rk=z=>nn(z)?0:ss(z)?1:2;
 const K=(a,b)=>{a=a??(nn(b)?0:ss(b)?'':false);b=b??(nn(a)?0:ss(a)?'':false);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),s=b.toLowerCase();return(p>s)-(p<s)}return(a>b)-(a<b)};
 const st=(a,b)=>a!==null&&b!==null&&!q(a)&&!q(b)&&rk(a)===rk(b);
 const al=(n,e=n[3])=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=e;c++)o.push(g(c,r));return o};
 const ns=a=>{const o=a.flatMap(n=>n[0]===1?al(n):[N(J(n))]);const e=o.find(q);return e||o.filter(nn)};
 const lk=(v,l,t)=>{if(t===0)return l.findIndex(x=>st(x,v)&&!K(x,v));let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=K(x,v);if(o*t>0)break;f=k}return f};
 const Z=a=>{const v=N(J(a));if(q(v))throw v;return Math.trunc(v)};
 const sd=(a,l)=>{if(a.length<1||a.length>2)return V;const t=T(J(a[0]));if(q(t))return t;const n=a.length===2?Z(a[1]):1;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
 const pt=(a,k)=>{if(a.length!==1)return V;let n=N(J(a[0]));if(q(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Nu;const d=new Date((n-25569)*864e5),p=[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];return p[k]};
 const H=f=>a=>{const x=ns(a);return q(x)?x:f(x)};
 const U={
  SUM:H(x=>F(x.reduce((a,b)=>a+b,0))),
  AVERAGE:H(x=>x.length?F(x.reduce((a,b)=>a+b,0)/x.length):D),
  MIN:H(x=>x.length?Math.min(...x):0),
  MAX:H(x=>x.length?Math.max(...x):0),
  COUNT:a=>a.flatMap(x=>x[0]===1?al(x).filter(nn):[J(x)]).filter(v=>nn(v)||bb(v)||(ss(v)&&!q(N(v)))).length,
  IF:a=>{if(a.length<2||a.length>3)return V;const c=B(J(a[0]));if(q(c))return c;return c?J(a[1]):a.length===3?J(a[2]):false},
  VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=J(a[0]);if(q(v))return v;if(v===null)return Na;const z=a[1];if(z[0]!==1)return V;const c=Z(a[2]);const p=a.length<4?1:B(J(a[3]));if(q(p))return p;if(c<1)return V;if(c>z[3]-z[1]+1)return R;const k=lk(v,al(z,z[1]),p?1:0);return k<0?Na:g(z[1]+c-1,z[2]+k)},
  INDEX:a=>{if(a.length<2||a.length>3)return V;const z=a[0];if(z[0]!==1)return V;let r=Z(a[1]),c=1;if(a.length===3)c=Z(a[2]);else if(z[2]===z[4]&&z[3]>z[1]){c=r;r=1}if(r<1||c<1)return V;if(r>z[4]-z[2]+1||c>z[3]-z[1]+1)return R;return g(z[1]+c-1,z[2]+r-1)},
  MATCH:a=>{if(a.length<2||a.length>3)return V;const v=J(a[0]);if(q(v))return v;if(v===null)return Na;const z=a[1];if(z[0]!==1)return V;const t=a.length<3?1:Math.sign(Z(a[2]));if(z[2]!==z[4]&&z[1]!==z[3])return Na;const k=lk(v,al(z),t);return k<0?Na:k+1},
  CONCAT:a=>{const o=a.flatMap(x=>x[0]===1?al(x):[J(x)]).map(T);const e=o.find(q);return e||o.join('')},
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN:a=>{if(a.length!==1)return V;const t=T(J(a[0]));return q(t)?t:t.length},
  DATE:a=>{if(a.length!==3)return V;const p=a.map(Z);if(p[0]<1900||p[0]>9999)return Nu;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:Nu},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 function J(n){switch(n[0]){
  case 0:return n[1];
  case 1:return n[5]<2?g(n[1],n[2]):V;
  case 3:return Nm;
  case 4:{const v=J(n[2]);if(n[1]==='+')return v;const x=N(v);return q(x)?x:-x||0}
  case 5:{const x=N(J(n[1]));return q(x)?x:x/100}
  case 2:{const f=U[n[1]];if(!f)return Nm;try{return f(n[2])}catch(e){return e}}
  case 6:return W(n[1],J(n[2]),J(n[3]));
 }}
 function W(op,a,b){
  if(op==='&'){const s=T(a);if(q(s))return s;const t=T(b);return q(t)?t:s+t}
  if('<=>'.includes(op[0])){if(q(a))return a;if(q(b))return b;const o=K(a,b);return eval('o'+(op==='='?'==':op==='<>'?'!=':op)+0)}
  const x=N(a);if(q(x))return x;const y=N(b);if(q(y))return y;
  if(op==='/')if(y===0)return D;
  if(op==='^'){if(x===0)return y===0?Nu:y<0?D:0;return F(x**y)}
  return F(eval('x'+op+'y'));
 }
 const fm=z=>q(z)?z.e:bb(z)?(z?'TRUE':'FALSE'):ss(z)?JSON.stringify(z):z??'0';
 return Y.map(y=>y[0]+'\t'+fm(g(y[1],y[2]))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
