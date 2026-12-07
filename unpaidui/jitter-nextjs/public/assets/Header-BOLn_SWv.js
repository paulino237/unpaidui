
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="bdcfb4e7-1524-5da4-9d13-d8e3f1d817bc")}catch(e){}}();
(function(){try{var e=typeof window<`u`?window:typeof global<`u`?global:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{};e.SENTRY_RELEASE={id:`v2026-12-04-c98955d`}}catch{}})();import{o as e}from"./rolldown-runtime-fEC6zUEA.js";import{n as t,t as n}from"./jsx-runtime-DbB-30It.js";import{n as r}from"./link-DyxnBH14.js";import{n as i}from"./src-Ck2AlMnF.js";import{t as a}from"./with-css-vars-CbOhrlG6.js";import{r as o}from"./stats-BI1TpEkU.js";import{A as s,E as c,G as l}from"./urls-Bujp_Z9G.js";import{n as u,r as d,t as f}from"./Button-Bcj4gueV.js";import{r as p}from"./hooks-DB6aFojh.js";import{n as m}from"./siteHeader-DdaD5XB_.js";import{t as h}from"./LogoHeader-D8yf0YuA.js";import{a as g,i as _,n as v,o as y,r as b,t as x}from"./chevron-down-nwUEAmIr.js";var S=e(t()),C=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi,w=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/gi,T=Math.PI/180;180/Math.PI;var E=Math.sin,ee=Math.cos,D=Math.abs,te=Math.sqrt,O=function(e){return typeof e==`number`},k=1e5,A=function(e){return Math.round(e*k)/k||0};function j(e,t,n,r,i,a,o){for(var s=e.length,c,l,u,d,f;--s>-1;)for(c=e[s],l=c.length,u=0;u<l;u+=2)d=c[u],f=c[u+1],c[u]=d*t+f*r+a,c[u+1]=d*n+f*i+o;return e._dirty=1,e}function M(e,t,n,r,i,a,o,s,c){if(!(e===s&&t===c)){n=D(n),r=D(r);var l=i%360*T,u=ee(l),d=E(l),f=Math.PI,p=f*2,m=(e-s)/2,h=(t-c)/2,g=u*m+d*h,_=-d*m+u*h,v=g*g,y=_*_,b=v/(n*n)+y/(r*r);b>1&&(n=te(b)*n,r=te(b)*r);var x=n*n,S=r*r,C=(x*S-x*y-S*v)/(x*y+S*v);C<0&&(C=0);var w=(a===o?-1:1)*te(C),O=w*(n*_/r),k=w*-(r*g/n),A=(e+s)/2,j=(t+c)/2,M=A+(u*O-d*k),N=j+(d*O+u*k),P=(g-O)/n,F=(_-k)/r,I=(-g-O)/n,L=(-_-k)/r,R=P*P+F*F,z=(F<0?-1:1)*Math.acos(P/te(R)),B=(P*L-F*I<0?-1:1)*Math.acos((P*I+F*L)/te(R*(I*I+L*L)));isNaN(B)&&(B=f),!o&&B>0?B-=p:o&&B<0&&(B+=p),z%=p,B%=p;var ne=Math.ceil(D(B)/(p/4)),V=[],re=B/ne,ie=4/3*E(re/2)/(1+ee(re/2)),ae=u*n,oe=d*n,H=d*-r,U=u*r,W;for(W=0;W<ne;W++)i=z+W*re,g=ee(i),_=E(i),P=ee(i+=re),F=E(i),V.push(g-ie*_,_+ie*g,P+ie*F,F-ie*P,P,F);for(W=0;W<V.length;W+=2)g=V[W],_=V[W+1],V[W]=g*ae+_*H+M,V[W+1]=g*oe+_*U+N;return V[W-2]=s,V[W-1]=c,V}}function N(e){var t=(e+``).replace(w,function(e){var t=+e;return t<1e-4&&t>-1e-4?0:t}).match(C)||[],n=[],r=0,i=0,a=2/3,o=t.length,s=0,c=`ERROR: malformed path: `+e,l,u,d,f,p,m,h,g,_,v,y,b,x,S,T,E=function(e,t,n,r){v=(n-e)/3,y=(r-t)/3,h.push(e+v,t+y,n-v,r-y,n,r)};if(!e||!isNaN(t[0])||isNaN(t[1]))return console.log(c),n;for(l=0;l<o;l++)if(x=p,isNaN(t[l])?(p=t[l].toUpperCase(),m=p!==t[l]):l--,d=+t[l+1],f=+t[l+2],m&&(d+=r,f+=i),l||(g=d,_=f),p===`M`)h&&(h.length<8?--n.length:s+=h.length),r=g=d,i=_=f,h=[d,f],n.push(h),l+=2,p=`L`;else if(p===`C`)h||=[0,0],m||(r=i=0),h.push(d,f,r+t[l+3]*1,i+t[l+4]*1,r+=t[l+5]*1,i+=t[l+6]*1),l+=6;else if(p===`S`)v=r,y=i,(x===`C`||x===`S`)&&(v+=r-h[h.length-4],y+=i-h[h.length-3]),m||(r=i=0),h.push(v,y,d,f,r+=t[l+3]*1,i+=t[l+4]*1),l+=4;else if(p===`Q`)v=r+(d-r)*a,y=i+(f-i)*a,m||(r=i=0),r+=t[l+3]*1,i+=t[l+4]*1,h.push(v,y,r+(d-r)*a,i+(f-i)*a,r,i),l+=4;else if(p===`T`)v=r-h[h.length-4],y=i-h[h.length-3],h.push(r+v,i+y,d+(r+v*1.5-d)*a,f+(i+y*1.5-f)*a,r=d,i=f),l+=2;else if(p===`H`)E(r,i,r=d,i),l+=1;else if(p===`V`)E(r,i,r,i=d+(m?i-r:0)),l+=1;else if(p===`L`||p===`Z`)p===`Z`&&(d=g,f=_,h.closed=!0),(p===`L`||D(r-d)>.5||D(i-f)>.5)&&(E(r,i,d,f),p===`L`&&(l+=2)),r=d,i=f;else if(p===`A`){if(S=t[l+4],T=t[l+5],v=t[l+6],y=t[l+7],u=7,S.length>1&&(S.length<3?(y=v,v=T,u--):(y=T,v=S.substr(2),u-=2),T=S.charAt(1),S=S.charAt(0)),b=M(r,i,+t[l+1],+t[l+2],+t[l+3],+S,+T,(m?r:0)+v*1,(m?i:0)+y*1),l+=u,b)for(u=0;u<b.length;u++)h.push(b[u]);r=h[h.length-2],i=h[h.length-1]}else console.log(c);return l=h.length,l<6?(n.pop(),l=0):h[0]===h[l-2]&&h[1]===h[l-1]&&(h.closed=!0),n.totalPoints=s+l,n}function P(e){O(e[0])&&(e=[e]);var t=``,n=e.length,r,i,a,o;for(i=0;i<n;i++){for(o=e[i],t+=`M`+A(o[0])+`,`+A(o[1])+` C`,r=o.length,a=2;a<r;a++)t+=A(o[a++])+`,`+A(o[a++])+` `+A(o[a++])+`,`+A(o[a++])+` `+A(o[a++])+`,`+A(o[a])+` `;o.closed&&(t+=`z`)}return t}var F,I,L=function(){return F||typeof window<`u`&&(F=window.gsap)&&F.registerPlugin&&F},R=function(){F=L(),F?(F.registerEase(`_CE`,H.create),I=1):console.warn(`Please gsap.registerPlugin(CustomEase)`)},z=0x56bc75e2d63100000,B=function(e){return~~(e*1e3+(e<0?-.5:.5))/1e3},ne=1,V=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/gi,re=/[cLlsSaAhHvVtTqQ]/g,ie=function(e){var t=e.length,n=z,r;for(r=1;r<t;r+=6)+e[r]<n&&(n=+e[r]);return n},ae=function(e,t,n){!n&&n!==0&&(n=Math.max(+e[e.length-1],+e[1]));var r=e[0]*-1,i=-n,a=e.length,o=1/(+e[a-2]+r),s=-t||(Math.abs(e[a-1]-+e[1])<.01*(e[a-2]-+e[0])?ie(e)+i:+e[a-1]+i),c;for(s=s?1/s:-o,c=0;c<a;c+=2)e[c]=(+e[c]+r)*o,e[c+1]=(+e[c+1]+i)*s},oe=function e(t,n,r,i,a,o,s,c,l,u,d){var f=(t+r)/2,p=(n+i)/2,m=(r+a)/2,h=(i+o)/2,g=(a+s)/2,_=(o+c)/2,v=(f+m)/2,y=(p+h)/2,b=(m+g)/2,x=(h+_)/2,S=(v+b)/2,C=(y+x)/2,w=s-t,T=c-n,E=Math.abs((r-s)*T-(i-c)*w),ee=Math.abs((a-s)*T-(o-c)*w),D;return u||(u=[{x:t,y:n},{x:s,y:c}],d=1),u.splice(d||u.length-1,0,{x:S,y:C}),(E+ee)*(E+ee)>l*(w*w+T*T)&&(D=u.length,e(t,n,f,p,v,y,S,C,l,u,d),e(S,C,b,x,g,_,s,c,l,u,d+1+(u.length-D))),u},H=function(){function e(e,t,n){I||R(),this.id=e,ne&&this.setData(t,n)}var t=e.prototype;return t.setData=function(e,t){t||={},e||=`0,0,1,1`;var n=e.match(V),r=1,i=[],a=[],o=t.precision||1,s=o<=1,c,l,u,d,f,p,m,h,g;if(this.data=e,(re.test(e)||~e.indexOf(`M`)&&e.indexOf(`C`)<0)&&(n=N(e)[0]),c=n.length,c===4)n.unshift(0,0),n.push(1,1),c=8;else if((c-2)%6)throw`Invalid CustomEase`;for((+n[0]!=0||+n[c-2]!=1)&&ae(n,t.height,t.originY),this.segment=n,d=2;d<c;d+=6)l={x:+n[d-2],y:+n[d-1]},u={x:+n[d+4],y:+n[d+5]},i.push(l,u),oe(l.x,l.y,+n[d],+n[d+1],+n[d+2],+n[d+3],u.x,u.y,1/(o*2e5),i,i.length-1);for(c=i.length,d=0;d<c;d++)m=i[d],h=i[d-1]||m,(m.x>h.x||h.y!==m.y&&h.x===m.x||m===h)&&m.x<=1?(h.cx=m.x-h.x,h.cy=m.y-h.y,h.n=m,h.nx=m.x,s&&d>1&&Math.abs(h.cy/h.cx-i[d-2].cy/i[d-2].cx)>2&&(s=0),h.cx<r&&(h.cx?r=h.cx:(h.cx=.001,d===c-1&&(h.x-=.001,r=Math.min(r,.001),s=0)))):(i.splice(d--,1),c--);if(c=1/r+1|0,f=1/c,p=0,m=i[0],s){for(d=0;d<c;d++)g=d*f,m.nx<g&&(m=i[++p]),l=m.y+(g-m.x)/m.cx*m.cy,a[d]={x:g,cx:f,y:l,cy:0,nx:9},d&&(a[d-1].cy=l-a[d-1].y);p=i[i.length-1],a[c-1].cy=p.y-l,a[c-1].cx=p.x-a[a.length-1].x}else{for(d=0;d<c;d++)m.nx<d*f&&(m=i[++p]),a[d]=m;p<i.length-1&&(a[d-1]=i[i.length-2])}return this.ease=function(e){var t=a[e*c|0]||a[c-1];return t.nx<e&&(t=t.n),t.y+(e-t.x)/t.cx*t.cy},this.ease.custom=this,this.id&&F&&F.registerEase(this.id,this.ease),this},t.getSVGData=function(t){return e.getSVGData(this,t)},e.create=function(t,n,r){return new e(t,n,r).ease},e.register=function(e){F=e,R()},e.get=function(e){return F.parseEase(e)},e.getSVGData=function(t,n){n||={};var r=n.width||100,i=n.height||100,a=n.x||0,o=(n.y||0)+i,s=F.utils.toArray(n.path)[0],c,l,u,d,f,p,m,h,g,_;if(n.invert&&(i=-i,o=0),typeof t==`string`&&(t=F.parseEase(t)),t.custom&&(t=t.custom),t instanceof e)c=P(j([t.segment],r,0,0,-i,a,o));else{for(c=[a,o],m=Math.max(5,(n.precision||1)*200),d=1/m,m+=2,h=5/m,g=B(a+d*r),_=B(o+t(d)*-i),l=(_-o)/(g-a),u=2;u<m;u++)f=B(a+u*d*r),p=B(o+t(u*d)*-i),(Math.abs((p-_)/(f-g)-l)>h||u===m-1)&&(c.push(g,_),l=(p-_)/(f-g)),g=f,_=p;c=`M`+c.join(`,`)}return s&&s.setAttribute(`d`,c),c},e}();H.version=`3.12.7`,H.headless=!0,L()&&F.registerPlugin(H);var U=n();function W(e,t,n=!1){let r=null,i=null,a=function(){r&&=(clearTimeout(r),i=null,null)},o=function(){let e=i;a(),e&&e()},s=function(...o){if(!t){e.apply(this,o);return}let s=n&&!r;a(),i=()=>e.apply(this,o),r=setTimeout(()=>{r=null,!s&&i&&(i(),i=null)},t),s&&i&&i()};return s.cancel=a,s.flush=o,s}function se(e=500){let[t,n]=(0,S.useState)(0),[r,i]=(0,S.useState)(0);return(0,S.useEffect)(()=>{let t=W(()=>{n(Math.min(window.innerWidth,document.documentElement.clientWidth)),i(Math.min(window.innerHeight,document.documentElement.clientHeight))},e,!0);return window.addEventListener(`resize`,t,!1),t(),()=>window.removeEventListener(`resize`,t,!1)},[e]),{width:t,height:r}}function ce(){let[e,t]=(0,S.useState)(!1);return(0,S.useEffect)(()=>{t((()=>{let e=typeof navigator>`u`?``:navigator.userAgent;return/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e)})())},[]),e}var le=({svgClassName:e=`fill-current`,...t})=>(0,U.jsx)(d,{...t,href:`/`,ariaLabel:`Jitter Logo : Back to homepage`,"data-sentry-element":`LinkComponent`,"data-sentry-component":`HeaderLogo`,"data-sentry-source-file":`HeaderLogo.tsx`,children:(0,U.jsx)(h,{width:82,height:28,className:e,"aria-hidden":`true`,"data-sentry-element":`LogoHeader`,"data-sentry-source-file":`HeaderLogo.tsx`})}),ue=()=>{let[e,t]=(0,S.useState)(!1),[n,r]=(0,S.useState)(null),i=(0,S.useCallback)(e=>{if(e){let t=document.getElementById(e);t&&r(t)}t(!0)},[]),a=(0,S.useCallback)(()=>{t(!1)},[]);return(0,S.useEffect)(()=>{let t=0,r=0,i=e=>{if(n){let i=n,a=i.scrollTop,o=i.scrollHeight,s=i.offsetHeight,c=a<=1,l=a>=o-s-1,u=i.contains(e.target),d;if(e instanceof WheelEvent)d=e.deltaY>0?`down`:`up`;else if(e instanceof TouchEvent){let n=e.touches[0].clientY;d=n>t?`up`:`down`,t=n}else d=a>r?`down`:`up`,r=a;u?(c&&d===`up`||l&&d===`down`)&&e.preventDefault?.():e.preventDefault?.()}else e.preventDefault?.()},a=e=>{t=e.touches[0].clientY},o=()=>{document.body.style.overflow=`hidden`,document.body.style.touchAction=`none`},s=()=>{document.body.style.overflow=``,document.body.style.touchAction=``};return e?(o(),window.addEventListener(`wheel`,i,{passive:!1}),window.addEventListener(`touchstart`,a,{passive:!1}),window.addEventListener(`touchmove`,i,{passive:!1}),window.addEventListener(`scroll`,i,{passive:!1})):(s(),window.removeEventListener(`wheel`,i),window.removeEventListener(`touchstart`,a),window.removeEventListener(`touchmove`,i),window.removeEventListener(`scroll`,i)),()=>{s(),window.removeEventListener(`wheel`,i),window.removeEventListener(`touchstart`,a),window.removeEventListener(`touchmove`,i),window.removeEventListener(`scroll`,i)}},[e,n]),{disableScrollListener:i,enableScrollListener:a}},de=`_wrapper_182hz_1`,fe=`_innerWrapper_182hz_14`,G=`_content_182hz_21`,pe=`_container_182hz_36`,me=`_mainList_182hz_44`,he=`_mainItem_182hz_48`,K=`_menuLink_182hz_79`,ge=`_footer_182hz_116`,_e=({data:e=[],open:t=!1,hideContactSales:n=!1})=>{let{disableScrollListener:r,enableScrollListener:a}=ue(),s=p();return(0,S.useEffect)(()=>(r(`SubmenuMobile-scroller`),()=>a()),[r,a]),g(()=>{y.fromTo(`.${de}`,{maxHeight:`0dvh`},{maxHeight:`100dvh`,duration:.8,ease:`expo.out`})},[]),(0,U.jsx)(`div`,{className:i(de,t&&`_open_182hz_53`),"data-sentry-component":`SubmenuMobile`,"data-sentry-source-file":`SubmenuMobile.tsx`,children:(0,U.jsxs)(`div`,{className:fe,children:[(0,U.jsx)(`div`,{className:G,children:(0,U.jsx)(v,{className:pe,id:`SubmenuMobile-scroller`,"data-sentry-element":`Container`,"data-sentry-source-file":`SubmenuMobile.tsx`,children:(0,U.jsxs)(`ul`,{className:me,children:[e.map(({label:e,href:t},n)=>(0,U.jsx)(`li`,{className:i(he),children:t?(0,U.jsx)(d,{href:t,className:K,children:e}):(0,U.jsx)(`span`,{className:K,children:e})},n)),!n&&(0,U.jsx)(`li`,{className:i(`_mainItem_182hz_48`),children:(0,U.jsx)(d,{href:`/contact-sales/`,className:`_menuLink_182hz_79`,onClick:()=>{o.log(`Contact Sales Button Clicked`,{contact_sales_origin:`navbar`})},children:`Contact sales`})})]})})}),(0,U.jsx)(`div`,{className:ge,children:!s&&(0,U.jsx)(v,{children:(0,U.jsx)(u,{href:`/join/`,themeColor:`black`,children:`Sign up`})})})]})})},ve=`_header_1ctqk_2`,ye=`_mainNavBg_1ctqk_38`,be=`_navLink_1ctqk_41`,xe=`_columnLeft_1ctqk_44`,Se=`_logo_1ctqk_44`,Ce=`_link_1ctqk_45`,we=`_columnRight_1ctqk_46`,Te=`_preBurgerButton_1ctqk_50`,Ee=`_burgerButtonWrapper_1ctqk_60`,De=`_backdrop_1ctqk_73`,Oe=`_submenu_1ctqk_77`,ke=`_burgerButton_1ctqk_60`,Ae=`_buttons_1ctqk_104`,je=`_skipToMainContent_1ctqk_108`,Me=`_container_1ctqk_122`,Ne=`_mainNavBgDefault_1ctqk_127`,Pe=`_grid_1ctqk_179`,Fe=`_content_1ctqk_211`,Ie=`_links_1ctqk_291`,Le=`_button_1ctqk_100`,q=`_submenuCard_1ctqk_502`,Re=`_submenuTextFooter_1ctqk_538`,ze=`_submenuText_1ctqk_538`,Be=`_submenuInner_1ctqk_574`,Ve=`_submenuRow_1ctqk_581`,J=`_submenuCol_1ctqk_592`,He=`_submenuColText_1ctqk_597`,Ue=`_submenuCardHorizontal_1ctqk_624`,Y=`_submenuCardInner_1ctqk_655`,X=`_sublink_1ctqk_680`,We=`_submenuCardVertical_1ctqk_683`,Ge=`_submenuColTextTitle_1ctqk_708`,Ke=`_submenuNav_1ctqk_716`,qe=`_submenuSideNav_1ctqk_720`,Je=`_smallDesktopOnly_1ctqk_779`,Ye=`_largeDesktopOnly_1ctqk_788`,Xe=`_submenuProduct1_1ctqk_797`,Ze=`_shape_1ctqk_804`,Qe=`_cardLogo_1ctqk_810`,$e=`_submenuProduct2_1ctqk_816`,et=`_submenuProduct3_1ctqk_823`,tt=`_submenuProduct4_1ctqk_833`,nt=`_submenuCase1_1ctqk_843`,rt=`_submenuCase2_1ctqk_844`,it=`_submenuCase3_1ctqk_845`,Z=`_holder_1ctqk_966`,Q=`_cardLink_1ctqk_976`,$=`_subtitle_1ctqk_989`;typeof window<`u`&&y.registerPlugin(H);var at=({index:e,open:t,fast:n,children:r})=>{let a=(0,S.useRef)(null),[,o]=(0,S.useState)(!1),[s,c]=(0,S.useState)(!1);return(0,S.useEffect)(()=>{let e=a.current?.querySelectorAll(`a, button, input, textarea, select`)||[];if(t){setTimeout(()=>{c(!0)},5),a.current&&a.current.removeAttribute(`tabindex`);for(let t=0;t<e?.length;t++)(e?.[t]).removeAttribute(`tabindex`)}else{setTimeout(()=>{a.current?.removeAttribute(`tabindex`),c(!1)},1);for(let t=0;t<e?.length;t++)e?.[t].setAttribute(`tabindex`,`-1`)}},[t]),(0,S.useEffect)(()=>{o(!0)},[]),(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`div`,{id:`siteSubmenuLabel${e}`,className:`sr-only`,children:[`Submenu `,e]}),(0,U.jsx)(`div`,{ref:a,className:i(Oe,t&&`_submenuOpen_1ctqk_77`,s&&`_animateIn_1ctqk_34`,n&&`_fast_1ctqk_502`),id:`siteSubmenu${e}`,"aria-labelledby":`siteSubmenuLabel${e}`,role:`tabpanel`,children:(0,U.jsx)(v,{"data-sentry-element":`Container`,"data-sentry-source-file":`Submenu.tsx`,children:(0,U.jsx)(`div`,{className:Be,children:r})})})]})},ot={entries:[{html:`<p>You can now connect Jitter to Claude in one click and create motion straight from your AI chat. Great for turning ideas into animated mockups, making quick social visuals, or tweaking an existing file right from Claude.</p>
<p>Here's how to use the Jitter connector:</p>
<ol>
<li>In Claude, go to <em>Plugins</em> and search for Jitter.</li>
<li>Click <em>Connect</em> and sign in to your Jitter account to authorize access.</li>
<li>Start a chat and ask Claude to create or edit something.</li>
<li>Open the result in Jitter to fine-tune it — every element stays fully editable.</li>
<li>Export it as video, GIF or Lottie when you're done!</li>
</ol>
<p>It's the fastest way yet to go from idea to finished motion: simply describe the direction, let Claude create an editable draft, then make it yours in Jitter.</p>
<h2>Other improvements</h2>
<ul>
<li>Faster animation swapping: Click an animation's name in the <em>Animate</em> tab of the right-hand panel to replace it with any other animation.</li>
<li>Visible pending SSO invites: Admins can now see a list of pending workspace invites at a glance.</li>
</ul>
`,fields:{date:`2026-12-01T00:00:00.000Z`,shortId:`2026-12-01`,slug:`2026-12-01-jitter-claude-connector`},frontmatter:{title:`Jitter for Claude`,video:{name:`Main-Claude-16-9.mp4`,publicURL:`https://assets.jitter.video/Main-Claude-16-9.mp4`},videoHasAudio:!0,image:null}},{html:`<p>You can now search your layers by name, right from the layers panel: great for finding the one element you need to tweak in large, complex files, jumping straight to a nested layer without expanding every group, or navigating a file someone else built.</p>
<p>Here's how to use layer search:</p>
<ol>
<li>In your Jitter file, click the 🔍 icon at the top of the layers panel on the left.</li>
<li>Type all or part of a layer's name.</li>
<li>Click a result to select that layer on the canvas.</li>
</ol>
<p>This small change is a big time saver, especially in your busiest files.</p>
<h2>Other improvements</h2>
<ul>
<li>Better multilingual text: Arabic, Hebrew, and mixed-direction text now render more accurately, with style-matched fallback fonts for missing scripts.</li>
<li>Smoother media swaps in components: Replacing an image or video in a component now updates all of its instances.</li>
</ul>
`,fields:{date:`2026-11-24T00:00:00.000Z`,shortId:`2026-11-24`,slug:`2026-11-24-layer-search`},frontmatter:{title:`Layer search`,video:{name:`Search-v2.mp4`,publicURL:`https://assets.jitter.video/Search-v2.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today's drop is a set of 8 counter templates for showing off any number that matters: milestones, stats, countdowns, percentages, and more. From halftone posters and pixel grids to glitch effects and progress rings, use these to celebrate wins, count down to launches, or turn any stat into something worth stopping for. <a href="https://jitter.video/templates/counters/">Explore the new templates here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Smarter AI briefs: When you give the AI an open-ended request, it may now ask a few quick questions to build a short creative brief before generating. Answer them to get results closer to what you have in mind, or skip them to jump straight in.</li>
<li>PNG resolution options: You can now copy or download scenes as PNGs at 1×, 2×, or 3×.</li>
<li>Better Figma imports: Group layer blur and blend modes now carry over more accurately when importing from Figma.</li>
<li>More MCP controls: If you use Jitter through the MCP, your connected assistant can now find your workspaces and list, create, rename, or delete folders.</li>
</ul>
`,fields:{date:`2026-11-17T00:00:00.000Z`,shortId:`2026-11-17`,slug:`2026-11-17-counter-templates`},frontmatter:{title:`Template collection: Counters`,video:{name:`counters_16-9.mp4`,publicURL:`https://assets.jitter.video/counters_16-9.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now save your brand’s colors, text styles, and easings to a Brand Kit and reuse them across every file in your workspace. Great for keeping brand colors and typography exact, giving all your animations the same feel with consistent easings, and helping new teammates stay on brand from their first file. Every plan comes with one Brand Kit, and Max, Ultra, and Enterprise users can create multiple kits.</p>
<p>Here’s how you can use Brand Kits:</p>
<ol>
<li>Open a file in your workspace.</li>
<li>In the <em>Design</em> tab, click a color or a text style, or switch to the <em>Animate</em> tab to choose an easing.</li>
<li>Click <em>+</em> to save the variable to your Brand Kit.</li>
<li>Use slash names like <em>Brand/Primary</em> or <em>Neutral/Gray 400</em> to sort your variables into groups.</li>
<li>Find everything you’ve saved in a dedicated folder in your workspace’s folder list.</li>
</ol>
<p>This is just the beginning of Brand Kits. We’re working on support for more token types (animation presets, components, and more) so your whole brand can live in one place. ✨</p>
<h2>Other improvements</h2>
<ul>
<li>Bulk font upload: Add multiple fonts to Jitter in one go by dragging and dropping font files, folders, or zip archives.</li>
<li>Custom frame rates: Specify the exact frame rate you need to match your video project rather than choosing only from presets.</li>
<li>Quicker timeline navigation: Snap the playhead to animation boundaries and double-click an animation to jump between its end and start.</li>
<li>Full-length video import: Imported videos are no longer trimmed to your scene’s duration.</li>
</ul>
`,fields:{date:`2026-11-10T00:00:00.000Z`,shortId:`2026-11-10`,slug:`2026-11-10-animated-brand-kits`},frontmatter:{title:`Brand Kits (beta)`,video:{name:`animated-brand-kits.mp4`,publicURL:`https://assets.jitter.video/animated-brand-kits.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now earn with Jitter through the <a href="https://jitter.video/partners">Jitter Partners program</a>: great for content creators, motion design educators, and designers building their own template collections.
Share Jitter with your audience or community and earn a 50% commission on every customer you refer, for 12 months.</p>
<p>Here’s how you can join the program:</p>
<ol>
<li>Head to the <a href="https://jitter.video/partners">application page</a>.</li>
<li>Fill in your details and add your website or social media.</li>
<li>Tell us how you plan to promote Jitter, whether that’s tutorials, posts, or your own animation templates.</li>
</ol>
<p>From there, we'll review your application. Once you're approved, you'll get a unique referral link you can start sharing with your audience right away.</p>
`,fields:{date:`2026-11-03T00:00:00.000Z`,shortId:`2026-11-03`,slug:`2026-11-03-jitter-affiliate-program`},frontmatter:{title:`Jitter Partners`,video:{name:`jitter-affiliate-program.mp4`,publicURL:`https://assets.jitter.video/jitter-affiliate-program.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now explore multiple creative directions with AI Brainstorm in a single click: great for kicking off a new project, finding the right motion style for a brand, or comparing concepts before committing to one.</p>
<p>Here’s how to brainstorm several directions in parallel:</p>
<ol>
<li>Select your scene, click on the ✨ icon in the top right corner, and select <em>Brainstorm</em>.</li>
<li>When it suggests creative directions in the chat, select several at once — or type your own.</li>
<li>Click <em>Continue</em>, and you'll get a separate animation for each direction you chose.</li>
</ol>
<p>That's it! From here, you'll be able to explore a range of possibilities upfront, compare ideas side by side, and keep developing the one that fits your creative vision best.</p>
<h2>Other improvements</h2>
<ul>
<li>More export frame rates: You can now export at 23.976, 24, and 29.97 FPS. This lets you match your project’s frame rate so that Jitter animations drop straight into your video edits without stutter or dropped frames.</li>
<li>Faster rendering for layered effects: Files that combine blend modes, blur, or glass effects with opacity or shadows now render much faster than before.</li>
<li>A steadier playhead: The playhead now stays put when you select animations, so you don’t lose your place in the timeline. You can also snap animations to it while dragging, making it easier to time things to an exact moment.</li>
</ul>
`,fields:{date:`2026-10-28T00:00:00.000Z`,shortId:`2026-10-28`,slug:`2026-10-28-multi-brainstorm`},frontmatter:{title:`Multi-brainstorm`,video:{name:`multi-brainstorm.mp4`,publicURL:`https://assets.jitter.video/multi-brainstorm.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now use Jitter in your AI tool of choice with the Jitter MCP and produce animated content end to end without leaving your AI assistant. Create new files with a prompt, design and animate them from scratch, then adapt your designs to every size and language you need.</p>
<p>Here’s how to set up the Jitter MCP:</p>
<ol>
<li>Copy the server URL: <code>https://mcp.jitter.video</code>.</li>
<li>Add it as a custom connector in your AI tool: <a href="https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp#h_3d1a65aded">Claude</a>, <a href="https://developers.openai.com/api/docs/guides/custom-mcp-server#connect-a-custom-mcp-server">ChatGPT</a>, <a href="https://www.notion.com/help/mcp-connections-for-custom-agents">Notion</a>, or any other platform that supports custom MCP connectors.</li>
<li>Sign in with your Jitter account when prompted.</li>
<li>Start creating right in the chat!</li>
</ol>
<p>Not sure where to begin? Here are a few things you can try:</p>
<ul>
<li>Go from brief to content: “Using the launch brief we just worked on, create 3 animated social posts in Jitter.”</li>
<li>Scale your campaigns: “Create 5 variations of this campaign with different headlines and calls to action.”</li>
<li>Create on-brand content: “Use our brand guidelines to create an animated announcement for our new feature.”</li>
<li>Repurpose designs for every format: “Adapt my product launch animation into square, vertical and widescreen formats.”</li>
<li>Iterate on existing work: “Find my Launch Campaign file and make the animations more dynamic.”</li>
</ul>
<p>Everything the MCP creates or edits is a native Jitter file, so you can always open it and fine-tune your animations by hand.</p>
<p>The Jitter MCP is in beta, so we’d love your feedback. Exporting, workspace actions, and one-click Claude and ChatGPT connectors are on the way.</p>
`,fields:{date:`2026-10-20T00:00:00.000Z`,shortId:`2026-10-20`,slug:`2026-10-20-jitter-mcp`},frontmatter:{title:`Jitter MCP`,video:{name:`jitter-mcp.mp4`,publicURL:`https://assets.jitter.video/jitter-mcp.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now choose between <em>Balanced</em> and <em>Smart</em> modes in AI chat: great for getting the most out of your credits, whether you’re making quick tweaks or building complex animations.</p>
<ul>
<li><em>Balanced</em> (powered by Claude Sonnet 5.5) is fast and credit-efficient. It's perfect for everyday tasks like adjusting timing, swapping text, and fine-tuning animations.</li>
<li><em>Smart</em> (powered by Claude Opus 5.5) is our most capable mode. Use it for complex, multi-step requests like building a full animation sequence from scratch. It uses around twice as many credits as <em>Balanced</em>.</li>
</ul>
<p>By default, Jitter uses the <em>Balanced</em> mode. Here's how you can switch between the modes:</p>
<ol>
<li>Click on the ✨ icon in the top right corner of your scene and select <em>Open chat</em>.</li>
<li>At the bottom of the chat, click on <em>Balanced</em> and drag the slider all the way to the right to switch to <em>Smart</em>.</li>
</ol>
<p>Stick with <em>Balanced</em> for quick edits, and use <em>Smart</em> when you need extra power. You can switch back anytime.</p>
<h2>Other improvements</h2>
<ul>
<li>Floating toolbar: Get quick access to key actions like the pen tool, media, and comments right on the canvas.</li>
<li>File search: Find any file fast with the search field at the top of the sidebar in your file list.</li>
<li>Aspect ratio lock: Click the lock next to the size fields in the right-hand panel to keep layers and artboards in proportion when resizing.</li>
<li>Easy artboard renames: Double-click an artboard’s label on the canvas to rename it.</li>
</ul>
`,fields:{date:`2026-10-14T00:00:00.000Z`,shortId:`2026-10-14`,slug:`2026-10-14-balanced-smart-ai-modes`},frontmatter:{title:`Balanced and Smart AI modes`,video:{name:`reasoning-level.mp4`,publicURL:`https://assets.jitter.video/reasoning-level.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter AI now uses Claude Opus 5.5, Anthropic’s latest model.</p>
<p>Opus 5.5 has a much stronger understanding of motion, making the Jitter AI better at creating transitions, sequencing elements, and building more ambitious animations from a prompt.</p>
<p>Unlike generating a finished video, Jitter AI creates the animation directly on the canvas.
Every layer, timing, easing, effect, and design element remains editable, so you can use AI to explore a direction quickly and then refine every detail until it fits your brand.</p>
<p>Claude Opus 5.5 now powers Jitter AI and AI Shaders. As part of the upgrade, generations also use around 25% fewer credits.</p>
<h2>Other improvements</h2>
<ul>
<li>Artboard variations: Ask Jitter AI for variations of a design and it will generate each one as a new artboard right on your canvas, neatly laid out next to your existing work.</li>
<li>Image-to-video in the composer: Previewing, tweaking the prompt, and generating image-to-video now all happen right in the AI chat composer.</li>
<li>No credits for failed generations: Image-to-video and background removal no longer use your credits when a generation fails on our end.</li>
<li>Rate AI responses: Give a 👍 or 👎 on Jitter AI's answers to help us make it better.</li>
<li>Search layers: Quickly find any layer in the layer list by name. Jitter selects it and zooms right to it.</li>
<li>Select related: Press <em>Cmd/Ctrl + Enter</em> (or right-click) to jump from a layer to its animations, or from animations back to their layers.</li>
<li>New mobile share view: Files opened on a phone now show a lightweight, scrollable viewer instead of the editor. On desktop, use the arrow keys to browse artboards and <em>Space</em> to play or pause.</li>
<li>Better Lottie exports: Resized shape layers (like lines that grow) now export correctly as animated Lottie paths.</li>
</ul>
`,fields:{date:`2026-10-01T00:00:00.000Z`,shortId:`2026-10-01`,slug:`2026-10-01-jitter-ai-opus-5-5`},frontmatter:{title:`Jitter AI: Opus 5.5`,video:{name:`jitter-ai-opus-5-5.mp4`,publicURL:`https://assets.jitter.video/jitter-ai-opus-5-5.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Components just got more flexible. You can now override individual instances of a component without breaking the connection to the rest.</p>
<p>Previously, if part of an instance came from a component, you couldn't make changes to it without updating the component itself. Now you can select that part and edit it directly (swap an asset, tweak text, change colors, etc.) Your change becomes an override on that instance, while everything else stays in sync with the component.</p>
<p>Here's how to use it:</p>
<ol>
<li>Select an instance of a component (or an element inside it) and make an edit: change color, text, or anything else you need.</li>
<li>That's it! Your edit becomes an override on that instance only, and the rest of your instances stay in sync with the component.</li>
</ol>
<p>Want to undo an override and snap back to the original? Right-click the instance in the layer list and hit <em>Reset instance</em>.</p>
<h2>Other improvements</h2>
<ul>
<li>Intelligence controls in AI Chat: You can now choose between <em>Economy</em>, <em>Balanced</em>, and <em>Smart</em> modes in AI chat to optimize credit usage depending on your use case.</li>
</ul>
`,fields:{date:`2026-08-18T00:00:00.000Z`,shortId:`2026-08-18`,slug:`2026-08-18-component-overrides`},frontmatter:{title:`Component overrides`,video:{name:`component-overrides.mp4`,publicURL:`https://assets.jitter.video/component-overrides.mp4`},videoHasAudio:!1,image:null}},{html:`<p><em>The Track</em> just got a sequel. We've added 6 new templates to the collection, built to help sport and fitness brands tease a drop, drum up hype before launch, or turn a single line of copy into something that moves.</p>
<p>Same bold, high-tempo energy as before, just more ways to use it. <a href="https://jitter.video/templates/the-track/">Try the new templates here</a>.</p>
`,fields:{date:`2026-08-11T00:00:00.000Z`,shortId:`2026-08-11`,slug:`2026-08-11-the-track-sport-templates`},frontmatter:{title:`Template collection: The Track 2.0`,video:{name:`the-track-sport-templates.mp4`,publicURL:`https://assets.jitter.video/the-track-sport-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter AI now uses 50% fewer credits on every plan. Anything you build in the AI chat now costs half the credits it used to, so you can create twice as much without changing how you work.</p>
<p>Whether you're creating custom effects with a prompt, translating a new campaign into multiple languages, or adapting your designs to several sizes, your existing credit balance now goes double the distance.</p>
`,fields:{date:`2026-08-04T00:00:00.000Z`,shortId:`2026-08-04`,slug:`2026-08-04-2x-ai-generations`},frontmatter:{title:`2× AI generations for everyone`,video:{name:`2x-AI-generations.mp4`,publicURL:`https://assets.jitter.video/2x-AI-generations.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today's template drop is built around color palettes. From punchy stacks to playful reveals, these templates are made for showcasing brand kits, style guides, and identity presentations with energy and structure. <a href="https://jitter.video/templates/color-palettes/">Explore the new collection here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>AI credit visibility: You can now check your remaining AI credits and their reset date in the AI chat or workspace settings.</li>
<li>Per-teammate AI credits: Each workspace member now gets their own AI credits, so one person doesn't use up the whole workspace's allowance.</li>
<li>Smoother AI chat handoff: When an agent is done with a task, the chat no longer grabs focus, so you can keep editing with shortcuts right away.</li>
</ul>
`,fields:{date:`2026-07-28T00:00:00.000Z`,shortId:`2026-07-28`,slug:`2026-07-28-color-palette-templates`},frontmatter:{title:`Template collection: Color palettes`,video:{name:`color-palette-templates.mp4`,publicURL:`https://assets.jitter.video/color-palette-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now generate hundreds of video variations at once with CSV import. Define your text and image overrides in a spreadsheet, drop it onto the canvas, and Jitter will create a scene for every row based on your original artboard.</p>
<ol>
<li>Right-click your scene and choose <em>Copy as</em> → <em>Download as CSV</em> to get a pre-filled template with your layer names as columns.</li>
<li>Fill in a row per variation. Text layers take the replacement copy directly, and image layers take a filename (images must sit in the same folder as the CSV).</li>
<li>Back in Jitter, make sure the scene you'd like to create variations for is selected.</li>
<li>Drag the CSV and images onto the canvas to generate the new scenes. If your file has any blank cells, Jitter will keep the original content for respective layers.</li>
</ol>
<p>Bulk Create is perfect for producing big ad campaigns, localized versions of your content, or any other type of animations at scale in a fraction of the time.</p>
<h2>Other improvements</h2>
<ul>
<li>Stock media in AI chat: Jitter AI can now search and pull in stock images and videos (via Pixabay and Pexels) right from the design chat. Simply describe the media you're looking for, and the agent will find it for you and add it to your scene.</li>
</ul>
`,fields:{date:`2026-07-21T00:00:00.000Z`,shortId:`2026-07-21`,slug:`2026-07-21-bulk-create-csv-import`},frontmatter:{title:`Bulk Create`,video:{name:`bulk-create.mp4`,publicURL:`https://assets.jitter.video/bulk-create.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now animate letter spacing on text: great for kinetic typography, emphasis reveals, and giving titles a bit more personality.</p>
<p>Here's how to use letter spacing animation:</p>
<ol>
<li>Select the text layer you'd like to animate.</li>
<li>Click <em>New Animation</em>, go to the <em>Custom</em> tab, and choose <em>Letter spacing</em>.</li>
<li>Set the <em>To</em> percentage to define the target spacing. Optionally, you can also set an <em>Initial value</em> to control where the animation starts.</li>
</ol>
<p>That's it! Now you have one more simple way to add rhythm and motion to your type.</p>
<h2>Other improvements</h2>
<ul>
<li>Hide timeline operations: Click the 👁️ icon next to an operation or group in the timeline to hide it from playback.</li>
</ul>
`,fields:{date:`2026-07-17T00:00:00.000Z`,shortId:`2026-07-17`,slug:`2026-07-17-letter-spacing-animations`},frontmatter:{title:`Letter spacing animations`,video:{name:`letter-spacing-16.10.mp4`,publicURL:`https://assets.jitter.video/letter-spacing-16.10.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now ask Jitter to create anything with Superagents. Great for remixing templates, animating complex scenes from scratch, or turning one asset into a full campaign with a variety of sizes, formats, and localized versions.</p>
<p>Here's how to use agents:</p>
<ol>
<li>Select a scene on the canvas and click the ✨ icon in the top right corner.</li>
<li>Pick a shortcut (like <em>Resize</em>, <em>Translate</em>, <em>Rename layers</em>, or <em>Clean up timeline</em>) for quick actions.</li>
<li>Or open AI chat and describe anything you want: from small design tweaks to complex animations.</li>
</ol>
<p>Everything you create with agents stays fully editable, so you can refine and iterate until it looks exactly the way you imagined.</p>
<p>When your animation is ready, ask Jitter for more sizes, formats, languages, or copy variations, and batch export everything in one click.</p>
`,fields:{date:`2026-07-09T00:00:00.000Z`,shortId:`2026-07-09`,slug:`2026-07-09-ai-agents`},frontmatter:{title:`Jitter AI: Superagents`,video:{name:`ai-agents.mp4`,publicURL:`https://assets.jitter.video/ai-agents.mp4`},videoHasAudio:!0,image:null}},{html:`<p>You can now add effects and shaders in Jitter in a click with the new <em>Effects</em> panel. A lot of the effects you've been seeing around lately (like distortion, 3D flips, dithering, fluted glass, and many more) are now readily available for you to use.</p>
<p>Here's where you can find them:</p>
<ol>
<li>Select the layer you'd like to apply an effect to, switch to the <em>Animate</em> tab, and click on <em>Effects</em>.</li>
<li>Browse the effects by category (<em>Distortion</em>, <em>Post FX</em>, and <em>Utility</em>) and click on a shader of your choice to use it.</li>
<li>Tweak the settings to dial it in exactly how you want.</li>
<li>Need something custom? Try <em>AI effect</em> at the top to generate your own unique effects with just a prompt.</li>
</ol>
<p>That's it: now you've got dozens of new ways to make your animations stand out, all built right in.</p>
<h2>Other improvements</h2>
<ul>
<li>Ultra plan: Jitter now offers a new pricing tier for high-volume, AI-heavy workflows, with 6x the AI credits of the Pro plan. Learn more about Jitter Ultra <a href="https://jitter.video/pricing/">here</a>.</li>
<li>Lottie stroke fix: Lottie exports now preserve your stroke caps and joins: the rounded corners and ends you set in Jitter come through exactly as designed.</li>
<li>Slide and Mask fix: The Slide and Mask text effect now plays sequentially instead of overlapping, so each line animates cleanly one after the other.</li>
</ul>
`,fields:{date:`2026-06-30T00:00:00.000Z`,shortId:`2026-06-30`,slug:`2026-06-30-effects-shaders`},frontmatter:{title:`Effects and shaders`,video:{name:`effects-shaders.mp4`,publicURL:`https://assets.jitter.video/effects-shaders.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Meet The Harvest: a set of 7 templates designed for modern food &#x26; drink brands. From logo reveals and animated product labels to kinetic type and packaging-inspired motion, these templates are a great starting point for social media content, ad campaigns, and elevated brand storytelling. <a href="https://jitter.video/templates/the-harvest/">Explore the new collection here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Template search: Our <a href="https://jitter.video/templates/">template gallery</a> is now searchable. Simply type what you're looking for and quickly find the template you need.</li>
</ul>
`,fields:{date:`2026-06-22T00:00:00.000Z`,shortId:`2026-06-22`,slug:`2026-06-22-the-harvest`},frontmatter:{title:`Template collection: The Harvest`,video:{name:`the-harvest.mp4`,publicURL:`https://assets.jitter.video/the-harvest.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now add background blur to any layer: great for readable text panels over busy imagery, frosted overlays, and adding depth to your scenes. Here's how to use background blur:</p>
<ol>
<li>Select a layer on the canvas.</li>
<li>In the <em>Design</em> tab, check the <em>Background blur</em> box.</li>
<li>Set the <em>Radius</em> to control blur strength, and <em>Blend</em> to control how much of the underlying layer shows through.</li>
</ol>
<p>It's a quick way to soften whatever sits behind a layer, so your foreground always stays in focus.</p>
<h2>Other improvements</h2>
<ul>
<li>Trust Center: We now have a dedicated Trust Center — a home for our security, privacy, and compliance practices.</li>
<li>Faster transparent export: We've improved the tech behind how transparent WebM export is handled, making it a lot faster than before.</li>
</ul>
`,fields:{date:`2026-06-16T00:00:00.000Z`,shortId:`2026-06-16`,slug:`2026-06-16-background-blur`},frontmatter:{title:`Background blur`,video:{name:`background-blur.mp4`,publicURL:`https://assets.jitter.video/background-blur-16-9.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now animate numbers as counters in Jitter: great for countdowns, growing stats, and any moment where numbers need to stand out. Here's how to use counters:</p>
<ol>
<li>Add a text layer with a number on the canvas — that number will be the initial state of your counter.</li>
<li>In the <em>Animate</em> tab, click <em>Custom</em> and find <em>Counter</em> in the <em>Text</em> section.</li>
<li>Set the <em>From</em> (where the counter will start), <em>To</em> (what it will count up or down to), and <em>Step</em> (the interval it will counts at) values, choose the effect for the transition, and adjust the duration of your animation if needed.</li>
<li>That's it — you've just created a counter!</li>
</ol>
<p>Counters handle just about any number format: integers, decimals, negatives, percentages, and values with units (like $42 or 1,234.50kg).</p>
<h2>Other improvements</h2>
<ul>
<li>Image support in Jitter AI: You can now use images when generating AI effects. Simply paste or drop any image into the chat to share references and examples.</li>
<li>Better timeline drag'n'drop: Moving operations and groups in the timeline is now a lot smoother with a drop line indicator and auto-scroll.</li>
</ul>
`,fields:{date:`2026-06-10T00:00:00.000Z`,shortId:`2026-06-10`,slug:`2026-06-10-counters`},frontmatter:{title:`Counters`,video:{name:`counters.mp4`,publicURL:`https://assets.jitter.video/counters-16.9.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now create and reuse components across your file! Perfect for keeping logos, CTAs, and other recurring elements consistent across format and design variations, or composing complex multi-scene montages where every scene stays easy to edit.</p>
<p>Here's how to use components:</p>
<ol>
<li>Select any element (or scene) on the canvas, right-click it, and hit <em>Create component</em>.</li>
<li>Copy your component and paste it into any scene in your file.</li>
<li>That's it! Whenever you edit the component, all instances will update automatically.</li>
</ol>
<p>This is the first version of components, and for now they're file-level. Next up: components you can reuse across your entire workspace.</p>
<h2>Other improvements</h2>
<ul>
<li>Staggering: You can now apply staggered timing across layers directly from the timeline by selecting several operations and right-clicking them.</li>
<li>Drag to adjust inspector values: You can now click and drag on any number field in the right-hand sidebar to adjust its value, instead of typing or using arrows.</li>
<li>Live font preview: Hover over any font in the font picker to preview it live on the canvas.</li>
</ul>
`,fields:{date:`2026-06-02T00:00:00.000Z`,shortId:`2026-06-02`,slug:`2026-06-02-components`},frontmatter:{title:`Components`,video:{name:`components.mp4`,publicURL:`https://assets.jitter.video/components.mp4`},videoHasAudio:!0,image:null}},{html:`<p>You can now use the glass effect in Jitter: both as a static effect in the <em>Design</em> tab and an animation in <em>Animate</em>.</p>
<p>Dial in refraction, depth, dispersion, frost, and more settings to get everything from subtle frosted UI to rich, refractive glass. Then animate each of those settings to create fluid, realistic transitions.</p>
<p>Here's how to use it:</p>
<ol>
<li>Select an element in your file you'd like to apply the glass effect to. The effect works best with shapes and text laid over a non-transparent background.</li>
<li>Go to the <em>Design</em> tab on the right and find <em>Glass</em> (or go to <em>Animate</em> → <em>New animation</em> → <em>Custom</em> → <em>Glass</em> for the animated version of the effect).</li>
<li>Adjust <em>Refraction</em> to control how much the glass bends what's behind it.</li>
<li>Use <em>Depth</em> for the sense of thickness and <em>Dispersion</em> for chromatic color separation.</li>
<li>Set <em>Frost</em> to add blur to the glass surface.</li>
<li>Fine-tune <em>Light intensity</em> and <em>Light angle</em> to control the highlight.</li>
<li>Use <em>Blend</em> to mix the glass effect with the element's original appearance.</li>
</ol>
`,fields:{date:`2026-05-19T00:00:00.000Z`,shortId:`2026-05-19`,slug:`2026-05-19-glass-effect`},frontmatter:{title:`Glass effect`,video:{name:`glass.mp4`,publicURL:`https://assets.jitter.video/glass-16.9.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today we're launching Jitter AI: an unlimited set of creative tools you can build yourself with just a prompt.</p>
<p>Most design tools give you a fixed set of capabilities you have to work within. Jitter AI flips that. Simply describe the creative tool you need (such as a fluted glass background, a ripple effect, a glitch transition, a 3D rotation, or a card flip), and Jitter will build it for you, right inside the interface you already know.</p>
<p>The tools you build aren't one-offs. You can refine them, reuse them across layers and files, and share with your team so everyone can produce on-brand animated assets in minutes.</p>
<p>Here's how it works.</p>
<ol>
<li>Select the layer or group you'd like to animate on the canvas.</li>
<li>In the right-hand sidebar, switch to the <em>Animate</em> tab.</li>
<li>Click <em>Animate with AI</em> and type what you'd like to happen (e.g., "add a dithering effect" or "create an animation with a pixelated effect").</li>
</ol>
<p>In a few seconds, Jitter will generate the custom effect for you. From there, you can tweak the result by refining your prompt, and adjust the animation parameters manually if you like.</p>
<p>With Jitter AI, we're also launching a <a href="https://jitter.video/templates/jitter-ai/">set of brand new templates</a> created with its help for you to explore, get inspired by, and remix.</p>
<h2>Other improvements</h2>
<ul>
<li>Artboard to PNG: You can now download your artboards as PNGs by right-clicking them and selecting <em>Copy as...</em> .</li>
</ul>
`,fields:{date:`2026-05-13T00:00:00.000Z`,shortId:`2026-05-13`,slug:`2026-05-13-animate-with-ai`},frontmatter:{title:`Jitter AI`,video:{name:`ai-shader.mp4`,publicURL:`https://assets.jitter.video/ai-shader.mp4`},videoHasAudio:!0,image:null}},{html:`<p>If you're working with multiple artboards (design variations, different sizes, or several languages), exporting just became a lot faster. You can now select the artboards you need and export them all at once in a click.</p>
<p>Here's how to use batch export:</p>
<ol>
<li>In your Jitter file, select the artboards you'd like to export.</li>
<li>Click the <em>Export</em> button in the top right corner.</li>
<li>Choose your export format.</li>
<li>You'll land on the export page with all of your selected files exported. From here, you can further adjust the export settings, choose to download some of the scenes individually, or simply hit the <em>Download</em> button to save them all to your device.</li>
</ol>
<p>Batch export is available on the Jitter Max plan.</p>
<h2>Other improvements</h2>
<ul>
<li>Smoother Figma import: Figma imports now carry over line cap and join styles exactly as designed.</li>
<li>Bug fix: Fixed an issue where files with long text layers could be slow to open.</li>
</ul>
`,fields:{date:`2026-05-06T00:00:00.000Z`,shortId:`2026-05-06`,slug:`2026-05-06-batch-export`},frontmatter:{title:`Batch export`,video:{name:`batch-export.mp4`,publicURL:`https://assets.jitter.video/batch-export.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now add organic, wave-like distortion to your elements in Jitter. Displacement shaders let you create animation distortion effects using amplitude, offset, and repeat controls for both the initial state and the animated state. It's a powerful way to create fluid motion, organic transitions, reveal animations, and ambient backgrounds.</p>
<p>Here's how to use the new feature:</p>
<ol>
<li>Select the element you'd like to animate on the canvas.</li>
<li>In the right-hand sidebar, switch to the <em>Animate</em> tab.</li>
<li>Click <em>Add animation</em> and choose <em>Displacement</em>.</li>
<li>Set the <em>Initial value</em> by tweaking <em>Amplitude</em>, <em>Offset</em>, and <em>Repeat</em> to define where the distortion starts.</li>
<li>Below that, set your target values for the same controls — this is where the distortion will end up after the animation plays.</li>
<li>Set the <em>Direction</em> to <em>Horizontal</em>, <em>Vertical</em>, or <em>Both</em>.</li>
<li>Adjust <em>Duration</em> and <em>Easing</em> to control how the transition feels.</li>
</ol>
`,fields:{date:`2026-04-20T00:00:00.000Z`,shortId:`2026-04-20`,slug:`2026-04-20-displacement-shaders`},frontmatter:{title:`Displacement shaders`,video:{name:`displacement-shaders.mp4`,publicURL:`https://assets.jitter.video/displacement-shaders.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now adjust each corner radius of a shape separately in Jitter: great for designing playful buttons, cards, speech bubbles, and other elements that aren’t meant to be perfectly symmetrical.</p>
<p>Here’s how to use independent corner radius:</p>
<ol>
<li>Select a shape on the canvas.</li>
<li>In the right-hand sidebar, make sure you're in the <em>Design</em> tab and find the <em>Corner</em> section.</li>
<li>Click on the corner radius icon to switch from a linked radius to independent corner editing.</li>
<li>Add the radius value for each corner.</li>
</ol>
<p>That's it! It’s an easy way to make shapes feel more custom without having to recreate them as vectors.</p>
<h2>Other improvements</h2>
<ul>
<li>Bug fix: Fixed an issue where adding an <em>In</em> preset to an object after an <em>Out</em> preset could cause it to disappear.</li>
</ul>
`,fields:{date:`2026-04-09T00:00:00.000Z`,shortId:`2026-04-09`,slug:`2026-04-09-independent-corner-radius`},frontmatter:{title:`Independent corner radius`,video:{name:`independent-corner-radius.mp4`,publicURL:`https://assets.jitter.video/independent-corner-radius.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now lets you create advanced custom shapes made up of multiple parts and holes. You can build (or import from Figma) compound shapes with multiple paths, including inner cutouts: perfect for detailed icons, illustrations, and more intricate morph animations.</p>
<p>Here’s how to get started with the improved pen tool:</p>
<ol>
<li>Select the pen tool in the top toolbar.</li>
<li>Click to add points and draw your first path. Drag to reposition points, or drag and hold <kbd>⌘</kbd> (<kbd>Ctrl</kbd> on Windows) to create curves.</li>
<li>Add more paths to build extra parts or holes inside the same shape.</li>
<li>Finish drawing to combine everything into a single editable shape.</li>
<li>Animate it like any other shape in Jitter (including morphing).</li>
</ol>
<h2>Other improvements</h2>
<ul>
<li>Timeline panning: In addition to scrolling, you can now click and drag to move through the timeline.</li>
<li>Accented letters: You can now add accented characters directly from the tooltip when editing text.</li>
<li>Improved distance guides: Distance lines and badges now stay within the viewport so they're easier to read while editing.</li>
<li>Layer order shortcuts: You can now use keyboard shortcuts to reorder layers: <kbd>]</kbd> to bring to front, <kbd>[</kbd> to send to back, <kbd>⇧ ⌘ ]</kbd> to bring forward , and <kbd>⇧ ⌘ [</kbd> to send backward.</li>
<li>Batch missing font replacement: If you manually replace one missing font in Jitter, we'll also update other text layers that use the same font in batch.</li>
</ul>
`,fields:{date:`2026-04-01T00:00:00.000Z`,shortId:`2026-04-01`,slug:`2026-04-01-improved-pen-tool-for-advanced-shapes`},frontmatter:{title:`Improved pen tool`,video:{name:`pen-tool.mp4`,publicURL:`https://assets.jitter.video/pen-tool.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now supports custom text effects! Build fully custom text animations and reuse them across files to keep your motion consistent and on-brand.</p>
<p>Here’s how to get started with custom text effects:</p>
<ol>
<li>Select a text layer on the canvas.</li>
<li>In the right-hand sidebar, make sure you're in the <em>Animate</em> tab.</li>
<li>Depending on the kind of animation you're building, go to the <em>In</em> or <em>Out</em> tab and select <em>Custom</em>.</li>
<li>Create your custom effect by defining its movement, rotation, scale, opacity, acceleration, duration, and more.</li>
</ol>
`,fields:{date:`2026-03-18T00:00:00.000Z`,shortId:`2026-03-18`,slug:`2026-03-18-custom-text-effects`},frontmatter:{title:`Custom text effects`,video:{name:`custom-text-effects.mp4`,publicURL:`https://assets.jitter.video/custom-text-effects.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Managing Jitter files with many layers just got a little smoother. You can now quickly hide (or show) and lock (or unlock) multiple layers in one sweep.</p>
<p>Here's how it works:</p>
<ol>
<li>In the layer list (the left-hand panel in your Jitter file), click and hold the hide or lock icon next to any layer.</li>
<li>Drag down across other layers.</li>
<li>Release to hide/show or lock/unlock all selected layers in one go.</li>
</ol>
`,fields:{date:`2026-03-11T00:00:00.000Z`,shortId:`2026-03-11`,slug:`2026-03-11-multi-layer-hide-lock`},frontmatter:{title:`Multi-layer hide and lock`,video:{name:`multi-layer-hide-lock.mp4`,publicURL:`https://assets.jitter.video/multi-layer-hide-lock.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Prompting is now part of Image to Video in Jitter! You can now tweak the auto-generated prompt or replace it completely to get exactly the video you want.</p>
<p>Here's how you can write your own Image to Video prompt:</p>
<ol>
<li>Open your Jitter file and select the image you'd like to generate a video from.</li>
<li>In the sidebar on the right, go to the <em>Animate</em> tab.</li>
<li>Click <em>View and edit prompt</em>.</li>
<li>Edit the generated prompt (or write your own) and click <em>Generate video</em>.</li>
</ol>
`,fields:{date:`2026-03-03T00:00:00.000Z`,shortId:`2026-03-03`,slug:`2026-03-03-image-to-video-prompting`},frontmatter:{title:`Prompting: Image to video`,video:{name:`image-to-video-prompting.mp4`,publicURL:`https://assets.jitter.video/image-to-video-prompting.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today we're launching Jitter for Figma Draw! You can now import your Figma Draw designs into Jitter in a click and start animating them right away. Everything will be imported pixel-perfect, including:</p>
<ul>
<li>Variable strokes</li>
<li>Brushes</li>
<li>Patterns</li>
</ul>
<p>Here's how you can get started with Jitter for Figma Draw:</p>
<ol>
<li><a href="https://www.figma.com/community/plugin/961270034818256057/jitter-animation-for-figma">Install Jitter's Figma plugin</a> if you don't have it yet.</li>
<li>In Figma Draw, select the frame(s) you'd like to export and click the <em>Copy</em> button on the plugin.</li>
<li>Click <em>Open in Jitter</em> on the plugin to import your design.</li>
<li>Animate! ✨</li>
</ol>
`,fields:{date:`2026-02-25T00:00:00.000Z`,shortId:`2026-02-25`,slug:`2026-02-25-figma-draw-plugin`},frontmatter:{title:`Figma Draw plugin`,video:{name:`figma-draw.mp4`,publicURL:`https://assets.jitter.video/figma-draw.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today's template drop is built around blend modes: from bold overlays to subtle texture, light leaks, and color shifts, this template set makes it easy to get richer visuals fast. <a href="https://jitter.video/templates/blend-modes/">Explore the new collection here</a>.</p>
`,fields:{date:`2026-02-17T00:00:00.000Z`,shortId:`2026-02-17`,slug:`2026-02-17-blend-modes-templates`},frontmatter:{title:`Template collection: Blend modes`,video:{name:`image-to-video.mp4`,publicURL:`https://assets.jitter.video/20260217-blend-modes.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now add movement and ambience to your animations by turning any image into a video right in Jitter! Simply upload your asset, and Jitter will instantly generate a short video clip from it with the help of AI.
Use it to add motion and depth to static backgrounds, create quick clips from product shots and brand visuals, and make your scenes feel more alive with subtle movement.</p>
<p>Here's where you can find the new feature:</p>
<ol>
<li>Open your Jitter file and select the image you'd like to generate a video from.</li>
<li>In the sidebar on the right, go to the <em>Animate</em> tab and click <em>Generate video</em>.</li>
</ol>
<p>In a few moments, our AI assistant Oli will generate a video clip for your and replace the image with the newly created video.</p>
`,fields:{date:`2026-02-10T00:00:00.000Z`,shortId:`2026-02-10`,slug:`2026-02-10-image-to-video`},frontmatter:{title:`Image to video`,video:{name:`image-to-video.mp4`,publicURL:`https://assets.jitter.video/image-to-video_16.9.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today’s template drop is all about buttons, toggles, menus, and delightful micro-interactions. From subtle glows to liquid glass effects to cursor-traced hovers, these are perfect for sparking interaction and engagement across social media, ads, and interfaces. <a href="/templates/the-click/">Explore the new templates here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Brainstorm fix: Fixed an issue where AI Brainstorm would not launch on some canvases.</li>
<li>Unsaved changes warning: Added a warning message if you try to leave the editor with unsaved local changes.</li>
<li>Instagram preset update: Updated the Instagram post size preset from 1:1 to 4:5.</li>
</ul>
`,fields:{date:`2026-01-28T00:00:00.000Z`,shortId:`2026-01-28`,slug:`2026-01-28-the-click`},frontmatter:{title:`Template collection: The Click`,video:{name:`the-click.mp4`,publicURL:`https://assets.jitter.video/the-click_16.9.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now lets you do quick calculations directly in numeric fields! Just type an arithmetic expression using <em>+</em>, <em>–</em>, <em>*</em>, or <em>/</em> in any numeric field in the <em>Design</em> or <em>Animate</em> tab, and the field will instantly calculate the value for you. This makes small adjustments way faster, whether you want to nudge a layer 10px to the right by typing <em>+10</em> in <em>Position</em>, instantly make an animation snappier with <em>/2</em> in <em>Duration</em>, or double text size by using <em>*2</em> in <em>Font size</em>.</p>
`,fields:{date:`2026-01-21T00:00:00.000Z`,shortId:`2026-01-21`,slug:`2026-01-21-formulas-in-input-fields`},frontmatter:{title:`Formulas in input fields`,video:{name:`formulas-in-input-fields.mp4`,publicURL:`https://assets.jitter.video/formulas-in-input-fields.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today we're shipping a set of templates built around gradients.
From ambient backgrounds to dynamic transitions and playful type, these are perfect for adding dimension and character to your designs.
<a href="https://jitter.video/templates/gradients/">Explore the new templates here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Smoother collaboration: Live collaboration is more stable, with easier recovery if your connection drops.</li>
<li>Easier text SVG updates: We fixed an issue where updating the font in text SVG (text imported from Figma as SVG due to a missing font) could change text size, and made conversions from text SVGs to editable text layers more robust.</li>
<li>Improved export stability: Exports are now more reliable, with fewer failures and better handling if something doesn’t work on the first try.</li>
</ul>
`,fields:{date:`2025-12-30T00:00:00.000Z`,shortId:`2025-12-30`,slug:`2025-12-30-gradient-templates`},frontmatter:{title:`Template collection: Gradients`,video:{name:`gradient-templates.mp4`,publicURL:`https://assets.jitter.video/gradient-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Meet <em>The Route</em>: a set of 9 templates designed for modern travel brands.
From destination promos and logo reveals to virtual boarding passes and animated flight trackers, these templates are a great starting point for bringing travel stories to life.
Use them for destination marketing, ad campaigns, and elevated brand storytelling.
<a href="https://jitter.video/templates/the-route/">Explore the new templates here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Better operation resizing: Pressing <kbd>⌥</kbd> (Mac) or <kbd>Alt</kbd> (Windows) now resizes timeline operations symmetrically.</li>
<li>Smoother focusing: Double-clicking a layer's icon in the layer list now brings the focus to the layer with a smoother transition.</li>
<li>Loop by default: Timeline playback now loops automatically.</li>
<li>New shortcut: Pressing <kbd>M</kbd> now toggles between <em>Design</em> and <em>Animate</em> modes.</li>
<li>Handy shortcuts: Keyboard shortcuts now appear in toolbar tooltips.</li>
<li>Improved file loading: Files now open without flashing an empty frame.</li>
<li>Drag &#x26; drop fix: Dragging a layer now accurately matches mouse movement.</li>
<li>Team invite fix: Fixed an issue where some team invites incorrectly showing as “not found”.</li>
</ul>
`,fields:{date:`2025-12-02T00:00:00.000Z`,shortId:`2025-12-02`,slug:`2025-12-02-the-route-travel-templates`},frontmatter:{title:`Template collection: The Route`,video:{name:`the-route-travel-templates.mp4`,publicURL:`https://assets.jitter.video/the-route-travel-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Kickstart a project with quick motion ideas and explore several animation directions in seconds with AI Brainstorm.
Brainstorm lets you instantly turn static designs into animation drafts, ready for you to tweak and refine.</p>
<p>Here's how to use Brainstorm:</p>
<ol>
<li>Open your Jitter file and click the ✨ icon in the top right corner of your artboard to open the AI menu.</li>
<li>Pick a mood (playful, bold, soft, elegant, or cinematic) to generate a draft.</li>
<li>Let the magic happen!</li>
</ol>
<p>In a few seconds, our AI assistant Oli will create a fully editable animation for you, ready to customize, polish, and make fully yours.</p>
`,fields:{date:`2025-11-25T00:00:00.000Z`,shortId:`2025-11-25`,slug:`2025-11-25-ai-brainstorm`},frontmatter:{title:`AI brainstorm`,video:{name:`ai-brainstorm.mp4`,publicURL:`https://assets.jitter.video/ai-brainstorm.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now supports blend modes! You can use them to add depth, texture, and lighting effects to your designs by controlling how layers interact.</p>
<p>Try them out to:</p>
<ul>
<li>Design playful type animations where the text interacts with the background</li>
<li>Add natural glows, highlights, and shadows</li>
<li>Bring in grain, texture, or noise to give your designs a tactile feel</li>
<li>Recolor images and videos without losing detail</li>
<li>Create translucent, glass-like effects</li>
</ul>
<p>Here’s how to get started with blend modes:</p>
<ol>
<li>Select any layer on the canvas.</li>
<li>In the right sidebar, make sure you're in the <em>Design</em> tab and scroll to the <em>Opacity</em> section.</li>
<li>Click on the drop icon and choose an option (e.g. <em>Multiply</em>, <em>Screen</em>, <em>Overlay</em>).</li>
<li>Experiment with different modes to see how your layer interacts with the ones beneath it.</li>
</ol>
`,fields:{date:`2025-11-04T00:00:00.000Z`,shortId:`2025-11-04`,slug:`2025-11-04-blend-modes`},frontmatter:{title:`Blend modes`,video:{name:`blend-modes.mp4`,publicURL:`https://assets.jitter.video/blend-modes.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today we’re launching <em>The Prompt</em>, a set of 6 templates built for AI companies.
From chat interfaces and animated buttons to generation flows, these templates are made to bring your AI features to life.
Use them to showcase new capabilities, run product ads, or illustrate real AI workflows, from chat replies to image outputs.
<a href="https://jitter.video/templates/the-prompt/">Explore the new templates here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Improved resource accessibility: Jitter files now load more reliably for users on corporate networks or VPNs.</li>
<li>Smoother artboard zoom: Camera movement is now smoother when focusing on an artboard, making navigation feel more natural.</li>
</ul>
`,fields:{date:`2025-10-28T00:00:00.000Z`,shortId:`2025-10-28`,slug:`2025-10-28-the-prompt-ai-templates`},frontmatter:{title:`Template collection: The Prompt`,video:{name:`the-prompt-ai-templates.mp4`,publicURL:`https://assets.jitter.video/the-prompt-ai-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today we're launching Jitter for Figma Buzz!
You can now import your Figma Buzz designs straight into Jitter in a click and start animating them right away.
Perfect for adding motion to your social media posts, display ads, marketing materials, and brand assets.</p>
<p>Here's how you can get started with Jitter for Figma Buzz:</p>
<ol>
<li><a href="https://www.figma.com/community/plugin/961270034818256057/jitter-animation-for-figma">Install Jitter's Figma plugin</a> if you don't have it yet.</li>
<li>In Figma Buzz, select the frame(s) or you'd like to export and click the <em>Copy</em> button on the plugin.</li>
<li>Click <em>Open in Jitter</em> in the plugin to import your design.</li>
<li>Animate! ✨</li>
</ol>
`,fields:{date:`2025-10-23T00:00:00.000Z`,shortId:`2025-10-23`,slug:`2025-10-23-figma-buzz-plugin`},frontmatter:{title:`Figma Buzz plugin`,video:{name:`figma-buzz-plugin.mp4`,publicURL:`https://assets.jitter.video/figma-buzz-plugin.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today we’re launching <em>The Track</em>, a set of 5 templates built for sport and fitness brands: from training apps and wearable tech to activewear labels and workout spaces.</p>
<p>Use these templates to announce new launches, celebrate milestones with your customers, or run ad campaigns with motion that's bold, high-tempo, and built to stop the scroll. <a href="https://jitter.video/templates/new/">Try the new templates here</a>.</p>
`,fields:{date:`2025-10-07T00:00:00.000Z`,shortId:`2025-10-07`,slug:`2025-10-07-sport-and-fitness-templates`},frontmatter:{title:`Template collection: The Track`,video:{name:`sport-and-fitness-templates.mp4`,publicURL:`https://assets.jitter.video/sport-and-fitness-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now lets you add (and animate!) gradients to strokes. Outline your shapes, text, and other elements with smooth linear or radial blends, then bring them to life with smooth transitions. Perfect for subtle accents and branded details.</p>
<p>Here’s how to get started with stroke gradients:</p>
<ol>
<li>Select a layer on the canvas.</li>
<li>In the <em>Design</em> tab, check the box next to <em>Stroke</em> and adjust its weight.</li>
<li>Click the stroke color, then switch to the <em>Linear</em> or <em>Radial</em> tab to apply a gradient.</li>
<li>To animate the gradient, go to the <em>Animate</em> tab, click <em>Custom</em>, and select <em>Stroke</em>.</li>
<li>Adjust gradient type and color stops until you get the perfect look.</li>
</ol>
<h2>Other improvements</h2>
<ul>
<li>Bug fix: Fixed an issue on mobile where the player wouldn’t be shown.</li>
<li>Downloadable assets: You can now download your original media from Jitter by clicking on the <em>...</em> next to the <em>Replace media</em> button.</li>
<li>More reliable collaboration: All workspace files have been migrated to a faster, more reliable system for better sync and performance.</li>
<li>Stroke gradient import: You can now import gradient strokes from Figma seamlessly using the plugin.</li>
</ul>
`,fields:{date:`2025-09-30T00:00:00.000Z`,shortId:`2025-09-30`,slug:`2025-09-30-gradients-on-strokes`},frontmatter:{title:`Gradients on strokes`,video:{name:`gradients-on-strokes.mp4`,publicURL:`https://assets.jitter.video/gradients-on-strokes.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Meet <em>The Stack</em> — our new collection of 6 templates designed for tech companies and startups.
Whether you’re working on a video for a feature launch, a social media reel, or a company announcement, The Stack gives you a strong starting point that feels modern, polished, and scalable.
<a href="https://jitter.video/templates/new/">Explore The Stack</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Improved undo/redo: We've fixed several undo/redo issues in text editing (with full and partial selection).</li>
<li>Smoother rendering: Rendering is now smoother and more reliable, especially in zoomed-out views and with hidden elements.</li>
</ul>
`,fields:{date:`2025-09-09T00:00:00.000Z`,shortId:`2025-09-09`,slug:`2025-09-09-tech-templates`},frontmatter:{title:`Template collection: The Stack`,video:{name:`tech-templates.mp4`,publicURL:`https://assets.jitter.video/tech-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>We just dropped a new batch of templates that make the most of our recent product update: pen tool and morphing.
From fluid icon animations to seamless shape and text morphs, use these templates to create motion that’s flexible, dynamic, and uniquely yours.
<a href="https://jitter.video/templates/new/">Try them out here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Bug fix: Fixed a crash that could occur when resizing instant (zero-duration) operations.</li>
<li>Bug fix: Fixed a crash caused by negative audio or video duration in the timeline.</li>
<li>Bug fix: Fixed an issue where shapes could lose their opacity when modified with the pen tool.</li>
</ul>
`,fields:{date:`2025-08-26T00:00:00.000Z`,shortId:`2025-08-26`,slug:`2025-08-26-pen-tool-templates`},frontmatter:{title:`Pen tool & morph templates`,video:{name:`pen-tool-templates.mp4`,publicURL:`https://assets.jitter.video/pen-tool-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Exports with video just got much faster! We've rebuilt our export system at a lower level: video exports are now up to 5x faster and much lighter on memory, making working on big, video-heavy projects smoother than ever.</p>
<h2>Other improvements</h2>
<ul>
<li>Bug fix: We've fixed an issue that could cause export to fail for anonymous users. Exports now work seamlessly even if you’re not signed in.</li>
</ul>
`,fields:{date:`2025-08-19T00:00:00.000Z`,shortId:`2025-08-19`,slug:`2025-08-19-faster-export`},frontmatter:{title:`Faster export`,video:{name:`faster-export.mp4`,publicURL:`https://assets.jitter.video/faster-export.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now lets you bring typography to life with gradients! Create custom color blends and bring them to life with smooth gradient transitions — perfect for bold titles and branded typography.</p>
<p>Here’s how to get started with text gradients:</p>
<ol>
<li>Select a text layer on the canvas.</li>
<li>To fill a text with a gradient, make sure you're in the <em>Design</em> tab and click on the color in the <em>Fill</em> section.</li>
<li>In the <em>Linear</em> or <em>Radial</em> tab, set up the gradient for your text.</li>
<li>To create a gradient animation, switch to the <em>Animate</em> tab and click <em>New animation</em> -> <em>Custom</em> -> <em>Color</em>.</li>
<li>Choose between linear and radial gradients and adjust color stops to create your perfect blend.</li>
</ol>
<h2>Other improvements</h2>
<ul>
<li>Bug fix: Fixed an issue where the selection box sometimes wouldn’t appear during rectangle selection.</li>
<li>Bug fix: Fixed a server export bug that could cause exporting files with special characters in their names to fail.</li>
<li>Bug fix: Improved comment input so words no longer break awkwardly in the middle — we now keep them intact whenever possible.</li>
</ul>
`,fields:{date:`2025-08-13T00:00:00.000Z`,shortId:`2025-08-13`,slug:`2025-08-13-text-gradients`},frontmatter:{title:`Text gradients`,video:{name:`text-gradients.mp4`,publicURL:`https://assets.jitter.video/text-gradients.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Meet <em>The Vault</em> — our new collection of 9 templates made for fintech and banking companies, perfect for product updates, demos, feature highlights, and more.
Whether you’re working on a social media reel, an ad, or a website animation, The Vault gives you a great starting point that feels sharp, credible, and clean.
<a href="https://jitter.video/templates/new/">Explore The Vault</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Bug fix: Fixed an issue where media files with special characters in their names could fail to import.</li>
</ul>
`,fields:{date:`2025-08-05T00:00:00.000Z`,shortId:`2025-08-05`,slug:`2025-08-05-fintech-templates`},frontmatter:{title:`Template collection: The Vault`,video:{name:`reel_16-9.mp4`,publicURL:`https://assets.jitter.video/reel_16-9.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Comments are live in Jitter! No more jumping between tools - speed up reviews by sharing and responding to feedback directly in your files.
Each comment is timestamped and synced across the canvas and timeline, so it’s always in context. And with @mentions, it’s easy to bring teammates into the conversation.</p>
<p>Here's how you can leave a comment in Jitter:</p>
<ol>
<li>In the top toolbar, click on the comment icon.</li>
<li>Move the timeline cursor to the point you want your comment to be linked to.</li>
<li>Click on the part of the canvas you'd like to comment on and type in your comment.</li>
</ol>
<p>That's it! Your comments will appear on the canvas, in the timeline, and in the right-hand panel that opens when you click the comment icon.</p>
`,fields:{date:`2025-07-29T00:00:00.000Z`,shortId:`2025-07-29`,slug:`2025-07-29-comments`},frontmatter:{title:`Comments`,video:{name:`comments.mp4`,publicURL:`https://assets.jitter.video/comments.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now supports the complete Google Fonts library — over 1,800 typefaces, fully integrated and ready to use in your designs. And when you import from Figma, your text layers come through exactly as they should — clean, consistent, and fully editable.</p>
<p>To help you navigate this expanded library, we’ve also revamped our font search. The new fonts search lets you quickly search through thousands of fonts to find the perfect typeface for any design instantly.</p>
<h2>Other improvements</h2>
<ul>
<li>Freeze last frame: You can now choose to hold the final frame of a video layer using the <em>Freeze last frame</em> option in the right-hand sidebar.</li>
<li>Bug fix: Fixed an issue where text layers could disappear when changing fonts.</li>
</ul>
`,fields:{date:`2025-07-16T00:00:00.000Z`,shortId:`2025-07-16`,slug:`2025-07-16-new-google-fonts`},frontmatter:{title:`New Google Fonts`,video:{name:`new-google-fonts.mp4`,publicURL:`https://assets.jitter.video/new-google-fonts.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now create custom shapes in Jitter with the new pen tool and bring them to life with powerful morph animations!
Draw your own shapes using anchor points and curves, then smoothly transition between any two shapes using morphing.</p>
<p>You can use the pen tool and morphing to:</p>
<ul>
<li>Design custom product animations, like looping loaders with fluid shape transitions</li>
<li>Animate a logo from a simple shape into the full mark — or morph it into a new identity for a launch or rebrand</li>
<li>Create playful text animations where letters transform seamlessly into shapes (or vice versa)</li>
<li>Smoothly transition UI elements between states, like buttons expanding into cards, or icons adapting as menus open</li>
</ul>
<p>Here's how to get started with the new features:</p>
<ol>
<li>Select the pen tool in the top toolbar.</li>
<li>Click on the canvas to create your first point, then click again to create another one and connect the two points with a straight line. Drag to reposition points, or drag and hold <kbd>⌘</kbd> (<kbd>Ctrl</kbd> on Windows) to turn lines into curves.</li>
<li>Select your shape and go to the <em>Animate</em> tab.</li>
<li>Click <em>New animation</em>, open the <em>Custom</em> tab, and choose <em>Morph</em>.</li>
<li>Edit the shape to create its final form — this updated shape will become the <em>To</em> value of your morph animation.</li>
</ol>
<h2>Other improvements</h2>
<ul>
<li>Faster-loading assets: Assets in image-heavy files now load much faster.</li>
<li>Highlight on hover: Hovering over a shape now highlights its outline, so you can easily see which layer you're about to select.</li>
<li>Bug fix: We've fixed a bug where scrolling the layer list would ocassionally scroll the canvas instead.</li>
</ul>
`,fields:{date:`2025-07-08T00:00:00.000Z`,shortId:`2025-07-08`,slug:`2025-07-08-pen-tool-and-morphing`},frontmatter:{title:`Pen tool and morphing`,video:{name:`pen-tool-and-morphing.mp4`,publicURL:`https://assets.jitter.video/pen-tool-and-morphing.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today, we're launching <em>The Edit</em> — a collection of 12 templates created for fashion and beauty brands.
Whether you're launching a new collection, showcasing products, or running cross-platform ads, these templates will help you brings sleek, elevated motion to every post.
<a href="https://jitter.video/templates/new/">Try them out here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Transparent video fix: We've fixed a bug that could lead to some animations with a transparent background to be exported without the transparency.</li>
<li>Better real-time collaboration: Workspace files with multiple editors in them now load more reliably.</li>
</ul>
`,fields:{date:`2025-06-17T00:00:00.000Z`,shortId:`2025-06-17`,slug:`2025-06-17-template-collection-the-edit`},frontmatter:{title:`Template collection: The Edit`,video:{name:`the-edit-templates.mp4`,publicURL:`https://assets.jitter.video/20250617-the-edit-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>We just dropped a new batch of templates that make the most of blur, one of our most requested creative features we recently shipped.
From dreamy transitions to smooth text reveals, use these templates to add depth, focus, and polish to your animations.
<a href="https://jitter.video/templates/new/">Try them out here</a>.</p>
<h2>Other improvements</h2>
<ul>
<li>Smoother teamwork: Real-time collaboration just got more reliable, with improved syncing and stability across shared files.</li>
<li>Anonymous export fix: We've fixed an issue that could prevent users without a Jitter account from exporting files.</li>
</ul>
`,fields:{date:`2025-06-03T00:00:00.000Z`,shortId:`2025-06-03`,slug:`2025-06-03-blur-templates`},frontmatter:{title:`Blur templates`,video:{name:`blur-templates.mp4`,publicURL:`https://assets.jitter.video/20250603-blur-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You now have full control over the movement of your layers with Bezier handles for curved paths. When you add a curve to a motion path, Bezier controls will let you pull and angle the curve on either side of a point to get the exact motion you want.</p>
<p>Here's where you can find the feature in Jitter:</p>
<ol>
<li>Select a layer you'd like to animate, switch to the <em>Animate</em> tab, click <em>New animation</em>, and select <em>Custom -> Move</em>.</li>
<li>Check the <em>Bezier controls</em> box.</li>
<li>Drag the handles to sculpt the curve exactly how you want it!</li>
</ol>
<p>Whether you're aiming for smooth, flowing motion or sharp, deliberate turns, Bezier handles give you the control to make it happen.</p>
<h2>Other improvements</h2>
<ul>
<li>Improved audio placement: Audio tracks will now be added at the current point on the timeline, and not at the beginning of your animation.</li>
<li>Bug fix: We've fixed a bug where the timeline could disappear after duplicating a template.</li>
</ul>
`,fields:{date:`2025-05-27T00:00:00.000Z`,shortId:`2025-05-27`,slug:`2025-05-27-bezier-controls-for-curved-paths`},frontmatter:{title:`Bezier controls for curved paths`,video:{name:`bezier-controls-curved-paths.mp4`,publicURL:`https://assets.jitter.video/bezier-controls-curved-paths.mp4`},videoHasAudio:!1,image:null}},{html:`<p>As an official <a href="https://config.figma.com/">Figma Config 2025</a> sponsor, we're proud to announce a batch of exclusive Config templates we created for attendees to showcase their time at the event.</p>
<p>Use these to let everyone know you’re in, share photos and highlights while you’re there, and post recaps after. Customize them by editing the text, changing the colors, replacing the images with your own photos, and choosing from a wide selection of Config stickers for a truly personal touch.</p>
<p>👉 <a href="https://jitter.video/community/config/">Remix them now</a></p>
`,fields:{date:`2025-05-05T00:00:00.000Z`,shortId:`2025-05-05`,slug:`2025-05-05-figma-config`},frontmatter:{title:`Figma Config 2025`,video:{name:`config-2025.mp4`,publicURL:`https://assets.jitter.video/config-2025.mp4`},videoHasAudio:!1,image:null}},{html:`<p>We just launched the new <a href="https://jitter.video/?noredir=1">Jitter website</a> — a fresh look that reflects how far we’ve come and where we’re headed next.
This launch marks a new chapter for our brand: a more confident voice, a stronger visual identity, and creativity front and center.
This is Jitter, leveled up.</p>
<h2>Other improvements</h2>
<ul>
<li>Faster Figma import: We've added caching to our Figma plugin, your designs will now import faster from Figma to Jitter.</li>
<li>Better file names: Files created via Figma import will now be named after your Figma files.</li>
<li>Bug fix: We've fixed a bug that would occasionally cause assets to disappear in the edit.</li>
<li>Fix a bug where video would not show in the effect gallery</li>
</ul>
`,fields:{date:`2025-04-08T00:00:00.000Z`,shortId:`2025-04-08`,slug:`2025-04-08-new-website`},frontmatter:{title:`New website`,video:{name:`new-website-2025.mp4`,publicURL:`https://assets.jitter.video/new-website-2025.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now export your easings as CSS!
Implementing product and web animations just got a lot easier — simply copy any easing (including custom ones, elastic, and bounce) and get the exact movement you designed in Jitter, ready to hand off to your dev team.</p>
<p>Here's how you can copy your easings in Jitter:</p>
<ol>
<li>Select a layer that's being animated and switch to the <em>Animate</em> tab.</li>
<li>Under <em>Animation</em>, click on the <em>Settings</em> icon next to <em>Easing</em>.</li>
<li>Click on <em>...</em> in the top right corner and select <em>Copy as CSS</em>.</li>
</ol>
<h2>Other improvements</h2>
<ul>
<li>More control over curved paths: You can now use precise Bezier controls to edit the path for the <em>Move</em> action.</li>
<li>New keyboard shortcut: Jump to a group's child in the timeline by hitting <kbd>Enter</kbd>, or go to the element's parent with <kbd>Shift ⇧</kbd> + <kbd>Enter</kbd>.</li>
<li>Improvement: New artboards are now added at the top of the layer list, like other layers.</li>
<li>Bug fix: We've fixed an issue that could prevent files imported from Figma from being exported correctly.</li>
<li>Bug fix: Unstable network connections no longer cause the editor to crash.</li>
</ul>
`,fields:{date:`2025-03-18T00:00:00.000Z`,shortId:`2025-03-18`,slug:`2025-03-18-css-easing-export`},frontmatter:{title:`CSS Easing export`,video:{name:`20250226-figma-plugin.mp4`,publicURL:`https://assets.jitter.video/easing-css.mp4`},videoHasAudio:!1,image:null}},{html:`<p>We’ve rebuilt our <a href="https://www.figma.com/community/plugin/961270034818256057/jitter-animation-for-figma">Figma plugin</a> from the ground up for pixel-perfect compatibility, better performance, and powerful new import features:</p>
<ul>
<li><strong>Figma Slides support</strong>: Import your Figma Slides decks into Jitter in just one click, just like you would in Figma.</li>
<li><strong>Multiselect</strong>: Select multiple layers or frames in Figma and import them all at once.</li>
<li><strong>Full file import</strong>: Quickly bring your entire Figma file onto Jitter's infinite canvas by pressing <kbd>⌘</kbd> + <kbd>A</kbd> (<kbd>Ctrl</kbd> + <kbd>A</kbd> on Windows) to select everything and then exporting.</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>Better artboard pasting: Pasting an artboard into a file will now position it in the middle of the viewport.</li>
<li>Invalid media handling: If a file contains invalid or unavailable media, you will now see a warning in the righthand panel that will not prevent the file from being opened or exported.</li>
<li>Bug fix: We fixed an issue where changes made when editing a template when logged out of Jitter were not saved.</li>
</ul>
`,fields:{date:`2025-02-26T00:00:00.000Z`,shortId:`2025-02-26`,slug:`2025-02-26-all-new-figma-plugin`},frontmatter:{title:`All-new Figma plugin`,video:{name:`20250226-figma-plugin.mp4`,publicURL:`https://assets.jitter.video/20250226-figma-plugin.mp4`},videoHasAudio:!1,image:null}},{html:`<p>In addition to using ready-made easing presets, you can now define your own easing curves to get the exact motion you want.
With custom easings, you can fine-tune how objects accelerate and decelerate and:</p>
<ul>
<li>Create smoother, snappier, or more dynamic movement that feels just right for every animation.</li>
<li>Build and reuse your own easings to keep all your animations on-brand.</li>
</ul>
<p>Here's how you can create a custom easing in Jitter:</p>
<ol>
<li>Select a layer you'd like to animate, make sure you're in the <em>Animate</em> tab, and click on <em>New Animation</em>.</li>
<li>Select the type animation you'd like to use (or build a custom one).</li>
<li>Click on the value next to <em>Easing</em> in the <em>Animation</em> section.</li>
<li>Select <em>Custom</em>.</li>
<li>Adjust the handles in the graph or the values below it to create your custom easing.</li>
</ol>
<p>The handle on the left controls how your object will start moving. The flatter the curve is here, the smoother the acceleration; the steeper it gets, the more abrupt the start of the movement.
The handle on the right controls how the movement will end. The more horizontal the line is, the more it’ll slow down to land smoothly in its final position; the more vertical it becomes, the snappier the end of the animation.</p>
<h2>Other improvements</h2>
<ul>
<li>New shortcut: You can now use <kbd>Tab ⇥</kbd> and <kbd>Shift ⇧</kbd> + <kbd>Tab ⇥</kbd> to navigate between siblings in the layer list and timeline.</li>
<li>Better file names: Exported files are now named after the exported artboard.</li>
<li>Better sharing: You can now share a link to a specific artboard by selecting it before clicking <em>Share</em>.</li>
<li>Artboard inspector: The artboard layout inspector in the <em>Animate</em> mode is now restored.</li>
<li>No sound for hidden layers: Videos that are hidden in the layer list are now muted.</li>
<li>Bug fix: We've fixed a problem where playing a video could result in the app freezing.</li>
<li>Bug fix: Videos are no longer playing when not selected.</li>
</ul>
`,fields:{date:`2025-02-18T00:00:00.000Z`,shortId:`2025-02-18`,slug:`2025-02-18-custom-easings`},frontmatter:{title:`Custom easings`,video:{name:`20250218-custom-easings.mp4`,publicURL:`https://assets.jitter.video/20250218-custom-easings.mp4`},videoHasAudio:!1,image:null}},{html:`<p>We’re excited to introduce the infinite canvas – our biggest update yet!</p>
<p>For too long, motion design workflows have been slow and clunky. Jitter now lets you create <strong>multiple artboards in one file</strong> on a Figma-like infinite canvas - a single place where your entire animation process, from conception to hand-off, happens in a way that is effortless and natural.
This unlocks powerful new ways to:</p>
<ul>
<li><strong>Iterate faster</strong> and quickly test ideas side by side.</li>
<li><strong>Compare versions instantly</strong> in one view – no more switching between files.</li>
<li><strong>Easily scale your content</strong> by adapting animations for different formats, languages, and platforms in one place.</li>
<li><strong>Collaborate like never before</strong> in real time, all in a single file.</li>
</ul>
<p>You can add new artboards to your file in two ways:</p>
<ul>
<li>Click the <em>New Artboard</em> button in the top bar.</li>
<li>Duplicate an existing artboard with:
<ul>
<li><kbd>⌘</kbd> <kbd>C</kbd> / <kbd>⌘</kbd> <kbd>V</kbd> (<kbd>ctrl</kbd> <kbd>C</kbd> / <kbd>ctrl</kbd> <kbd>V</kbd> on Windows)</li>
<li><kbd>⌘</kbd> <kbd>D</kbd> (<kbd>ctrl</kbd> <kbd>D</kbd> on Windows)</li>
<li>holding <kbd>⌥</kbd> while dragging (holding <kbd>alt</kbd> while dragging on Windows)</li>
</ul>
</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>New shortcut: Use <kbd>⌥</kbd> <kbd>L</kbd> (or <kbd>alt</kbd> <kbd>L</kbd> on Windows) to collapse all layer groups, except the ones with the selected layer(s).</li>
<li>New shortcut: Press <kbd>⌘</kbd> <kbd>D</kbd> (<kbd>ctrl</kbd> <kbd>D</kbd> on Windows) to duplicate operations in the timeline.</li>
<li>New shortcut: Hit <kbd>⇧</kbd> <kbd>2</kbd> to pan and zoom the canvas to show the selected layer(s).</li>
<li>Improvement: Double-click a layer icon in the layer list to pan and zoom the canvas to show the layer.</li>
<li>Bug fix: We've fixed an issue where deleting a <em>Play</em> operation for video would delete the associated video layer.</li>
<li>Bug fix: We've fixed a bug where text layers would occasionally not be visible after a new animation was added to them.</li>
<li>Bug fix: Timeline snapping between operations is now restored.</li>
</ul>
`,fields:{date:`2025-02-04T00:00:00.000Z`,shortId:`2025-02-04`,slug:`2025-02-04-infinite-canvas`},frontmatter:{title:`Infinite canvas`,video:{name:`20250204-infinite-canvas.mp4`,publicURL:`https://assets.jitter.video/20250204-infinite-canvas.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now add blur animations to all kinds of layers, including text, in a single click with blur presets!
They are perfect for creating organic transitions and guiding the viewers' attention – without the complexity of building a custom animation from scratch.</p>
<p>Here's where you can find the new presets:</p>
<ol>
<li>Choose a layer, switch to the <em>Animate</em> tab, and click <em>New Animation</em>.</li>
<li>Depending on the type of animations, you're looking for, select <em>In</em> or <em>Out</em>.</li>
<li>Scroll down to the <em>Blur</em> section and choose a preset you'd like to use.</li>
</ol>
<h2>Other improvements</h2>
<ul>
<li>Snapping improvement: Visible layers no longer snap with hidden layers.</li>
<li>Big fixes: We've fixed several bugs that could cause the editor to crash when mask groups were ungrouped or when fonts weren't loaded.</li>
</ul>
`,fields:{date:`2025-01-16T00:00:00.000Z`,shortId:`2025-01-16`,slug:`2025-01-16-blur-presets`},frontmatter:{title:`Blur presets`,video:{name:`20250116-blur-presets.mp4`,publicURL:`https://assets.jitter.video/20250116-blur-presets.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now lets you create animations along curved paths! It’s perfect for guiding focus, telling a story, or simply making a point with clarity and impact.</p>
<p>Here's how you can use the new feature:</p>
<ol>
<li>Choose a layer, switch to the <em>Animate</em> tab, and click <em>New Animation</em>.</li>
<li>In the <em>Custom</em> tab, select <em>Move</em>.</li>
<li>Adjust the path's anchor points to sculpt a curve that fits your idea.</li>
</ol>
<p>Of course, you can also tweak duration and easing to ensure every movement feels just right.</p>
<h2>Other improvements</h2>
<ul>
<li>Better snapping: We've made several improvements to snapping between layers.</li>
<li>Better syncing: We've fixed an issue where a file could display a different version when opened on a different computer.</li>
<li>Custom font fix: We've fixed an issue where valid font files would sometimes return an import error.</li>
</ul>
`,fields:{date:`2024-12-17T00:00:00.000Z`,shortId:`2024-12-17`,slug:`2024-12-17-curved-paths`},frontmatter:{title:`Curved paths`,video:{name:`20241217-curved-paths.mp4`,publicURL:`https://assets.jitter.video/20241217-curved-paths.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today, we're excited to announce our first drop of <a href="https://jitter.video/community/">community templates</a>, created by some of the best designers and design studios exclusively for Jitter! Browse and customize motion design templates by <a href="https://jitter.video/community/antinomy/">Antinomy</a>, <a href="https://jitter.video/community/anagram/">Anagram</a>, <a href="https://jitter.video/community/vendredi-society/">Vendredi Society</a>, <a href="https://jitter.video/community/studio-size/">Studio Size</a>, <a href="https://jitter.video/community/fons-mans/">Fons Mans</a>, <a href="https://jitter.video/community/luc-chaissac/">Luc Chaissac</a>, and more. Available now to all Jitter users, for free, no download necessary.</p>
<h2>Other improvements</h2>
<ul>
<li>Copy &#x26; paste easings: You can now copy and paste easings across operations. To do that, select the operation whose easing you'd like to copy, click <em>...</em> next to Animation in the right-hand sidebar, and select <em>Copy easing</em>. Next, select the operation you'd like to apply the easing to, and hit <kbd>⌘</kbd> + <kbd>V</kbd> (or <kbd>Ctrl</kbd> + <kbd>V</kbd> on Windows).</li>
</ul>
`,fields:{date:`2024-11-19T00:00:00.000Z`,shortId:`2024-11-19`,slug:`2024-11-19-community-templates`},frontmatter:{title:`Community templates`,video:{name:`20241119-community-templates.mp4`,publicURL:`https://assets.jitter.video/20241119-community-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Today, we are releasing a new, revamped Lottie exporter to make creating high-quality, infinitely scalable animations easier than ever. Paired with Jitter's advanced easing options and animation presets, this update gives designers an unmatched level of creative freedom and control over their Lottie animations.
Here's what's new in this version of the exporter:</p>
<ul>
<li>Full compatibility with the latest Lottie standards: The new exporter is developed in line with Lottie's latest specification so that your animations always play smoothly across popular Lottie players.</li>
<li>1:1 accuracy with the editor: Exported files are now automatically checked against editor previews, ensuring that the final Lottie file is a perfect reflection of your design.</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>Better snapping: We’ve significantly improved snapping, especially when working with nested, rotated layers, for a more intuitive feel.</li>
<li>Improved performance: We’ve made several behind-the-scenes performance tweaks for a faster, more seamless experience when working with the timeline and the file list.</li>
</ul>
`,fields:{date:`2024-10-30T00:00:00.000Z`,shortId:`2024-10-30`,slug:`2024-10-30-new-lottie-exporter`},frontmatter:{title:`New Lottie exporter`,video:{name:`20241030-new-lottie-exporter.mp4`,publicURL:`https://assets.jitter.video/20241030-new-lottie-exporter.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now add blur to your layers and animations in Jitter! With this latest update, you can:</p>
<ul>
<li>Add depth of field and focus points to your videos</li>
<li>Create dreamy gradient blurs</li>
<li>Add bokeh effects to your animations</li>
<li>Create organic transitions and elegant text animations</li>
<li>Apply beautiful mask feathers And more!</li>
</ul>
<p>Here's how you can access the blur effect in Jitter:</p>
<ul>
<li>To add blur to a layer, select the layer in your Jitter file, make sure you're in the <em>Design</em> tab in the right-hand sidebar, and click on <em>Blur</em> at the bottom. You can also adjust the intensity of the blur by changing the value in the <em>Radius</em> field.</li>
<li>To create a blur animation, select the layer you'd like to animate, and make sure you're in the <em>Animate</em> tab in the right-hand sidebar. Click on <em>New Animation</em> -> <em>Custom</em> -> <em>Blur</em>, adjust the params, and you're done!</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>Faster file list: Your file list is now much faster to load and scroll.</li>
<li>Lottie fixes: A few improvements for better Lottie export.</li>
<li>Bug fix: We've fixed occasional crashes that could occur when updating the font of text imported from Figma.</li>
</ul>
`,fields:{date:`2024-10-15T00:00:00.000Z`,shortId:`2024-10-15`,slug:`2024-10-15-blur`},frontmatter:{title:`Blur`,video:{name:`20241015-blur.mp4`,publicURL:`https://assets.jitter.video/20241015-blur.mp4`},videoHasAudio:!1,image:null}},{html:`<p>This week, we are shipping a collection of <a href="https://jitter.video/templates/charts/">animated chart templates</a> you can customize to bring your data visualizations to life.
In this new collection, you'll find the most common chart types – bar, line, pie, and donut – with various versions of each chart.
Feel free to use these templates for a variety of projects, from product design and business presentations to social media content and educational visuals.</p>
<h2>Other improvements</h2>
<ul>
<li>Better audio compatibility: We've improved the audio format for exported files, making it compatible with most players and video editing apps.</li>
<li>Animated download button: The download button on the export page is now animated so it's instantly visible.</li>
</ul>
`,fields:{date:`2024-09-16T00:00:00.000Z`,shortId:`2024-09-16`,slug:`2024-09-16-chart-templates`},frontmatter:{title:`Chart templates`,video:{name:`20240916-chart-templates.mp4`,publicURL:`https://assets.jitter.video/20240916-chart-templates.mp4`},videoHasAudio:!1,image:null}},{html:`<p>You can now create a new Jitter file right from your browser's address bar!
Just type <code>jitter.new</code> in any browser, and, if you are logged into your account, you'll land right in the Jitter editor with a new file open.</p>
<h2>Other improvements</h2>
<ul>
<li>Offline / syncing indicator: When working on a Jitter file, you'll now be notified if you're offline or if your changes are being synced to the server, and your collaborators might not be able to see your updates right away.</li>
</ul>
`,fields:{date:`2024-09-02T00:00:00.000Z`,shortId:`2024-09-02`,slug:`2024-09-02-jitter-new`},frontmatter:{title:`jitter.new`,video:{name:`20240902-jitter-new.mp4`,publicURL:`https://assets.jitter.video/20240902-jitter-new.mp4`},videoHasAudio:!1,image:null}},{html:`<p>Jitter now offers tools to arrange layers on the canvas in relation to one another. You'll find the alignment tools at the top of the <em>Design</em> tab. If you select one layer, Jitter will align it in relation to its parent, which could be a group or the entire scene. If you select multiple layers, Jitter will align them in relation to each other.</p>
<p>The available options are:</p>
<ul>
<li>Align left</li>
<li>Align center (horizontally)</li>
<li>Align right</li>
<li>Align top</li>
<li>Align center (vertically)</li>
<li>Align bottom</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>Drag &#x26; drop away: You can now drag and drop media into the entire Jitter editor window, not just the canvas.</li>
<li>Big files render faster: We've improved performance for files with complex compositions, which means bigger files will now render faster.</li>
</ul>
`,fields:{date:`2024-08-20T00:00:00.000Z`,shortId:`2024-08-20`,slug:`2024-08-20-alignment-tools`},frontmatter:{title:`Alignment tools`,video:{name:`20240820-alignment-tools.mp4`,publicURL:`https://assets.jitter.video/20240820-alignment-tools.mp4`},image:null}},{html:`<p>You can now reorder folders in your workspace!
Reordering folders works just like you'd expect: simply grab the folder in the sidebar and drag it where you want it to go.</p>
<p><strong>Note:</strong> You can't move folders between workspaces.</p>
<h2>Other improvements</h2>
<ul>
<li>Lighter audio files: This means faster, smoother audio import and much smaller exported file size.</li>
<li>Bug fix: We've fixed the bug that could occasionally cause app crashes when working with empty text layers, timeline selections, and dragging layers.</li>
<li>Bug fix: Sync issues across devices after creating a file have been fixed, meaning your files will now always be up-to-date across different devices and browsers.</li>
</ul>
`,fields:{date:`2024-08-06T00:00:00.000Z`,shortId:`2024-08-06`,slug:`2024-08-06-reordering-folders`},frontmatter:{title:`Reordering folders`,video:{name:`20240806-reorder-folders.mp4`,publicURL:`https://assets.jitter.video/20240806-reorder-folders.mp4`},image:null}},{html:`<p>You heard that right - today we're releasing audio support, our most requested feature to date!</p>
<p>You can now enhance your animations with sound effects, background music, and voiceovers. For a consistent sound and one-of-a-kind feel, Jitter lets you control the volume of your audio, add several tracks to your videos, and visualize the waveforms to perfectly synchronize the sound with your animations.</p>
<p>To add audio to your file, simply click on the 🎵 icon in the top toolbar - and start jamming!</p>
<h2>Other improvements</h2>
<ul>
<li>Opacity shortcut: You can now change a layer's opacity by selecting it and pressing the digits on your keyboard: from 1 (for 10%) to 0 (for 100%).</li>
<li>Faster loading files: Files with large assets now open faster.</li>
</ul>
`,fields:{date:`2024-07-23T00:00:00.000Z`,shortId:`2024-07-23`,slug:`2024-07-23-audio`},frontmatter:{title:`Audio`,video:{name:`20240723-audio-release.mp4`,publicURL:`https://assets.jitter.video/20240723-audio-release.mp4`},videoHasAudio:!0,image:null}},{html:`<p>You can now animate your gradients!</p>
<p>Animating gradients is as easy as creating any other animation in Jitter:</p>
<ol>
<li>Select your layer and click <em>New animation</em></li>
<li>Add a <em>Color</em> animation from the <em>Custom</em> tab in the animation menu</li>
<li>Edit the final state of your gradient And that's it!</li>
</ol>
<p>You can animate all the gradient properties, including:</p>
<ul>
<li>The color, number, and position of the color stops</li>
<li>The position of the gradient on the canvas</li>
</ul>
<p>You can also adjust the duration and easing of your transition to create exactly the effect you want.</p>
`,fields:{date:`2024-06-05T00:00:00.000Z`,shortId:`2024-06-05`,slug:`2024-06-05-gradient-animations`},frontmatter:{title:`Gradient animations`,video:{name:`20240605-gradient-animations.mp4`,publicURL:`https://assets.jitter.video/20240605-gradient-animations.mp4`},image:null}},{html:`<p>Our Lottie exporter just got a significant update, as it now supports all of our mask animations!</p>
<p>The Lottie format does not natively support some specifics of our mask animations, which meant we had to replace all our mask animation presets with a simple fade.</p>
<p>We've now done the hard work to ensure all our mask effects are fully supported when exported in Lottie.</p>
<p>We can’t wait to see all these new effects on your websites and apps!</p>
`,fields:{date:`2024-05-07T00:00:00.000Z`,shortId:`2024-05-07`,slug:`2024-05-07-lottie-mask-animations`},frontmatter:{title:`Mask animations in Lottie`,video:{name:`20240507-lottie-mask-animations.mp4`,publicURL:`https://assets.jitter.video/20240507-lottie-mask-animations.mp4`},image:null}},{html:`<p>You can now perform batch actions on multiple files!</p>
<p>To select multiple files, go to your file list and:</p>
<ol>
<li>Press <kbd>⇧</kbd></li>
<li>Click on each file you want to select</li>
</ol>
<p>Afterwards, use the toolbar at the bottom of the screen to perform one of the following actions:</p>
<ul>
<li><strong>Move to folder</strong> to move selected files to a chosen folder</li>
<li><strong>Duplicate</strong> to create copies of selected files in the same location</li>
<li><strong>Delete</strong> to move selected files to Trash</li>
</ul>
<p>You can also press <kbd>⌘</kbd> <kbd>A</kbd> (or <kbd>ctrl</kbd> <kbd>A</kbd> on Windows) to select all files in a folder. And to deselect all files, press <kbd>esc</kbd> or click anywhere outside of a file thumbnail.</p>
`,fields:{date:`2024-04-29T00:00:00.000Z`,shortId:`2024-04-29`,slug:`2024-04-29-multi-select-files`},frontmatter:{title:`Multi-select files`,video:{name:`20240429-multi-select-files.mp4`,publicURL:`https://assets.jitter.video/20240429-multi-select-files.mp4`},image:null}},{html:`<p>We just improved the way you can edit gradients with new options.
First, we added a toolbar with 3 buttons:</p>
<ul>
<li><strong>Rotate.</strong> Make the gradient switch between the horizontal, diagonal, and vertical positions clockwise</li>
<li><strong>Flip.</strong> Swap the colors of the gradient along its axis for a mirror effect</li>
<li><strong>Space evenly.</strong> Make the color stops of the gradient evenly spaced</li>
</ul>
<p>We also added a power move: hold <kbd>⌥</kbd> (<kbd>alt</kbd> on Windows) to edit the end points of your gradient symmetrically.
Instead of having to move the end points separately, you can now edit your gradients in one move!</p>
<h2>Other improvements</h2>
<ul>
<li><kbd>⌘</kbd> <kbd>A</kbd> or <kbd>ctrl</kbd> <kbd>A</kbd> to select all your layers, or all your animations at once.</li>
<li>You can now create a group from just one selected layer (where previously a minimum of two layers was required).</li>
</ul>
`,fields:{date:`2024-04-04T00:00:00.000Z`,shortId:`2024-04-04`,slug:`2024-04-04-gradient-shortcuts`},frontmatter:{title:`Gradient shortcuts`,video:{name:`20240404-gradient_powermove.mp4`,publicURL:`https://assets.jitter.video/20240404-gradient_powermove.mp4`},image:null}},{html:`<p>Collaboration in Jitter just got even easier: you can now share your files with anyone, anywhere!</p>
<p>Click the Share button at the top right of the Editor to quickly generate a shareable URL for your file: this link grants immediate, view-only access to your work.</p>
<p>Collaborators can now view your files even if they don't have a Jitter account, making it easier for them to see your creations and provide feedback.</p>
<p>And rest assured, your original work stays safe since the access is view-only for anyone outside your team.</p>
`,fields:{date:`2024-03-27T00:00:00.000Z`,shortId:`2024-03-27`,slug:`2024-03-27-file-sharing`},frontmatter:{title:`File sharing`,video:{name:`20240327-file-sharing.mp4`,publicURL:`https://assets.jitter.video/20240327-file-sharing.mp4`},image:null}},{html:`<p>Right back at ya! Make your GIFs more fun with a boomerang effect. 🪃</p>
<p>You now have 3 types of GIF effects to choose from at the export:</p>
<ul>
<li><strong>Loop</strong>: will repeat your animation infinitely.</li>
<li><strong>No loop</strong>: will play your animation once.</li>
<li>🆕 <strong>Boomerang</strong>: will create an infinite loop of your animation playing forward and backward.</li>
</ul>
<p>You can apply the Boomerang effect from the settings of the export page, and it is available for GIFs only.</p>
`,fields:{date:`2024-03-20T00:00:00.000Z`,shortId:`2024-03-20`,slug:`2024-03-20-boomerang-export`},frontmatter:{title:`Boomerang export`,video:{name:`20240320-boomerang.mp4`,publicURL:`https://assets.jitter.video/20240320-boomerang.mp4`},image:null}},{html:`<p>You can now create and edit gradients directly in Jitter!</p>
<p>We support two types of gradients:</p>
<ul>
<li><strong>Linear</strong>: This is a progressive transition between two or more colors along a straight line.</li>
<li><strong>Radial</strong>: This is a circular gradient with a color stop at the center that transitions to other colors towards the edge.</li>
</ul>
<p>You can apply these gradients to the scene and all native shapes, including rectangles, ellipses, and stars.
Support for gradients on text layers will be available in a future update.</p>
<p>This update comes with a fully redesigned color picker:</p>
<ul>
<li>To add a color stop to the gradient, click on the gradient slider in the picker</li>
<li>To remove a color stop, right-click on the stop and select “Delete” from the context menu
These interactions also work directly on the canvas.</li>
</ul>
<p>Our Figma plugin has also been updated: now, the gradients in your Figma file are imported natively, and you can edit them in Jitter.</p>
`,fields:{date:`2024-03-13T00:00:00.000Z`,shortId:`2024-03-13`,slug:`2024-03-13-gradients`},frontmatter:{title:`Gradients`,video:{name:`20240313-gradients.mp4`,publicURL:`https://assets.jitter.video/20240313-gradients.mp4`},image:null}},{html:`<p>We’re launching a new Discord server to bring our community together in one central location.</p>
<p>Join us to showcase your amazing animations, meet talented designers, and discover exclusive Community templates
We can’t wait to see all your creations and ideas!</p>
<p>Join us 👉 https://discord.gg/FhZEmxZJ6e</p>
`,fields:{date:`2024-02-28T00:00:00.000Z`,shortId:`2024-02-28`,slug:`2024-02-28-jitter-community-is-live`},frontmatter:{title:`Jitter Community is live`,video:{name:`20240228-jitter-community-is-live.mp4`,publicURL:`https://assets.jitter.video/20240228-jitter-community-is-live.mp4`},image:null}},{html:`<p>We've revamped the My Files page to let you create folders in your team workspaces!
This makes it much easier to manage your files and to keep your workspaces neat and tidy.</p>
<p>To create a new folder in a team, you can head to your file list and:</p>
<ol>
<li>Locate the Team to which you want to add your folder, in the side bar on the left</li>
<li>Click on the “New folder” button</li>
<li>Give it a name and validate</li>
</ol>
<p>To move a file in a folder, you can:</p>
<ol>
<li>Right-click on the file</li>
<li>Select the “Move to…” option</li>
<li>Select the new folder</li>
</ol>
<p>Folders start rolling out for teams on the Jitter Pro plan.</p>
`,fields:{date:`2024-02-08T00:00:00.000Z`,shortId:`2024-02-08`,slug:`2024-02-08-folders-for-teams`},frontmatter:{title:`Folders for teams`,video:{name:`20240208-folders-for-teams.mp4`,publicURL:`https://assets.jitter.video/20240208-folders-for-teams.mp4`},image:null}},{html:`<p>Jitter is the first fully collaborative motion design tool, and team workspaces play a central part in it.</p>
<p>To improve the onboarding experience, we added a screen that lets new users invite their teammates.</p>
<p>This will automatically create a Jitter team, and ask your collaborators if they want to join.</p>
<p>The teams can always be joined, left or edited afterward as well.</p>
`,fields:{date:`2024-01-31T00:00:00.000Z`,shortId:`2024-01-31`,slug:`2024-01-31-onboarding-invite-teammates`},frontmatter:{title:`Onboarding: invite teammates`,video:{name:`20240131-onboarding-invite-teammates.mp4`,publicURL:`https://assets.jitter.video/20240131-onboarding-invite-teammates.mp4`},image:null}},{html:`<p>We just improved how you can position layers on the canvas:
you can now easily space out layers with equal distance between them, with improved snapping!</p>
<p>When moving an item and the distance to its siblings matches, Jitter will display a guide between these items with a measurement of the gap between them.</p>
<p>Same-distance snapping between layers works with any kind of item:</p>
<ul>
<li>Artboard / scene</li>
<li>Texts</li>
<li>Vector shapes (rectangles, ellipses, stars)</li>
<li>Media shapes (images, videos, GIFs, SVGs)</li>
</ul>
`,fields:{date:`2023-12-20T00:00:00.000Z`,shortId:`2023-12-20`,slug:`2023-12-20-distance-snapping`},frontmatter:{title:`Distance snapping`,video:{name:`20231220-distance-snapping.mp4`,publicURL:`https://assets.jitter.video/20231220-distance-snapping.mp4`},image:null}},{html:`<p>We know the first impression is important, so we just made major improvements to the sign-up and first-time user experience:
everyone in your team will now get a step-by-step introduction to Jitter, and get some insights on how to get setup their workspace effectively.</p>
<p>If you are an existing user, you can initiate this first-time introduction by typing <a href="/onboarding">jitter.video/onboarding</a> in your address bar.</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed an issue that could prevent thumbnail updates to be displayed.</li>
<li>Fixed an issue that could crash the editor when editing a text layer.</li>
<li>Fixed an issue where the focus of a text layer could be lost when editing it.</li>
</ul>
`,fields:{date:`2023-12-06T00:00:00.000Z`,shortId:`2023-12-06`,slug:`2023-12-06-new-onboarding-flow`},frontmatter:{title:`New onboarding flow`,video:{name:`20231206-onboarding.mp4`,publicURL:`https://assets.jitter.video/20231206-onboarding.mp4`},image:null}},{html:`<p>We are releasing a major improvement to our Lottie exporter, as it now supports all our text animations!</p>
<p>The Lottie format does not support text animations natively: until now, we had to replace all the text animation presets by a simple fade when exported to Lottie.</p>
<p>But we did all the heavy lifting, and we're super excited to announce that all our text effects are now fully supported when exported in Lottie. ✨</p>
<p>We are sure this will bring app and website animations to the next level, and we can't wait to see what you create with it!</p>
`,fields:{date:`2023-11-29T00:00:00.000Z`,shortId:`2023-11-29`,slug:`2023-11-29-text-animations-in-lottie`},frontmatter:{title:`Text animations in Lottie`,video:{name:`20231129-text-animations-in-lottie.mp4`,publicURL:`https://assets.jitter.video/20231129-text-animations-in-lottie.mp4`},image:null}},{html:`<p>You can now find shortcuts to speed up your workflow in most parts of the Editor, and we've added shortcut hints in all the dropdown menus.
In case you need to find all of them, here they are:</p>
<h3>General</h3>
<ul>
<li><kbd>⌘</kbd> <kbd>C</kbd> or <kbd>ctrl</kbd> <kbd>C</kbd> → Copy</li>
<li><kbd>⌘</kbd> <kbd>X</kbd> or <kbd>ctrl</kbd> <kbd>X</kbd> → Cut</li>
<li><kbd>⌘</kbd> <kbd>V</kbd> or <kbd>ctrl</kbd> <kbd>V</kbd> → Paste</li>
<li><kbd>delete</kbd> or <kbd>⌫</kbd> → Delete</li>
<li><kbd>⌘</kbd> <kbd>Z</kbd> or <kbd>ctrl</kbd> <kbd>Z</kbd> → Undo</li>
<li><kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>Z</kbd> or <kbd>⇧</kbd> <kbd>ctrl</kbd> <kbd>Z</kbd> → Redo</li>
</ul>
<h3>Tools</h3>
<ul>
<li><kbd>R</kbd> → Rectangle tool</li>
<li><kbd>O</kbd> → Ellipse tool</li>
<li><kbd>T</kbd> → Text tool</li>
</ul>
<h3>View</h3>
<ul>
<li><kbd>+</kbd> or <kbd>=</kbd> → Zoom in</li>
<li><kbd>-</kbd> → Zoom out</li>
<li><kbd>1</kbd> or <kbd>)</kbd> → Zoom to 100%</li>
<li><kbd>H</kbd> or middle click → Pan</li>
</ul>
<h3>Timeline</h3>
<ul>
<li><kbd>space</kbd> → Play / Pause</li>
<li><kbd>←</kbd> <kbd>→</kbd> → Move animation by ±10ms</li>
<li><kbd>⇧</kbd> + <kbd>←</kbd> <kbd>→</kbd> → Move animation by ±100ms</li>
<li><kbd>,</kbd> and <kbd>.</kbd> → Move time cursor by ±10ms</li>
<li><kbd>⇧</kbd> + <kbd>,</kbd> and <kbd>.</kbd> → Move time cursor by ±100ms</li>
<li><kbd>⌥</kbd> + <kbd>,</kbd> and <kbd>.</kbd> → Move time cursor to the previous or next animation</li>
<li><kbd>⇧</kbd> <kbd>⌥</kbd> + <kbd>,</kbd> and <kbd>.</kbd> → Move to the beginning or end of the scene</li>
</ul>
<h3>Layers</h3>
<ul>
<li><kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> → Move element by 1px</li>
<li><kbd>⇧</kbd> + <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> → Move element by 10px</li>
<li><kbd>⌘</kbd> <kbd>G</kbd> or <kbd>ctrl</kbd> <kbd>G</kbd> → Group</li>
<li><kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>G</kbd> or <kbd>⇧</kbd> <kbd>ctrl</kbd> <kbd>G</kbd> → Ungroup</li>
<li><kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>M</kbd> → Create mask</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>Unified dropdown menus behavior across the file list and the Editor.</li>
<li>Fixed a drag-and-drop bug that could corrupt a file.</li>
<li>Fixed a crash that could happen when editing a text.</li>
<li>Fixed a layout bug on the export page.</li>
</ul>
`,fields:{date:`2023-11-15T00:00:00.000Z`,shortId:`2023-11-15`,slug:`2023-11-15-keyboard-shortcuts`},frontmatter:{title:`Keyboard shortcuts`,video:{name:`20231115-keyboard-shortcuts.mp4`,publicURL:`https://assets.jitter.video/20231115-keyboard-shortcuts.mp4`},image:null}},{html:`<p>We are really excited to give more control over the easing curves, to help you craft your animations the way you want.</p>
<p>The easing determines the acceleration of the transition between the beginning and the end of an animation.
It helps communicate movement and emotion, and makes your animation more natural or expressive.
It is a core part of your brand identity, so it is important to give as much control as possible over it.</p>
<p>In this update, we introduce the easing <strong>intensity</strong>.
This is a simple yet efficient way to control how the animation will look like:</p>
<ul>
<li>At lower intensities, the easing will feel smoother and softer,</li>
<li>At higher intensities, the easing will feel steeper and stronger.</li>
</ul>
<p>We did all the hard work to provide you with the best-looking easing curves, so that you can focus on the expressivity of your motion.</p>
<p>We also added more easing presets, and they all come with their intensity sliders:</p>
<h3>Smooth</h3>
<p>This is the default easing preset.
It starts the animation slowly, accelerates in the middle, and makes the object land in its final position smoothly.
This is how objects usually behave in the physical world: when in doubt, this is the preset you should use.</p>
<h3>Natural</h3>
<p>This preset is a variation of the <strong>Smooth</strong> easing preset.
Similarly, it starts and ends the animation slowly, in a symmetrical manner.
This is a perfect preset for objects that stay on screen.</p>
<h3>Slow down</h3>
<p>This preset makes the animation start fast, and slow down as it reaches the end of the transition.
It works well for making objects appear into view.</p>
<h3>Accelerate</h3>
<p>This preset is the opposite of the <strong>Slow down</strong> easing preset.
It makes the object start slowly, and accelerate as it reaches the end of its transition.
It works well for transitioning objects out of view.</p>
<h3>Elastic</h3>
<p>This easing preset adds a dynamic and bouncy effect to transitions, mimicking the behavior of a physical spring being stretched and released.
It makes the transitions look playful and natural.
It is widely used in iOS interface design, and to put emphasis on your content.</p>
<h3>Bounce</h3>
<p>This easing preset mimics what happens when you drop something on the floor.
It will first accelerate downwards, and then bounce back up after hitting the floor.
It is a playful preset to make object appear with emphasis.</p>
<h3>Overshoot</h3>
<p>This preset is similar to the <strong>Slow down</strong> easing preset, but it starts faster and makes the animation go beyond the target value, before smoothly getting back to the end position.
Similarly, it works well to make objects appear into view.</p>
<h3>Impulse</h3>
<p>Before starting the action, the object will move in the opposite direction.
This is a technique commonly used in motion design to prepare the audience that something is about to happen, and reinforce the main motion.
Much like the <strong>Accelerate</strong> easing preset, this preset works well to make objects transition out of view.</p>
<h3>Swing</h3>
<p>This preset is another very natural way of moving objects in your scene.
It starts with an anticipation movement (like the <strong>Impulse</strong> easing preset), accelerates in the middle, and goes past the end position before slowing coming back (like the <strong>Overshoot</strong> preset).</p>
<h3>None</h3>
<p>When no easing is applied, the transition happens at a constant speed.
This is often the way to go for opacity and color transitions.
However, this is generally not recommended for other types of animations, as it makes the object look unnatural or robotic.
It can work in some cases though – for instance when you want to add a perpetual motion to your scene.
Think of a spinning object, or a scrolling banner.</p>
<p>We are really excited about these new customization capabilities, and can't wait to see how it will help you elevate your brand.</p>
<h2>Other improvements</h2>
<ul>
<li>Reorganised the templates.</li>
<li>Improved quality of the .webm exports.</li>
<li>Improved the flow to create and delete a team.</li>
<li>Improved the styling of the side panel.</li>
<li>Fixed a bug preventing the change of FPS in an APNG export.</li>
<li>Fixed a bug where editing multiple Move actions in multiplayer would not work properly.</li>
<li>Fixed a bug where some fields of the inspector would take focus inappropriately.</li>
<li>Fixed a display issue in the pricing FAQ.</li>
<li>Fixed a bug that would export GIFs with another frame rate as the one selected.</li>
</ul>
`,fields:{date:`2023-11-08T00:00:00.000Z`,shortId:`2023-11-08`,slug:`2023-11-08-easings-intensity`},frontmatter:{title:`Custom easings`,video:{name:`20231108-custom-easings.mp4`,publicURL:`https://assets.jitter.video/20231108-custom-easings.mp4`},image:null}},{html:`<p>This release introduces several improvements in our renderer, that will make your editing experience smoother.
This includes working with masks and other advance design and animation features, especially in large projects.
Enjoy an even faster editing experience!</p>
<h2>Other improvements</h2>
<ul>
<li>Added onboarding modal to help first-time users get started.</li>
<li>Improved styling of the onboarding modal.</li>
<li>Improved color precision in Lottie exports.</li>
<li>Improved the snapping rules when moving group children in the editor.</li>
<li>Restored the option to use a full-resolution image in the editor.</li>
<li>Fixed an issue where renaming a layer with a double-click would not work.</li>
<li>Fixed an issue where text layers could blink when entering the “edit” mode.</li>
</ul>
`,fields:{date:`2023-10-18T00:00:00.000Z`,shortId:`2023-10-18`,slug:`2023-10-18-performance-improvements`},frontmatter:{title:`Performance improvements`,video:{name:`20231018-performance-improvements.mp4`,publicURL:`https://assets.jitter.video/20231018-performance-improvements.mp4`},image:null}},{html:`<p>We are improving our collaboration capabilities to make people feel like they are in the same room:
whenever you open a file, we now add your avatar to the toolbar.
This allows everyone to see who is currently accessing the file.
And if you hover over a person's avatar, you will see their name so that you know exactly who else on your team is collaborating with you!</p>
<h2>Other improvements</h2>
<ul>
<li>The export menu is now compatible with keyboard navigation and typeahead.</li>
<li>Improved the display of the default profile pictures in the side bar.</li>
<li>Improved the descriptions in all the sections in the Settings to make them easier to understand.</li>
<li>Updated the color of the default profile pictures.</li>
<li>Unified styling of the text in all the Settings pages.</li>
<li>We now display the Team picture on the screen to accept the invitation to join a team.</li>
<li>Improved the role picker in the team member settings.</li>
<li>Improved keyboard shortcuts when editing a text.</li>
<li>We now handle special line break characters properly.</li>
<li>After ungrouping a selection, all the children elements remain selected.</li>
</ul>
`,fields:{date:`2023-09-27T00:00:00.000Z`,shortId:`2023-09-27`,slug:`2023-09-27-live-avatars`},frontmatter:{title:`Live avatars`,video:{name:`20230927-live-avatars.mp4`,publicURL:`https://assets.jitter.video/20230927-live-avatars.mp4`},image:null}},{html:`<p>We've updated the font picker to let you find your favorite fonts more easily.
You can now use the search field at the top of the menu to search the font list by name.</p>
<p>The font menu is also now fully compatible with keyboard navigation, with:</p>
<ul>
<li>The arrow keys <kbd>↑</kbd> and <kbd>↓</kbd> to navigate between fonts</li>
<li>The Escape key <kbd>esc</kbd> to close the menu</li>
<li>The Enter key <kbd>⏎</kbd> to select the font that is currently highlighted</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>Increased the maximum export size available, up to 5760x1080.</li>
<li>Improved the automatic selection between transparent and non transparent export profiles.</li>
<li>Improved the fonts antialiasing in the Editor canvas.</li>
<li>Improved the crispiness of the Editor canvas when zooming in.</li>
<li>Improved the drawing performance of the Editor canvas for large artboards.</li>
<li>Improved the display of stroked ellipses in the Editor canvas.</li>
<li>Restored the display of color animations targeting the artboard in the Editor timeline.</li>
<li>Fixed an issue that could crash the app when a text layer using multiple fonts was edited.</li>
<li>Fixed an issue that could crash the app when a complex selection was duplicated.</li>
<li>Fixed an issue leading to the immediate close of the animation menu when opening it.</li>
</ul>
`,fields:{date:`2023-09-06T00:00:00.000Z`,shortId:`2023-09-06`,slug:`2023-09-06-search-fonts`},frontmatter:{title:`Search fonts`,video:{name:`20230906-search-fonts.mp4`,publicURL:`https://assets.jitter.video/20230906-search-fonts.mp4`},image:null}},{html:`<p>This week, we are introducing 20+ new templates to help you showcase your design work in a more engaging way.
Use these animated device mockups to create a showreel, showcase your designs on Dribbble, share your work in a presentation, or anything else you can think of!</p>
<p>These templates cover the most common devices you design for - smartphones, tablets, and computers, - and include a wide range of animations, such as screen transitions and scrolling effects.</p>
<p>The best part?
You can mix and match several templates by simply copying and pasting the scenes you’d like to use in your file.</p>
<p>To access the new animated device templates in Jitter, simply navigate to the <a href="https://jitter.video/templates/">Templates</a> section, click on the <a href="https://jitter.video/templates/devices/">Devices</a> category, and select the desired template that best suits your project's needs.</p>
<p>We hope these new additions can enhance your design presentations and provide you with exciting ways to showcase your work to clients and stakeholders.</p>
<h2>Other improvements</h2>
<ul>
<li>Improved the loading performance of the Editor.</li>
<li>Fixed an issue preventing the edition of multiple layers at once.</li>
<li>Fixed an issue with useless alignment anchors being displayed when moving a group of layers.</li>
<li>Fixed an issue with non matching colors being exported in Lottie.</li>
</ul>
`,fields:{date:`2023-08-16T00:00:00.000Z`,shortId:`2023-08-16`,slug:`2023-08-16-new-animated-device-templates`},frontmatter:{title:`New animated device templates`,video:{name:`20230816-new-animated-device-templates.mp4`,publicURL:`https://assets.jitter.video/20230816-new-animated-device-templates.mp4`},image:null}},{html:`<p>We added keyboard navigation to all the dropdown menus in the Editor and in other places of the Jitter app.
This makes the app faster and easier to use for people who feel more productive using their keyboards.</p>
<p>You can now navigate the menus using:</p>
<ul>
<li>The arrow keys <kbd>↑</kbd> and <kbd>↓</kbd> to navigate between items</li>
<li>The Escape key <kbd>esc</kbd> to close the menu</li>
<li>The Enter key <kbd>⏎</kbd> to select the item that is currently highlighted</li>
</ul>
<p>We even added support for typeahead:
once a dropdown menu is opened, you can start typing a word (for instance “Copy” or “Duplicate”), and this will automatically highlight the closest-matching item in the menu.</p>
<p>We improved two types of dropdown menus:</p>
<ul>
<li>Contextual menus, also known as "right click" or "pop up" menus, which provide quick access to options when you interact with Jitter</li>
<li>Select menus, that allow users to choose between multiple options in a field of the property panel (<em>e.g.</em> the menu to select fonts)</li>
</ul>
`,fields:{date:`2023-08-02T00:00:00.000Z`,shortId:`2023-08-02`,slug:`2023-08-02-keyboardnavigation-menus`},frontmatter:{title:`Keyboard navigation: dropdown menu`,video:{name:`20230802-keyboard-shortcut-menus.mp4`,publicURL:`https://assets.jitter.video/20230802-keyboard-shortcut-menus.mp4`},image:null}},{html:`<p>You can now export your animations in 4K.
This option is now available in the Export menu in the Editor, and on the Export page.
It is compatible both for landscape and portrait formats.
Your videos now look sharper and more detailed, allowing you to showcase your work in the highest quality possible.</p>
<h2>Other improvements</h2>
<ul>
<li>Added a context menu on the side bar's team items to access settings and add members more easily.</li>
<li>Fixed an issue that could happen when deleting a layer being dragged by someone else.</li>
<li>Fixed a bitrate issue with transparent webm exports.</li>
<li>Fixed an issue with Chrome 114 preventing our GIF exporter to work properly.</li>
</ul>
`,fields:{date:`2023-07-19T00:00:00.000Z`,shortId:`2023-07-19`,slug:`2023-07-19-4k-exports`},frontmatter:{title:`Export in 4K`,video:{name:`20230719-4K-exports.mp4`,publicURL:`https://assets.jitter.video/20230719-4K-exports.mp4`},image:null}},{html:`<p>Introducing Jitter for Teams!
You and your teammates can now collaborate seamlessly on your designs and animations.
Jitter for Teams solves some of the biggest problems that designers, design teams, and stakeholders (like clients, marketers, and developers) face in the creation process.</p>
<p>Here are the main benefits:</p>
<ul>
<li>Designers can co-create in real-time and iterate rapidly on the same files with their peers, in real-time</li>
<li>Everyone is now on the same page and teams get aligned faster (no more file version problems)</li>
<li>Review processes are 10x easier (no more exporting videos, sending them over Slack or email, and waiting for feedback), and designers get their work approved faster</li>
<li>Designers can hand off their work to marketers (who can iterate on the content) and developers (who can inspect animations) so that everyone focuses on what they do best</li>
</ul>
<p>This will transform the way design teams and stakeholders create content – here are all the features that come with it:</p>
<h3>Shared workspace</h3>
<p>You and your team can now have all your files in the same workspace.
And you always get the latest version: no more tedious file sharing, endless back-and-forth exchanges, or final_final_v2 versions.
Everything is always in sync, and you are all on the same page.</p>
<h3>Real-time collaboration</h3>
<p>You can now edit your designs and animations together, in real-time:</p>
<ul>
<li>Avatar stack → Whenever you open a file, we add your avatar to the toolbar at the top of the Editor, and you'll see everyone else that is currently editing the file.</li>
<li>Live cursors → If your teammates are editing the same file, you'll see their cursors move in real-time on the canvas.</li>
<li>Live selection → And whenever they select an object on the canvas or an animation in the timeline, you'll also see their selection in real-time.</li>
</ul>
<p>And that's not all!
Everything works seamlessly even if you don't have an internet connection:
when you reconnect, we'll just sync your changes in your files.</p>
<h3>Unlimited teams and collaborators</h3>
<p>You can now create your team from the side bar in the File list.
Just enter a name, invite your teammates with their emails, and you're ready to go!
It's as simple as that.</p>
<h3>Admin tools</h3>
<p>You can now manage all your team in the same place: see who is on your team, add and remove members, change their permissions…
You can do all of this from the new Team Settings page.</p>
<h3>Centralized billing</h3>
<p>When you upgrade your team to the Team plan, you now benefit from a centralized billing for all your team members.
Enter your payment and billing info once, and we'll manage the rest for you.</p>
<p>And getting started with Jitter for Teams is easy:</p>
<ol>
<li>Create a team from the Files page</li>
<li>Invite your teammates via email</li>
<li>Collaborate!</li>
</ol>
<p>This is a huge milestone for Jitter, and one big step towards making motion design accessible to anyone.
We can't wait to see how these new collaboration features improve your workflows and unleash your creativity as a team.</p>
<p>Time to create together! ✨</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed a selection issue when double clicking on a text layer.</li>
<li>Fixed keyboard cut shortcuts not working in text layers.</li>
<li>Fixed move animation handles not working with text layers.</li>
<li>Greatly improved ProRes4444 export speed.</li>
</ul>
`,fields:{date:`2023-07-05T00:00:00.000Z`,shortId:`2023-07-05`,slug:`2023-07-05-jitter-for-teams`},frontmatter:{title:`Jitter for Teams`,video:{name:`20230715-jitter-for-teams.mp4`,publicURL:`https://assets.jitter.video/20230715-jitter-for-teams.mp4`},image:null}},{html:`<h2>Improved GIF export</h2>
<p>This update brings a significant improvement to the GIF exporting process, resulting in faster exports and significantly smaller file sizes.</p>
<p>On average, GIFs now export 2x faster on average (and up to 3x faster in some cases), allowing you to create and share your work in record time, even for complex and lengthy animations.</p>
<p>The new GIF exporter also significantly reduces the file size of exported GIFs: on average, the file sizes are now 2x smaller, making it easier to share your creations across various platforms.
The exporter even achieves file size reductions of up to ten times for certain GIFs, optimizing storage and bandwidth usage without compromising on visual quality.</p>
<p>With these enhancements, Jitter ensures that your GIF creation process is more efficient, allowing you to produce stunning animations with less time and effort.
If you are using GIFs in your email campaigns, these gains are absolute game-changers.</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed an issue that made some Lottie exports appear off-center.</li>
</ul>
`,fields:{date:`2023-06-14T00:00:00.000Z`,shortId:`2023-06-14`,slug:`2023-06-14-improved-gif-export`},frontmatter:{title:`Improved GIF export`,video:{name:`20230614-improved-gif-export.mp4`,publicURL:`https://assets.jitter.video/20230614-improved-gif-export.mp4`},image:null}},{html:`<h2>Timeline selection rectangle</h2>
<p>We dramatically improved the way you can select animations in the timeline.
Previously, it was only possible to select multiple animations by manually clicking on each of them.
We are now adding a new way to select multiple animations in the timeline in a single gesture, with a selection rectangle.</p>
<p>To select multiple animations with the selection rectangle, you can click on the timeline and drag your mouse.
All the animations that intersect that rectangle will be added to the selection.</p>
<p>If you want to add other elements to your existing selection, you can hold <kbd>⇧</kbd> and draw another rectangle.
If the rectangle interesects elements that were already in the selection, they will be removed from the selection.</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed an issue that could prevent a GIF export to succeed.</li>
<li>Improved the loading experience while the GIF export is starting.</li>
<li>Improved the rendering of SVG in some configurations of the Lottie export.</li>
<li>Renaming a file in the editor is not in the Undo/Redo history anymore.</li>
<li>Improved the layout of the templates page.</li>
</ul>
`,fields:{date:`2023-06-07T00:00:00.000Z`,shortId:`2023-06-07`,slug:`2023-06-07-timeline-selection-rectangle`},frontmatter:{title:`Timeline selection rectangle`,video:{name:`20230607-timeline-selection-rectangle.mp4`,publicURL:`https://assets.jitter.video/20230607-timeline-selection-rectangle.mp4`},image:null}},{html:`<p>We are excited to announce the latest update to Jitter's template library: template categories!</p>
<p>With a growing number of templates available, it can be overwhelming to find the perfect one for your project.
That's why we are now organizing our templates into categories.
This makes it easier for you to find exactly what you're looking for.</p>
<p>Whether you're designing interfaces, apps, websites, or creating content for social media, videos, advertising, or something else entirely, our template categories will help you quickly narrow down your options and find the perfect starting point.</p>
<p>We hope this new feature will enhance your experience and make it even simpler to create outstanding content with Jitter.</p>
`,fields:{date:`2023-05-29T00:00:00.000Z`,shortId:`2023-05-29`,slug:`2023-05-29-template-categories`},frontmatter:{title:`Template categories`,video:{name:`20230529-template-categories.mp4`,publicURL:`https://assets.jitter.video/20230529-template-categories.mp4`},image:null}},{html:`<p>We are thrilled to announce the latest version of our <a href="https://www.figma.com/community/plugin/961270034818256057">Figma plugin</a>.</p>
<p>Previously, exporting a Figma frame to Jitter was a simple one-click process, but it did have its limitations.
You could only import top-level frames (and not individual layers), which made the workflow less efficient.
Moreover, if you re-exported the same frame to an existing Jitter project and the layer hierarchy had changed, you could lose some of your animations without any way of retrieving them.</p>
<p>Today, we are introducing a new version of our Figma plugin that makes the import process much more efficient and secure.</p>
<p>Here's how it works:</p>
<ol>
<li>Open the plugin in Figma and select the frame you wish to import.</li>
<li>Click on the plugin button to copy the frame.</li>
<li>Go to your Jitter file and paste the element using <kbd>⌘</kbd> <kbd>V</kbd> – on Windows, use <kbd>ctrl</kbd> <kbd>V</kbd>.</li>
</ol>
<p><em>Pro tip:</em> If you made changes in your Figma file and want to sync them in Jitter, use the <em>Paste and replace</em> feature by pressing <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>V</kbd> – on Windows, use <kbd>shift</kbd> <kbd>ctrl</kbd> <kbd>V</kbd>.
This feature will preserve your animations in the timeline, provided that the hierarchy of your animated layers hasn't changed.</p>
<p>This new plugin is much more flexible and is designed to support exciting future updates.
You can install the new plugin from <a href="https://www.figma.com/community/plugin/961270034818256057">Figma Community</a>, and we can’t wait to see how it speeds up your workflow!</p>
<h2>Other improvements</h2>
<ul>
<li>Allowed the editing of multiple operations simultaneously in the right side inspector.</li>
<li>Fixed an issue that could prevent a file rename from being saved.</li>
<li>Fixed an issue where a preset converted into operations had the wrong duration.</li>
</ul>
`,fields:{date:`2023-05-22T00:00:00.000Z`,shortId:`2023-05-22`,slug:`2023-05-22-copy-and-paste-from-figma`},frontmatter:{title:`Copy and paste from Figma`,video:{name:`20230522-copy-and-paste-from-figma.mp4`,publicURL:`https://assets.jitter.video/20230522-copy-and-paste-from-figma.mp4`},image:null}},{html:`<p>This week, we are introducing new ways to navigate in the timeline with your keyboard.
Previously, you could only move the time cursor by using your mouse.
And in some cases, this could lack precision.</p>
<p>Starting today, here are the shortcuts you can use to move the time cursor with your keyboard:</p>
<ul>
<li><kbd>,</kbd> and <kbd>.</kbd> to move by ±10ms</li>
<li><kbd>⇧</kbd> <kbd>,</kbd> and <kbd>⇧</kbd> <kbd>.</kbd> to move by ±100ms</li>
<li><kbd>⌥</kbd> <kbd>,</kbd> and <kbd>⌥</kbd> <kbd>.</kbd> to move to the previous or next animation</li>
<li><kbd>⇧</kbd> <kbd>⌥</kbd> <kbd>,</kbd> and <kbd>⇧</kbd> <kbd>⌥</kbd> <kbd>.</kbd> to move to the beginning or end of the scene</li>
</ul>
<p>These shortcuts not only make Jitter more accessible, but they also make it much easier to place the time cursor exactly where you need to.</p>
<p><em>Pro tip:</em> on QWERTY keyboards, you can replace <kbd>,</kbd> and <kbd>.</kbd> by the <kbd>&#x3C;</kbd> and <kbd>></kbd> keys, making this shortcut even easier to remember.</p>
<h2>Other improvements</h2>
<ul>
<li>You can now upload and update your profile picture in the Settings</li>
<li>You can now update your name in the Settings</li>
<li>Improved the animations of the information toasts in the Editor</li>
<li>Improved the way we load assets while opening a Jitter file\xA0– the Editor now launches faster</li>
</ul>
`,fields:{date:`2023-04-14T00:00:00.000Z`,shortId:`2023-04-14`,slug:`2023-04-14-timeline-keyboard-navigation`},frontmatter:{title:`Timeline keyboard navigation`,video:{name:`20230414-timeline-keyboard-navigation.mp4`,publicURL:`https://assets.jitter.video/20230414-timeline-keyboard-navigation.mp4`},image:null}},{html:`<p>We are excited to announce the addition of new templates to our gallery!
This week, we are introducing a variety of professionally designed templates that you can use as examples to start from.
You'll find new templates in 3 main categories:</p>
<ul>
<li>Animated stories – for Instagram and other social media,</li>
<li>Animated UI elements,</li>
<li>Templates to showcase your work in mobile device frames – for instance for Dribbble shots.</li>
</ul>
<p>Templates can help you create faster by providing a starting point for your designs.
Rather than creating a design from scratch, you can use one of our pre-designed templates as a foundation and customize it to fit your needs.
This saves time and effort while still allowing you to create unique and effective designs.
Additionally, templates can serve as inspiration if you struggle to come up with ideas or need help visualizing a concept.</p>
<p>We are continuously working on adding more relevant templates to the gallery, so please feel free to suggest new templates by reaching out to us!</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Fixed an issue that could prevent assets and files from being uploaded correctly.</li>
<li>Restored the option to rename a file by clicking on its name from the editor.</li>
<li>Made the display and editing of large text layers smoother.</li>
<li>Allowed the editing of multiple layers simultaneously in the right side inspector.</li>
<li>Reduced the number of required clicks to select deep nested children within a group.</li>
<li>Added the option to replace a layer or operation when pasting, using <kbd>⌘</kbd><kbd>⇧</kbd><kbd>V</kbd> (<kbd>ctrl</kbd><kbd>shift</kbd><kbd>V</kbd> on Windows).</li>
<li>Fixed an issue with mask groups that would change positions when adding or removing them from another group.</li>
<li>Allowed layers from different parents to be grouped together.</li>
</ul>
`,fields:{date:`2023-04-06T00:00:00.000Z`,shortId:`2023-04-06`,slug:`2023-04-06-new-templates`},frontmatter:{title:`New templates`,video:{name:`20230406-new-templates.mp4`,publicURL:`https://assets.jitter.video/20230406-new-templates.mp4`},image:null}},{html:`<p>We just made it easier to select multiple layers at a time.
In the Layer list on the left, you can now use the <kbd>⇧</kbd> and the <kbd>⌘</kbd> keys (<kbd>ctrl</kbd> on Windows) to select multiple layers more efficiently.</p>
<p>More specifically, if you want to select a range of layers, you can use the <kbd>⇧</kbd> key:</p>
<ul>
<li>Click on the first layer to select</li>
<li>Hold down the <kbd>⇧</kbd> key</li>
<li>Click on the last layer of the range
Jitter will select every layer between those two layers in the Layer list.</li>
</ul>
<p>And if you want to select individual layers, you can use the <kbd>⌘</kbd> key:</p>
<ul>
<li>Click on the first layer to select</li>
<li>Hold down the <kbd>⌘</kbd> key (or <kbd>ctrl</kbd> on Windows)</li>
<li>Click on any other layer you want to select</li>
</ul>
<p>Selecting multiple layers is particularly handy when you want to:</p>
<ul>
<li>Update a property across multiple layers at the same time</li>
<li>Move multiple objects at the same time</li>
<li>Create a group or a masked group from the selection</li>
</ul>
<p>This productivity improvement also works in the timeline: you can select a range of animations by holding <kbd>⇧</kbd>, and add individual animations to the selection by holding <kbd>⌘</kbd> (or <kbd>ctrl</kbd> on Windows).</p>
<p><strong>Note</strong>: while it is possible to select multiple objects that don't have the same level of hierarchy, it is not possible to have a parent group and its children in the same selection.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Improved the insertion order of duplicated layers</li>
<li>Restored the display of the artboard name on the canvas</li>
<li>Restored the correct behavior of the “Use full resolution image” option for images</li>
<li>Fixed an issue that could cause imported images to be clipped</li>
<li>Fixed an issue with extremely large ratio images that could cause the Editor to crash</li>
<li>Fixed a video frame synchronization issue that could occur when exporting video media</li>
</ul>
`,fields:{date:`2023-03-09T00:00:00.000Z`,shortId:`2023-03-09`,slug:`2023-03-09-select-multiple-objects`},frontmatter:{title:`Select multiple objects`,video:{name:`20230309-select−multiple-objects.mp4`,publicURL:`https://assets.jitter.video/20230309-select−multiple-objects.mp4`},image:null}},{html:`<p>In Jitter, every object in the canvas has a corresponding layer in the Layer list (side panel on the left).
If you hover over a layer in the Layer list, we now display a box to highlight that layer's location in the canvas.
Similarly, when you hover over an object in the canvas, we also highlight the corresponding layer in the Layer list.
This makes it much faster to find the layers you're working on.</p>
<h2>Other improvements</h2>
<ul>
<li>You can now directly paste layers inside a group, when the group is selected</li>
<li>It is now possible to ungroup multiple groups at once</li>
<li>Improved accuracy for the progress of Lottie exports (0% → 100%)</li>
<li>Improved export quality for images in high resolution</li>
<li>Improved the export process, which is now compatible with more hardware configurations</li>
<li>Fixed an issue on the sidebar scroll position on Account pages</li>
<li>Fixed an issue in the inspector of some text layer imported from Figma</li>
<li>Fixed an issue that caused the browser to crash when exporting large Lottie files</li>
<li>Fixed an issue that caused some exports to be stuck at 100%</li>
<li>Fixed an issue that could make the app crash when replacing an image with a GIF</li>
<li>Fixed an issue that could prevent the export of some SVGs</li>
</ul>
`,fields:{date:`2023-02-23T00:00:00.000Z`,shortId:`2023-02-23`,slug:`2023-02-23-hover-layers`},frontmatter:{title:`Hover objects in the canvas and the layer list`,video:{name:`20230223-hover-layers.mp4`,publicURL:`https://assets.jitter.video/20230223-hover-layers.mp4`},image:null}},{html:`<p>You can now export your files in background tabs!</p>
<p>Previously, the Export tab had to remain visible during the export process.
Otherwise, the export process would pause after a few seconds, and even completely stop after some time.</p>
<p>With this update, it is now possible to launch an export, and go back to what you were doing before.
The file will keep exporting in the tab, even if it is not currently active.</p>
<p>This is a huge productivity improvement, as you can now:</p>
<ul>
<li>keep using other tabs of your browser while your file is exporting,</li>
<li>and launch multiple exports in parallel – for instance if you want to export the same file in multiple formats (video, GIF, Lottie…) and sizes.</li>
</ul>
<p>This improvement is available for all export formats (video, GIF, Lottie).
And the best part of it: you can keep track of the export progress in the tab title. ⏳</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed a display issue with the custom fonts inspector.</li>
<li>Fixed an "asset missing" issue that could appear with some particular media files.</li>
<li>Fixed an issue preventing the export of some particular SVGs in Lottie.</li>
<li>Fixed an issue where the natural order of layers was lost when reordering layers in bulk in the layer list.</li>
</ul>
`,fields:{date:`2023-02-07T00:00:00.000Z`,shortId:`2023-02-07`,slug:`2023-02-07-background-export`},frontmatter:{title:`Export files in background tabs`,video:{name:`20230207-background-export.mp4`,publicURL:`https://assets.jitter.video/20230207-background-export.mp4`},image:null}},{html:`<p>You can now lock layers to protect them from accidental edits, or to prevent them from being edited in the canvas.</p>
<p>To lock or unlock a layer, you can:</p>
<ol>
<li>Hover over the layer in the layer list on the left</li>
<li>Click on the padlock icon that appears</li>
</ol>
<p>When a layer is locked, you can still select it from the layer list on the left, and adjust its property from the inspector on the right.</p>
<p>If you lock a group, all its children will also be locked.
It is not possible to unlock child layers without unlocking the enclosing group.</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed a crash occurring when exporting some particular emojis in Lottie.</li>
<li>Fixed an issue with the selection rectangle not working when perfectly aligned on the edge of a shape.</li>
<li>Fixed an issue with donuts shapes that in some cases appeared at a wrong position when exported in Lottie.</li>
</ul>
`,fields:{date:`2023-01-31T00:00:00.000Z`,shortId:`2023-01-31`,slug:`2023-01-31-lock-and-unlock-layers`},frontmatter:{title:`Lock and unlock layers`,video:{name:`20230131-lock-and-unlock-layers.mp4`,publicURL:`https://assets.jitter.video/20230131-lock-and-unlock-layers.mp4`},image:null}},{html:`<p>We are excited to launch a new file browser with the new Jitter: all your files are now displayed in a grid, with a thumbnail.</p>
<p>The thumbnail lets you preview the contents of your files at a glance.
Better yet, you can hover a file thumbnail and preview the full animation.</p>
<p>This makes it much easier to find the file you are looking for.</p>
<h2>Other improvements</h2>
<ul>
<li>Hovering a layer in the layer list highlights it in the canvas, and vice-versa</li>
<li>Fixed a bug with the processing of ligatures in some fonts</li>
<li>Fixed a bug when draging a group over itself in the layer list</li>
</ul>
`,fields:{date:`2023-01-20T00:00:00.000Z`,shortId:`2023-01-20`,slug:`2023-01-20-animated-file-thumbnails`},frontmatter:{title:`Animated file thumbnails`,video:{name:`20230120-animated-file-thumbnails.mp4`,publicURL:`https://assets.jitter.video/20230120-animated-file-thumbnails.mp4`},image:null}},{html:`<p>We are excited to announce our biggest update to Jitter yet, with an entirely new version of the tool.</p>
<p>Over the past year, Jitter became the fastest and simplest tool to create animated content &#x26; interfaces for individuals. This year, we want to make Jitter the best animation tool for professionals (designers, teams and businesses).</p>
<p>When we started Jitter, we had one mission in mind: make motion design accessible to anyone. This update is just the first step towards that mission. We bringing a complete UI overhaul to make to make Jitter look more professional yet playful, and tons of new features to make you more productive.</p>
<p>We can’t wait to see what you create with this new version!</p>
`,fields:{date:`2023-01-10T00:00:00.000Z`,shortId:`2023-01-10`,slug:`2023-01-10-all-new-jitter`},frontmatter:{title:`Introducing the all-new Jitter`,video:{name:`20230110-all-new-jitter.mp4`,publicURL:`https://assets.jitter.video/20230110-all-new-jitter.mp4`},image:null}},{html:`<p>This week, we are adding a bunch of new professionally designed templates to the <a href="https://jitter.video/templates/">example gallery</a>.
You'll find 3 main categories:</p>
<ul>
<li>Animated landing pages</li>
<li>Animated loaders (UI elements)</li>
<li>Animated stories</li>
</ul>
<p>We are continuously working on adding more relevant templates to the gallery: you can suggest new templates by reaching out to us!</p>
<h2>Other improvements</h2>
<ul>
<li>Improved the mask animations for texts, that could sometimes truncate some characters</li>
<li>Fixed a bug that would offset the positions of layers when dragging multiple layers at once</li>
<li>Fixed a bug that could make the application crash on a mutli-select</li>
</ul>
`,fields:{date:`2022-12-01T00:00:00.000Z`,shortId:`2022-12-01`,slug:`2022-12-01-new-website-loader-story-templates`},frontmatter:{title:`New website, loader and story templates`,video:{name:`20221201-new-templates.mp4`,publicURL:`https://assets.jitter.video/20221201-new-templates.mp4`},image:null}},{html:`<p>With an increasing number of agencies, startups and companies among our customers, we are bringing a big improvement to all our Pro users.
With our new customer portal, you can now manage all your subscription, billing and invoice details in one place.</p>
<p>More specifically, here is what you can do with the customer portal:</p>
<h3>Update your payment method</h3>
<p>You can now change the payment method of your Jitter Pro subscription at anytime.
To do so:</p>
<ol>
<li>Click <strong>Manage billing</strong> from your <a href="/account/">account</a> page.</li>
<li>Click the <strong>Add payment method</strong> setting</li>
<li>Enter the new credit or debit card details in the fields provided and confirm</li>
<li>Optionally, you can delete the older payment method.
Jitter will use these payment details for your next subscription payment and onward.
You can only pay for a Jitter Pro subscription with a credit card or a debit card that supports online transactions.</li>
</ol>
<h3>Change your billing email</h3>
<p>You can now change the email we automatically send your invoices to.
To do so:</p>
<ol>
<li>Click <strong>Manage billing</strong> from your <a href="/account/">account</a> page.</li>
<li>Click the <strong>Update information</strong> setting in the <strong>Billing information</strong> section</li>
<li>Enter the email in the corresponding field and confirm.
Jitter will use this email to send your following invoices and receipts.</li>
</ol>
<h3>Change your billing information</h3>
<p>You can now change the billing information and enter your company name, address, tax ID, VAT numer and more.
To do so:</p>
<ol>
<li>Click <strong>Manage billing</strong> from your <a href="/account/">account</a> page.</li>
<li>Click the <strong>Update information</strong> setting in the <strong>Billing information</strong> section</li>
<li>Enter the information in the fields provided and confirm.
Jitter will use these elements while generating your following invoices.</li>
</ol>
<h3>Download your past invoices</h3>
<p>You can now access all your past invoices.
To do so:</p>
<ol>
<li>Click <strong>Manage billing</strong> from your <a href="/account/">account</a> page.</li>
<li>Click on the desired invoice in the <strong>Invoice history</strong> section</li>
<li>Download the invoice</li>
</ol>
<h3>Cancel your subscription</h3>
<p>Cancelling your subscription is also available through the customer portal.
To do so:</p>
<ol>
<li>Click <strong>Manage billing</strong> from your <a href="/account/">account</a> page.</li>
<li>Click the <strong>Cancel plan</strong> button</li>
<li>Confirm your choice</li>
</ol>
<h2>Other improvements</h2>
<ul>
<li>Allowed the export of super slim/narrow artboards (for instance 80×2 or 4×80)</li>
<li>Fixed an bug that changed masked group positions unexpectedly</li>
<li>Fixed a crash occurring when pasting invalid data into Jitter</li>
<li>Fixed an issue with Intercom's start screen, where we would display messages instead of the home screen</li>
<li>Improved the performance of the selection rectangle in environments with many layers</li>
</ul>
`,fields:{date:`2022-11-17T00:00:00.000Z`,shortId:`2022-11-17`,slug:`2022-11-17-customer-portal`},frontmatter:{title:`Customer portal`,video:{name:`20221117-customer-portal.mp4`,publicURL:`https://assets.jitter.video/20221117-customer-portal.mp4`},image:null}},{html:`<p>You can now compose beautifully formatted text, directly in the canvas.</p>
<p>Previously, if you wanted to highlight a word in bold or in a different color, you had to manually split the text in multiple words.
You had to create a text layer for each word you wanted to highlight, and style that word independently.
While you could achieve the desired result, it was not flexible: if you wanted to edit your text you had to manually reposition each of these highlighted words so they fit in the new sentence.</p>
<p>This is a thing of the past, as we now support rich text editing.
Jitter now provides a WYSIWYG editor to add rich formatting to your texts directly on screen.
Rich text editing works on these properties:</p>
<ul>
<li>Font family</li>
<li>Font weight</li>
<li>Font size</li>
<li>Line height</li>
<li>Letter spacing</li>
<li>Letter case (normal, uppercase, lowercase)</li>
<li>Color</li>
</ul>
<p>Other text properties like horizontal alignment, vertical alignment, or box resizing can only be applied to the entire text layer.</p>
<h2>Other improvements</h2>
<ul>
<li>Improved canvas drawing performance</li>
</ul>
`,fields:{date:`2022-11-02T00:00:00.000Z`,shortId:`2022-11-02`,slug:`2022-11-02-rich-text-editing`},frontmatter:{title:`Rich text editing`,video:{name:`20221102-rich-text-editing.mp4`,publicURL:`https://assets.jitter.video/20221102-rich-text-editing.mp4`},image:null}},{html:`<p>We are improving our Lottie export: SVGs are now exported as native Lottie shapes.</p>
<p>Previously, SVGs were converted as rasterized images in the Lottie export.
In some animations, they could appear pixelated, and we were losing one of the biggest advantages of Scalable Vector Graphics (being able to scale any preferred size without compromising on quality).</p>
<p>This is now fixed, as we are now converting SVGs to the native Lottie shape format.
As a result, you get a crisp rendering of all your vector images in your animations.
This improvement is compatible with all platforms.</p>
<p>Pro tip: you can now use Jitter to convert your SVGs to Lottie.
This is particularly handy if you need to animate your SVG icons or illustrations and turn them into Lottie animations.</p>
<h2>Other improvements</h2>
<ul>
<li>Improved Lottie export for emojis in texts (Apple Emojis are now supported)</li>
<li>Fixed a bug preventing SVGs to be edited the second time a file was opened</li>
<li>Fixed a bug where inspector values could propagate from 1 object to another when the selection changed</li>
</ul>
`,fields:{date:`2022-10-19T00:00:00.000Z`,shortId:`2022-10-19`,slug:`2022-10-19-svg-to-lottie`},frontmatter:{title:`SVG to Lottie`,video:{name:`20221019-svg-to-lottie.mp4`,publicURL:`https://assets.jitter.video/20221019-svg-to-lottie.mp4`},image:null}},{html:`<p>We just added one of the most requested usability features: you can now measure the distance between layers on the canvas.
To show distance between layers, you can:</p>
<ol>
<li>Select an object</li>
<li>Hold <kbd>⌥</kbd> (or <kbd>alt</kbd> on Windows)</li>
<li>Hover the other objects for which you want to know the distance to
Jitter will display a red line between the objects, as well as a measurement.</li>
</ol>
<p>Measuring the distances between layers works with any kind of element:</p>
<ul>
<li>Artboard / scene</li>
<li>Texts</li>
<li>Vector shapes (rectangles, ellipses, stars)</li>
<li>Media shapes (images, videos, GIFs, SVGs)</li>
</ul>
<p>We measure the distances between the bounding boxes of each object.
There are some cases where the behavior may differ from what you expect:</p>
<ul>
<li>Shapes with a center or outer stroke: Jitter will measure the distance to the object's bounds, and not the outer limit of the stroke</li>
<li>Stars: if you have stars with an odd number of spikes, the layer bounding box is slightly bigger than the shape's dimensions</li>
</ul>
<h2>Other improvements</h2>
<ul>
<li>Improved the display of scaled up images in the "Lottie - Others" profile</li>
<li>Ellipses with a “Resize” animation are now supported in the Lottie export</li>
<li>Fixed a display bug with flipped images</li>
<li>Fixed a bug with Undo / Redo in the inspector</li>
</ul>
`,fields:{date:`2022-10-05T00:00:00.000Z`,shortId:`2022-10-05`,slug:`2022-10-05-distance-between-objects`},frontmatter:{title:`Show distance between objects`,video:{name:`20221005-distance-to-objects.mp4`,publicURL:`https://assets.jitter.video/20221005-distance-to-objects.mp4`},image:null}},{html:`<p>We dramatically improved the way you can select layers on the canvas.
Previously, it was only possible to select multiple layers by manually clicking on each of them.
We are now adding a new way to select multiple layers on the canvas in a single gesture, with a selection rectangle.</p>
<p>To select multiple layers with the selection rectangle, you can click on the canvas and drag your mouse.
All the layers that intersect that rectangle will be added to the selection.</p>
<p>If you want to add other elements to your existing selection, you can hold <kbd>⇧</kbd> and draw another rectangle.
If the rectangle interesects elements that were already in the selection, they will be removed from the selection.</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed a bug where texts with custom fonts imported from Figma could crash the file</li>
<li>Fixed a bug where creating a group could change the order of the layers inside it</li>
<li>Fixed a bug where artboard background animations didn't work in Lottie exports</li>
</ul>
`,fields:{date:`2022-09-21T00:00:00.000Z`,shortId:`2022-09-21`,slug:`2022-09-21-selection-rectangle`},frontmatter:{title:`Selection rectangle`,video:{name:`20220921-selection-rectangle.mp4`,publicURL:`https://assets.jitter.video/20220921-selection-rectangle.mp4`},image:null}},{html:`<p>All texts in Jitter are now editable inline: you can now write and edit your content directly in the canvas.
Double click on any text field to trigger the editing mode.
Then, everything works as you expect: you can place the cursor anywhere you want with your mouse or using keyboard arrows, and start typing.</p>
<p>We also added many handy shortcuts.
For instance, here is what you can do to speed up your workflow with your keyboard:</p>
<ul>
<li><kbd>⌘</kbd> <kbd>A</kbd>: select all the text in the text box</li>
<li><kbd>⌥</kbd> + <kbd>←</kbd> <kbd>→</kbd>: move the cursor by word</li>
<li><kbd>⌥</kbd> + <kbd>↑</kbd> <kbd>↓</kbd>: move the cursor by paragraph</li>
<li><kbd>⌘</kbd> + <kbd>←</kbd> <kbd>→</kbd>: move the cursor at the beginning / end of the current line</li>
<li><kbd>⌘</kbd> + <kbd>↑</kbd> <kbd>↓</kbd>: move the cursor at the beginning / end of the text field</li>
</ul>
<p>Finally, you can hold <kbd>⇧</kbd> while using the keyboard arrows to manipulate the selection – this is compatible with the previous shortcuts (like holding <kbd>⌥</kbd> to navigate by word)</p>
<p>We also support some useful mouse shortcuts:</p>
<ul>
<li>Double-click to select the word under your cursor</li>
<li>Triple-click to select the entire paragraph</li>
<li>Quadruple click to select the entire text</li>
</ul>
<p>And the magic part? Try dragging the mouse after one of these multi-clicks and see what happens!</p>
<h2>Other improvements</h2>
<ul>
<li>Increased the maximum scene duration to 120 seconds</li>
<li>Updated the Dribbble size preset to 1600 × 1200 px</li>
<li>Fixed a bug for line SVGs (open paths)</li>
<li>Fixed a bug in the mask text effects</li>
</ul>
`,fields:{date:`2022-06-14T00:00:00.000Z`,shortId:`2022-06-14`,slug:`2022-06-14-inline-text-editing`},frontmatter:{title:`Inline text editing`,video:{name:`20220614-inline-text-editing.mp4`,publicURL:`https://assets.jitter.video/20220614-inline-text-editing.mp4`},image:null}},{html:`<p>We released a new version of our Figma plugin, which increases compatibility with the features Figma released at Config 2022. We now support the Dark Mode 🌙, and all the new capabilities of Auto Layout:</p>
<ul>
<li>Negative spacing</li>
<li>Reverse order of the children layers</li>
<li>Individual paddings</li>
<li>Stroke included / excluded</li>
</ul>
<p>We are still missing a few properties (Variable fonts, Truncate mode, Individual strokes). We'll add support for these as soon as Figma grants access to these parameters in the plugin API.</p>
<h2>Other improvements</h2>
<ul>
<li>We fixed a bug where some soft line breaks were not exported correctly</li>
</ul>
`,fields:{date:`2022-05-25T00:00:00.000Z`,shortId:`2022-05-25`,slug:`2022-05-25-figma-plugin-dark-mode`},frontmatter:{title:`Figma plugin: Dark mode, Auto Layout and more`,video:{name:`20220525-figma-plugin-dark-mode.mp4`,publicURL:`https://assets.jitter.video/20220525-figma-plugin-dark-mode.mp4`},image:null}},{html:`<p>We're improving our Lottie export: texts are now exported as real vector shapes, which gives a crisp rendering of your letters and words in your animations.</p>
<p>This improvement is compatible with all the fonts: the default fonts available in Jitter (Google Fonts), your custom fonts, and even emojis. 💫</p>
<p>Thanks to this, text layers in Lottie now also support basic animations, like resize, rotate, opacity, color or stroke.</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed a bug that would prevent to move layers with keyboard arrows</li>
<li>Fixed a bug that would prevent the display of the "New Animation" menu for masks</li>
</ul>
`,fields:{date:`2022-05-10T00:00:00.000Z`,shortId:`2022-05-10`,slug:`2022-05-10-crisp-texts-in-lottie`},frontmatter:{title:`Better text support in Lottie`,video:{name:`20220510-crisp-texts-in-lottie.mp4`,publicURL:`https://assets.jitter.video/20220510-crisp-texts-in-lottie.mp4`},image:null}},{html:`<p>We are releasing a new version of our plugin that lets you export your Figma designs to Lottie. It is as simple as before:</p>
<ol>
<li>Import your Figma artboard to Jitter in 1 click with the plugin</li>
<li>Add animations in a few clicks in Jitter</li>
<li>Export your animation in the Lottie format
Then you can include your Lottie animations to your interfaces, apps, websites, Webflow projects or LottieFiles account seamlessly.</li>
</ol>
<h2>Figma plugin: export custom shapes as SVGs</h2>
<p>We're releasing a new version of our Figma plugin that exports most custom shapes as SVGs. The assets imported in Jitter are crisp at any scale, and you can iterate on some properties (color, stroke) directly in Jitter.</p>
<h2>Other improvements</h2>
<ul>
<li>Fixed a bug that would not set default values when adding a shadow or a stroke</li>
</ul>
`,fields:{date:`2022-05-03T00:00:00.000Z`,shortId:`2022-05-03`,slug:`2022-05-03-figma-to-lottie`},frontmatter:{title:`Figma to Lottie`,video:{name:`20220503-figma_to_lottie.mp4`,publicURL:`https://assets.jitter.video/20220503-figma_to_lottie.mp4`},image:null}},{html:`<p>We just added one of the most requested features: you can now export your creations in Lottie format.</p>
<p>Lottie is a lightweight and interactive format that lets your embed high-quality, vector animations in your websites or apps.</p>
<p>The Lottie export is currently in beta. Here are the features that are not supported yet:</p>
<ul>
<li>Text animations (we use a fade-in / fade-out instead)</li>
<li>Mask animations (we use a fade-in / fade-out instead)</li>
<li>Donuts and pies</li>
</ul>
<p>We are currently working on adding support for these features.</p>
<h2>Other improvements</h2>
<ul>
<li>Added the APNG export format</li>
<li>Prevented a crash when resizing artboards to a size of 0</li>
<li>Improved the handling of GIF layers</li>
<li>Improved the export page</li>
<li>Improved the sign-up flow</li>
<li>Added support for texts without background fill</li>
</ul>
`,fields:{date:`2022-04-20T00:00:00.000Z`,shortId:`2022-04-20`,slug:`2022-04-20-lottie-export`},frontmatter:{title:`Lottie export – Public beta`,video:{name:`20220420-lottie_export_beta.mp4`,publicURL:`https://assets.jitter.video/20220420-lottie_export_beta.mp4`},image:null}},{html:`<p>We dramatically improved the quality of transparent GIF exports.
Due to the limitations of the GIF format, some exports could display a colorful drop shadow on the edges of the exported layers.
We optimised the transparent GIF export parameters: transparent GIFs are now as sharp as they should be!</p>
<h2>Optional fill for shapes</h2>
<p>You can now remove the Fill of the shapes in Jitter: you can now style an element with just a stroke, and an optional shadow.
For this, you just have to select the shape, and disable the "Background" field in the property panel (in Design mode).</p>
<p>This feature will be supported on texts soon.</p>
<h2>Figma plugin improvements</h2>
<p>We published a new version of the Figma plugin. In this version:</p>
<ul>
<li>Hidden layers are now exported to Jitter</li>
<li>Shapes with no fill are now exported natively</li>
<li>We fixed a bug where some masked layers could make the plugin crash</li>
</ul>
`,fields:{date:`2022-02-25T00:00:00.000Z`,shortId:`2022-02-25`,slug:`2022-02-25-transparent-gif-export`},frontmatter:{title:`Transparent GIF export`,video:{name:`20220225-transparent_gif_export.mp4`,publicURL:`https://assets.jitter.video/20220225-transparent_gif_export.mp4`},image:null}},{html:`<p>You can now import GIFs in your Jitter projects!
GIFs work like any other media in Jitter: for instance you can add corner radius, strokes or shadows easily in the Design mode, and you can animate the GIF in the Animate mode.</p>
<p>Adding a GIF to your scene will also add a segment in the timeline (like videos).
Adjusting the size of the segment will trim the GIF, just like a regular video.
And if you go beyond the duration of the GIF, it will just loop.</p>
<p>⚠️ This feature is only available in Chrome for now, it will be released in other browsers later on.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Added more templates to the Gallery</li>
<li>Added the 3x export size when relevant</li>
<li>Improved how we display video frames in the Animate mode</li>
<li>Improved the Export process to make it work on more browsers</li>
<li>Fixed a bug when resizing a group would not resize its rotated children properly</li>
<li>Fixed an export bug where the last frame of the video was not taken into account</li>
<li>Fixed the corner radius property on some videos</li>
<li>Fixed a bug with easing functions what would result in invalid colors</li>
</ul>
`,fields:{date:`2022-01-14T00:00:00.000Z`,shortId:`2022-01-14`,slug:`2022-01-14-import-gifs`},frontmatter:{title:`Import GIFs to your projects`,video:{name:`20220114-gifs.mp4`,publicURL:`https://assets.jitter.video/20220114-gifs.mp4`},image:null}},{html:`<p>Masks are now available in Jitter! To create a mask, just select multiple layers, and press <kbd>⌘</kbd><kbd>⌃</kbd><kbd>M</kbd>: the last layer of the selection will be used as a mask for the other layers of the selection.
Then, to create your best effects, you can animate:</p>
<ul>
<li>The mask group (all the layers)</li>
<li>The masked layers (all the layers of the group except the last one)</li>
<li>The mask (only the last layer of the group)</li>
</ul>
<p>To remove the mask, you can simply select the masked group, and hit <kbd>⇧</kbd><kbd>⌘</kbd><kbd>⌃</kbd><kbd>M</kbd>.</p>
<p>All of these options are also available from the right-click menu.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>The minimum scene duration is now 100ms</li>
<li>Launched the Jitter blog at blog.jitter.video</li>
<li>Improved the export flow</li>
<li>Fixed a bug that could prevent to import some SVGs</li>
<li>Fixed a bug when resizing a rotated group</li>
</ul>
`,fields:{date:`2021-12-16T00:00:00.000Z`,shortId:`2021-12-16`,slug:`2021-12-16-masks`},frontmatter:{title:`Masks`,video:{name:`20211216-masks.mp4`,publicURL:`https://assets.jitter.video/20211216-masks.mp4`},image:null}},{html:`<p>When you import a SVG, you can now edit some basic properties directly in Jitter, like the fill color, the stroke color, and the stroke width.
It is now also easier to resize a SVG: instead of cropping the SVG, we now rescale it.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>The font style menu now displays human-readable values (“Light”, “Regular”, “Bold”…)</li>
<li>Removed the corner radius property for SVG media</li>
<li>Fixed a contrast issue on warning messages</li>
<li>Improved the labels in the Export Format menu</li>
<li>Added transparent background templates in the gallery</li>
<li>Added a “NEW” badge for new templates in the gallery</li>
<li>Improved the progress bar accuracy during the export</li>
</ul>
`,fields:{date:`2021-10-29T00:00:00.000Z`,shortId:`2021-10-29`,slug:`2021-10-29-edit-svgs-natively`},frontmatter:{title:`Edit SVGs natively`,video:{name:`20211029-svg.mp4`,publicURL:`https://assets.jitter.video/20211029-svg.mp4`},image:null}},{html:`<p>You can now export your GIF and videos with a transparent background.
To do this, you can simply remove the background of your artboard in the editor, or choose a transparent export format from the export page.</p>
<p>We support 2 video formats with transparency: .webm and .mov (ProRes 4444) so that you can use your transparent videos on a maximum number of platforms, like the web or video editing apps.</p>
<p>GIFs with a transparent background are also supported.</p>
<h2>New export options (file format, fps, GIF loop)</h2>
<p>We added more export options in the export page.
You can change the frame rate (15fps, 30fps, 60fps), decide if you want your GIFs to loop, and change the file format.</p>
<p>We now support the following file formats:</p>
<ul>
<li>.mp4</li>
<li>.webm (with optional transparency)</li>
<li>.mov (with optional transparency – ProRes4444)</li>
<li>.gif (with optional transparency)</li>
<li>.png (exports all the frames as PNGs)</li>
</ul>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Improved how the editor is displayed on mobile</li>
<li>Fixed a bug when looping playback on very short animations</li>
</ul>
`,fields:{date:`2021-10-19T00:00:00.000Z`,shortId:`2021-10-19`,slug:`2021-10-19-transparent-background-export`},frontmatter:{title:`Transparent background export`,video:{name:`20211019-transparent_bg.mp4`,publicURL:`https://assets.jitter.video/20211019-transparent_bg.mp4`},image:null}},{html:`<p>We just added a much requested feature: you can now loop the playback when previewing your animation.
It works both on the whole scene, or on the selected animations.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Added new templates to the gallery</li>
<li>Improved the video encoder</li>
<li>Fixed a bug that would make the application crash when deleting groups with animations</li>
</ul>
`,fields:{date:`2021-09-20T00:00:00.000Z`,shortId:`2021-09-20`,slug:`2021-09-20-loop-playback-preview`},frontmatter:{title:`Loop playback preview`,video:{name:`20210920-loop_playback.mp4`,publicURL:`https://assets.jitter.video/20210920-loop_playback.mp4`},image:null}},{html:`<p>Timeline animations now snap with each other: if you drag a segment near the edge of another segment, you'll feel some magnetism between segments, just like when you move objects on the canvas. And of course, the same thing happens when resizing a timeline segment.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>You can now trigger the Hand tool by clicking on your mouse wheel</li>
<li>You can now sign in and login with Google in 1 click – no need for passwords or magic links anymore!</li>
<li>You can now set a text to UPPERCASE or lowercase in the text inspector</li>
<li>Improved the styling of forms on all the website</li>
<li>Improved video encoding quality</li>
<li>Added more fonts to the default font list</li>
<li>Added tooltips to the main actions buttons in the editor</li>
<li>Fixed a bug that occured while hovering the layers in the layer list</li>
</ul>
`,fields:{date:`2021-09-09T00:00:00.000Z`,shortId:`2021-09-09`,slug:`2021-09-09-animation-snapping`},frontmatter:{title:`Animation snapping`,video:{name:`20210909-timeline_snapping.mp4`,publicURL:`https://assets.jitter.video/20210909-timeline_snapping.mp4`},image:null}},{html:`<p>It is now possible to rename your layers by double-clicking on the layer name in the layer list.
This also works for most animations in the timeline (except the elementary actions such as “Move”, “Scale”, etc.).</p>
<h2>Hide &#x26; show layers</h2>
<p>We added the possibility to hide a layer from the layer list.
That's particularly handy if you want to concentrate on one part of the animation.
To do so, just hover the layer in the layer list, and click on the “Eye” icon.</p>
<h2>Actions on files</h2>
<p>It is now possible to rename, duplicate or delete a file from the editor.
To do so, you can click on the chevron next to the file name (in the top bar), and pick one of these actions from the menu.
It is also possible to rename the file by clicking directly on the file name.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Playback now stops when switching to the Design tab</li>
<li>Display a warning message when opening Jitter from an unsupported browser (Jitter is currently optimized to run on the latest version of Google Chrome for Desktop)</li>
<li>Improved the export page</li>
<li>Improved stability when opening an existing project</li>
<li>Fixed an issue with texts when importing Figma projects</li>
<li>Fixed a bug that occured when ungrouping an empty group</li>
</ul>
`,fields:{date:`2021-08-26T00:00:00.000Z`,shortId:`2021-08-26`,slug:`2021-08-26-rename-layers-inline`},frontmatter:{title:`Rename layers inline`,video:{name:`20210826-rename_inline.mp4`,publicURL:`https://assets.jitter.video/20210826-rename_inline.mp4`},image:null}},{html:`<p>You can now import videos in your Jitter projects.
Once imported, the videos are represented by a segment in the timeline.
You can crop the video by resizing the segment.
We currently support the .mp4 and .mov formats.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>It is now possible to reset your password and update your email in your account</li>
<li>It is now possible to zoom the canvas by pressing ctrl or meta key while scrolling</li>
<li>We now handle custom fonts with no name in their metas</li>
<li>The playback now stops when switching to the Design tab</li>
<li>Added more fonts to the list of available fonts</li>
<li>Added an alternate export method</li>
<li>Added strokes on groups</li>
<li>Added more animations on groups (color, resize…)</li>
<li>Improved the export flow</li>
<li>Improved the loading of custom fonts</li>
<li>Improved the video and GIF encoder</li>
<li>Improved font and asset uploads</li>
<li>Fixed some import warnings</li>
</ul>
`,fields:{date:`2021-08-13T00:00:00.000Z`,shortId:`2021-08-13`,slug:`2021-08-13-video-support`},frontmatter:{title:`Video support`,video:{name:`20210813-video.mp4`,publicURL:`https://assets.jitter.video/20210813-video.mp4`},image:null}},{html:`<p>We now support stroke natively in Jitter.
You can adjust the following parameters, the width, color and position (inside, outside, center).
Strokes are currently supported on all layer types, except groups.</p>
<h2>Stroke animation</h2>
<p>It is also possible to animate the stroke properties, just like any other property.
You can change the weight and color of the stroke, and apply an easing function.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Improved the video encoder performance</li>
<li>Fixed layout problem that would hide the shadow field in the design inspector</li>
<li>Fixed a bug where empty groups in the timeline would make the application crash</li>
<li>Fixed a bug that would prevent opening some files</li>
<li>Fixed a bug when ungrouping layers</li>
<li>Fixed a bug for timeline groups with a duration of 0</li>
</ul>
`,fields:{date:`2021-07-08T00:00:00.000Z`,shortId:`2021-07-08`,slug:`2021-07-08-stroke`},frontmatter:{title:`Stroke`,video:{name:`20210708-stroke.mp4`,publicURL:`https://assets.jitter.video/20210708-stroke.mp4`},image:null}},{html:`<p>We just released a much requested productivity improvement: you can now duplicate a layer by holding <kbd>alt</kbd> while dragging it on the canvas.
All the layer properties are duplicated, including its animations: you can design an animated layer once, and duplicate it in one click.
Huge time saver!</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Added the GIF 2x export option</li>
<li>Improved the preview of animation presets for images</li>
<li>Improved layout of pricing page</li>
<li>Improved performance of the video encoder</li>
<li>Fixed a bug when ungrouping layers</li>
<li>Fixed a layout bug where the Intercom bubble would hide some sections of the inspector</li>
<li>Fixed a bug when deleting multiple groups at once</li>
<li>Fixed a bug where the Hide and Show actions could have a duration</li>
<li>Fixed a display bug on the timeline time ruler</li>
</ul>
`,fields:{date:`2021-07-01T00:00:00.000Z`,shortId:`2021-07-01`,slug:`2021-07-01-duplicate-layers-by-holding-kbdaltkbd-while-dragging`},frontmatter:{title:`Duplicate layers by holding <kbd>alt</kbd> while dragging`,video:{name:`20210701-duplicate.mp4`,publicURL:`https://assets.jitter.video/20210701-duplicate.mp4`},image:null}},{html:`<p>We just added 2 new types of animations: Hide and Show.</p>
<ul>
<li>The “Hide” animation lets you hide an item instantly</li>
<li>The “Show” animation lets you display an item instantly</li>
</ul>
<p>To add these animations, you can click on the “New animation” button, head to the “Custom” tab, and select the “Hide / Show” item.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>It is now possible to drag &#x26; drop images from your computer files to your Jitter window</li>
<li>It is now possible to import multiple images at once from the file picker</li>
<li>It is now possible to duplicate a layer with <kbd>⌘</kbd><kbd>D</kbd> – this action is also available from the right-click menu</li>
<li>Fixed a bug where animations with a duration of 0 would disappear from the timeline</li>
<li>Fixed a bug when copying a text effect to another type of layer</li>
<li>Fixed a bug that would not update the size of the text box when changing the font</li>
<li>Improved behavior when adding multiple animations of the same type to the same object</li>
</ul>
`,fields:{date:`2021-06-21T00:00:00.000Z`,shortId:`2021-06-21`,slug:`2021-06-21-hide--show-animations`},frontmatter:{title:`Hide / Show animations`,video:{name:`20210621-hide_show.mp4`,publicURL:`https://assets.jitter.video/20210621-hide_show.mp4`},image:null}},{html:`<p>We are thrilled to introduce a huge productivity improvement: it is now possible to edit multiple items simulatenously!</p>
<p>You can select multiple layers by holding <kbd>⇧</kbd> while clicking on them in the canvas or the layer list.
Once they are selected, the inspector shows the property fields shared across all the layers.
You can edit one value there, and all the selected layers will get this new value.</p>
<p>It is the same for animations: if you select multiple animations in the timeline with the <kbd>⇧</kbd> key, you can then update their properties all at once.
This works with all kinds of animations: presets, text animations, and custom animations</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>New export page UI</li>
<li>Added more items to the gallery</li>
<li>Improved the way Jitter handles encoding errors (if any)</li>
</ul>
`,fields:{date:`2021-06-09T00:00:00.000Z`,shortId:`2021-06-09`,slug:`2021-06-09-edit-multiple-layers-or-animations-simultaneously`},frontmatter:{title:`Edit multiple layers or animations simultaneously`,video:{name:`20210609-multi_edit.mp4`,publicURL:`https://assets.jitter.video/20210609-multi_edit.mp4`},image:null}},{html:`<p>We greatly improved the way we handle text layers: you can now adust the letter spacing.
The letter spacing unit is percents of the font size.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Converted line height unit to percents</li>
<li>Added examples to the gallery</li>
<li>Improved performance to display examples from the gallery</li>
<li>UI improvements on the Figma plugin</li>
<li>Text can now be imported natively from Figma</li>
<li>Text with missing fonts can now be converted to native text by replacing or uploading the font</li>
</ul>
`,fields:{date:`2021-05-31T00:00:00.000Z`,shortId:`2021-05-31`,slug:`2021-05-31-letter-spacing-support`},frontmatter:{title:`Letter spacing support`,video:{name:`20210531-letter_spacing.mp4`,publicURL:`https://assets.jitter.video/20210531-letter_spacing.mp4`},image:null}},{html:`<p>Adding text effects is now easier than ever: when a text is selected and you click on the “New animation” button, we'll display a list of text animations sorted by effect.
Once a text animation is applied, you can easily change the effect to test other possibilities.
And of course, it is still possible to apply the effect to letters, words or lines, just like before.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Updated landing page</li>
<li>Added YouTube tutorials to My Files page</li>
</ul>
`,fields:{date:`2021-05-20T00:00:00.000Z`,shortId:`2021-05-20`,slug:`2021-05-20-new-text-effect-menu`},frontmatter:{title:`New text effect menu`,video:{name:`20210520-new_text_effects.mp4`,publicURL:`https://assets.jitter.video/20210520-new_text_effects.mp4`},image:null}},{html:`<p>You can now zoom in and zoom out in the timeline.
If you use a trackpad, you can use the sinple “pinch to zoom” gesture.
If you use a mouse, you can hover the timeline with your mouse cursor, and scoll while holding the <kbd>ctrl</kbd> key.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Right click menu: it is now possible to access the contextual menu for layers and animations with a right click.</li>
<li>Improved Subscription flow</li>
<li>Updated Pricing page</li>
</ul>
`,fields:{date:`2021-05-13T00:00:00.000Z`,shortId:`2021-05-13`,slug:`2021-05-13-timeline-zoom`},frontmatter:{title:`Timeline zoom`,video:{name:`20210513-timeline_zoom.mp4`,publicURL:`https://assets.jitter.video/20210513-timeline_zoom.mp4`},image:null}},{html:`<p>It is now possible to sync your Figma exports with your Jitter projects using our Figma plugin.
If the frame you want to export has already been exported to Jitter, you can choose to resync it with the corresponding Jitter project(s): all the animations you started to make remain untouched.
This allows you to design with the power of Figma, and animate with the power of Jitter.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Updated landing page &#x26; My Files page</li>
<li>Fixed UI overlay bug for color picker</li>
</ul>
`,fields:{date:`2021-05-10T00:00:00.000Z`,shortId:`2021-05-10`,slug:`2021-05-10-sync-figma-projects`},frontmatter:{title:`Sync Figma projects`,video:{name:`20210510-figma_sync.mp4`,publicURL:`https://assets.jitter.video/20210510-figma_sync.mp4`},image:null}},{html:`<p>Custom animations now support initial values.
This is very handy to make your layers appear in the scene, while leaving their design untouched.</p>
<p>To activate the “Initial value” field, you just have to click on the + button at the top of the custom action inspector.
Then, you can enter a value for the “From” field and / or for the “To” field.</p>
<p>Here is an example, to make a simple “Fade in” animation:</p>
<ul>
<li>Add a new custom animation (Opacity)</li>
<li>Activate the “Initial value” field by clicking on the + button</li>
<li>In the “From” field, enter the value 0</li>
<li>In the “To” field, press <kbd>⌫</kbd> to remove the value: you'll see the opacity value of the layer in its Design state</li>
</ul>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Added “Zoom to fit” option (also accessible with the <kbd>⇧</kbd><kbd>1</kbd> keyboard shortcut)</li>
<li>Users can now choose between a password or magic link login</li>
<li>Projects imported from Figma are now opened by default on the Animate tab</li>
<li>Users are now automatically redirected to the editor after sign up / login</li>
<li>Fixed a bug for videos with opacity &#x3C; 100%</li>
<li>Fixed a bug for groups with no children</li>
<li>Updated landing page</li>
</ul>
`,fields:{date:`2021-05-03T00:00:00.000Z`,shortId:`2021-05-03`,slug:`2021-05-03-animations-with-initial-value`},frontmatter:{title:`Animations with initial value`,video:{name:`20210503-initial_value.mp4`,publicURL:`https://assets.jitter.video/20210503-initial_value.mp4`},image:null}},{html:`<p>Our Figma plugin just got published on Figma Community: you can <a href="https://www.figma.com/community/plugin/961270034818256057">install it here</a>!
This plugin allows you in import a Figma project into Jitter, which means that you don't need to recreate the design from scratch in Jitter anymore. This is a huge time saver.</p>
<p>Here is how the plugin works:</p>
<ul>
<li>Open the plugin</li>
<li>Select a Figma frame, and click the “Export” button</li>
<li>Open the project in Jitter and create some magic! ✨</li>
</ul>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Added an “Import from Figma” button in the file list</li>
<li>Display the file name in the top bar of the editor</li>
</ul>
`,fields:{date:`2021-04-15T00:00:00.000Z`,shortId:`2021-04-15`,slug:`2021-04-15-figma-plugin`},frontmatter:{title:`Figma plugin`,video:{name:`20210415-figma.mp4`,publicURL:`https://assets.jitter.video/20210415-figma.mp4`},image:null}},{html:`<p>Groups just got a big upgrade!
They now support:</p>
<ul>
<li>A “Clip content” option (this will clip the content outside of the group boundaries)</li>
<li>A Corner Radius property</li>
<li>A Color Fill property</li>
<li>A Shadow property</li>
</ul>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Fixed a rendering bug for groups with opacity &#x3C; 100% or with shadows</li>
<li>Improved the rendering engine to make the editing experience more fluid</li>
<li>Added default values for Shadow and Background fields</li>
<li>The timeline now crolls horizontally to show the animation selected last</li>
<li>Improved the font rendering for a more consistent experience in the editor and in the exported files</li>
</ul>
`,fields:{date:`2021-04-08T00:00:00.000Z`,shortId:`2021-04-08`,slug:`2021-04-08-clipping-groups`},frontmatter:{title:`Clipping groups`,video:{name:`20210408-group_clipping.mp4`,publicURL:`https://assets.jitter.video/20210408-group_clipping.mp4`},image:null}},{html:`<p>The export just got a big upgrade: exporting a GIF is now on average 4 times faster, and exporting a video is now on average 7 times faster (!!).
To benefit from this upgrade, you just have to upgrade to the latest version of Chrome (89 and upwards) and reload the page.</p>
<p>Mac M1 computers will support this feature later.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>It is now possible to fold / unfold a layer group without selecting it</li>
<li>Selecting a layer in the canvas now displays it in the layer list (auto unfold its parent groups, and auto scroll)</li>
<li>Added more examples to the Gallery</li>
<li>Added a Pricing page in the top bar</li>
<li>Updated the Subscribe page</li>
<li>Enabled HD export for up to 2160×2160px resolution</li>
<li>Fixed a bug to resize text boxes inside a group</li>
<li>Fixed a bug for resizing text boxes with the <kbd>⌥</kbd> key pressed</li>
</ul>
`,fields:{date:`2021-03-31T00:00:00.000Z`,shortId:`2021-03-31`,slug:`2021-03-31-super-fast-video-export-`},frontmatter:{title:`Super fast video export ⚡`,video:{name:`20210331-fast_export.mp4`,publicURL:`https://assets.jitter.video/20210331-fast_export.mp4`},image:null}},{html:`<p>You can now select multiple layers and create a group with them!
To do this, you can simply select the layers you want to group, and press <kbd>⌘</kbd><kbd>G</kbd> (or <kbd>ctrl</kbd><kbd>G</kbd> on Windows).
If you want to ungroup them, you can simply select the group, and press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>G</kbd> (or <kbd>⇧</kbd><kbd>ctrl</kbd><kbd>G</kbd> on Windows).</p>
<p>Groups in Jitter work like frames in Figma: their size and position is determined when they are created.
After a group is created, changing the size or position of the children will not automatically change the group's bounding box.</p>
<p>By default, when you resize a group, it will resize all the children proportionally.
However, if you press the <kbd>ctrl</kbd> key while resizing, it will simply resize the group boundaries and leave the children untouched.</p>
<h2>Hand tool</h2>
<p>You can now move the canvas with the Hand tool. To do this:</p>
<ul>
<li>Press <kbd>H</kbd> and keep the key pressed – the cursor will change to a hand</li>
<li>Click an drag your mouse to move navigate in the work zone</li>
</ul>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Added more keyboard shortcuts (press <kbd>R</kbd> to create a rectangle, press <kbd>O</kbd> to create an ellipse, press <kbd>T</kbd> to create a text)</li>
<li>Fixed a bug that would prevent the drag of the selected element if it was under another element</li>
<li>Swap the export button and zoom menu in the top bar</li>
<li>Updated the login page</li>
</ul>
`,fields:{date:`2021-03-10T00:00:00.000Z`,shortId:`2021-03-10`,slug:`2021-03-10-grouping-layers`},frontmatter:{title:`Grouping layers`,video:{name:`20210310-groups.mp4`,publicURL:`https://assets.jitter.video/20210310-groups.mp4`},image:null}},{html:`<p>All your files now automatically sync to the cloud: as soon as you are logged in, you can access them from any browser, and they are always up to date.
This is a first step towards a seamless real-time collaboration experience, and we can't wait to push this further!</p>
<h2>Zoom menu</h2>
<p>We added a menu in the top bar that lets you adjust the canvas zoom level.
We also added some keyboard shortcuts for this:</p>
<ul>
<li>Zoom in by pressing the <kbd>+</kbd> key</li>
<li>Zoom out by pressing the <kbd>-</kbd> key</li>
<li>Zoom to 100% by pressing the <kbd>⇧</kbd><kbd>0</kbd> key combination</li>
</ul>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>Fixed a bug that would cause the canvas to zoom out instantly on Windows</li>
<li>Increased the max GIF export size</li>
<li>Updated our Terms &#x26; Conditions and Privacy Policy</li>
</ul>
`,fields:{date:`2021-03-03T00:00:00.000Z`,shortId:`2021-03-03`,slug:`2021-03-03-cloud-file-synchronization`},frontmatter:{title:`Cloud file synchronization`,video:{name:`20210303-file_sync.mp4`,publicURL:`https://assets.jitter.video/20210303-file_sync.mp4`},image:null}},{html:`<p>This week is mostly about bug fixes and stabilization:</p>
<ul>
<li>Increased the draggable area around objects</li>
<li>Fixed cursor conflicts for small or narrow objects</li>
<li>Fixed a bug that would make the Typewriter effect crash with texts of only 1 letter</li>
<li>We now automatically redirect logged users to their file list</li>
<li>Fixed a bug for ellipse animations (negative ratio, negative width)</li>
</ul>
`,fields:{date:`2021-02-24T00:00:00.000Z`,shortId:`2021-02-24`,slug:`2021-02-24-improvements--fixes`},frontmatter:{title:`Improvements & fixes`,video:{name:`20210224-bug_fixes.mp4`,publicURL:`https://assets.jitter.video/20210224-bug_fixes.mp4`},image:null}},{html:`<p>You can now scroll the timeline horizontally.
This makes it easier to animate longer projects and focus on one part of the animation.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>It is now possible to edit the artboard duration graphically in the timeline</li>
<li>We now display the artboard duration next to the artboard name in the canvas</li>
<li>We now use the project name to name the exported file (.mp4 or .gif)</li>
<li>Fixed a bug in the timeline when there were no animations</li>
<li>Fixed a bug that would make the application crash on some text effects</li>
<li>Fixed the layer header styling</li>
</ul>
`,fields:{date:`2021-02-17T00:00:00.000Z`,shortId:`2021-02-17`,slug:`2021-02-17-scrollable-timeline`},frontmatter:{title:`Scrollable timeline`,video:{name:`20210217-timeline_scroll.mp4`,publicURL:`https://assets.jitter.video/20210217-timeline_scroll.mp4`},image:null}},{html:`<p>We are really excited to open the beta to the public, and to launch Jitter on Product Hunt!</p>
<p>Jitter is still in early stage so some things might not work as expected, but it is really important we get more feedback from our users.
In particular, we really want to learn about your use cases and how we can improve the tool for you.
So please reach out to us to give us honest feedback, we really want to hear the truth (even if it hurts sometimes).</p>
<p>Our goal is to make a simple and modern tool for motion design, and we need you for this :)
Can't wait to see what you create!</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>The design tab is now selected by default when you open a project with no animations</li>
<li>When opening a project, we now set the zoom level so the arboard is entirely visible</li>
<li>The default font size is now proportional to the artboard size</li>
<li>Updated the “Join the beta” form</li>
<li>Added hover effect on gallery items</li>
<li>Added a subscribe link to My Account page</li>
</ul>
`,fields:{date:`2021-02-09T00:00:00.000Z`,shortId:`2021-02-09`,slug:`2021-02-09-jitter-is-now-in-public-beta`},frontmatter:{title:`Jitter is now in public beta!`,video:{name:`20210209-video.mp4`,publicURL:`https://assets.jitter.video/20210209-video.mp4`},image:null}},{html:`<p>The export menu now proposes multiple options, with:</p>
<ul>
<li>Standard video sizes: 480p, 720p, 1080p</li>
<li>Design-ready video sizes: 0.5x, 1x, 2x</li>
<li>Design-ready GIF sizes: 0.5x, 1x.</li>
</ul>
<p>The standard video sizes will scale up or scale down your artboard size for the export, in order to match the 480p, 720p or 1080p resolution.
The design-ready video &#x26; GIF sizes will export at the artboard size, with the multiplicating factor.</p>
<h2>Free video exports under 480p</h2>
<p>We also introduce a Free vs. <strong>PRO</strong> plan.
In the free plan, you can export any video size up to 480p, and any GIF size up to 360p.
HD video export (artboard size > 480 px) and large GIF export (artboard size > 360 px) are available under the <strong>PRO</strong> plan.</p>
<h2>Other improvements &#x26; fixes</h2>
<ul>
<li>It is now possible to move timeline segments with keyboard arrows</li>
<li>Made the example gallery page available to anyone</li>
<li>Users can now try the editor without being logged-in (but you still have to be looged in to save your files)</li>
</ul>
`,fields:{date:`2021-01-29T00:00:00.000Z`,shortId:`2021-01-29`,slug:`2021-01-29-export-menu`},frontmatter:{title:`Export menu`,video:{name:`20210129-export_menu.mp4`,publicURL:`https://assets.jitter.video/20210129-export_menu.mp4`},image:null}},{html:`<p>Today we release text animation presets.
Just like for regular presets, you can add a “In” preset to make your text appear, and a “Out” preset to make it disappear.
Text presets enable you to animate texts:</p>
<ul>
<li>Letter by letter,</li>
<li>Word by word,</li>
<li>or Line by line.</li>
</ul>
<p>You can customize the animation of each node (letter, word, line), and the offset between each of these nodes.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>It is now possible to move timeline segments with keyboard arrows</li>
<li>It is now possible to edit objects graphically between “in” and “out” animations</li>
<li>It is now possible to edit objects graphically when the time cursor is at the end of an operation</li>
<li>The scene size and duration are now available in both Design and Animate modes</li>
<li>Added more examples to the gallery</li>
<li>Changed the playback behavior of actions in “in” mode</li>
<li>Updated the text effects inspector</li>
<li>Fixed a bug on the slide direction of text effects</li>
<li>Fixed a display bug that would display a small part of the object before a masking animation</li>
<li>Changed how you can define initial values for actions</li>
<li>Renamed items in the inspector menu</li>
</ul>
`,fields:{date:`2021-01-22T00:00:00.000Z`,shortId:`2021-01-22`,slug:`2021-01-22-text-presets`},frontmatter:{title:`Text presets`,video:{name:`20210122-text_presets.mp4`,publicURL:`https://assets.jitter.video/20210122-text_presets.mp4`},image:null}},{html:`<p>Today we release animation presets: they allow to add rich animations to your objects in just one click.
We reorganised the main animation menu, which has now 3 tabs:</p>
<ul>
<li><strong>In:</strong> lists the presets to make an object appear in the scene</li>
<li><strong>Out:</strong> lists the presets to make an object disappear from the scene</li>
<li><strong>Custom:</strong> lists all the elementary actions, if you want to build a custom animation from scratch</li>
</ul>
<p>You can also break down the presets into their individual actions, if you want to fully customize them.
You can find this option in the contextual menu, in the top right of the inspector.
This feature is not yet available on mask presets.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Fixed a problem with the URLs to share projects</li>
<li>Fixed a display bug for groups of layers when the opacity was &#x3C;100%</li>
<li>Updated default parameters when adding a new shape</li>
<li>Updated the animation menu style from dark to light mode</li>
</ul>
`,fields:{date:`2021-01-15T00:00:00.000Z`,shortId:`2021-01-15`,slug:`2021-01-15-animation-presets`},frontmatter:{title:`Animation presets`,video:{name:`20210115-presets.mp4`,publicURL:`https://assets.jitter.video/20210115-presets.mp4`},image:null}},{html:`<p>We added a menu at the top right of the inspector.
For layers and animations, you can now access contextual commands such as rename, delete, group, ungroup…</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Fixed a display bug for a group of objects with opacity &#x3C; 100%</li>
<li>Fixed a bug when resizing text boxes</li>
<li>Added more examples to the gallery</li>
</ul>
`,fields:{date:`2021-01-08T00:00:00.000Z`,shortId:`2021-01-08`,slug:`2021-01-08-contextual-menu`},frontmatter:{title:`Contextual menu`,video:{name:`20210108-happy_new_year.mp4`,publicURL:`https://assets.jitter.video/20210108-happy_new_year.mp4`},image:null}},{html:`<p>You can now group animations in the timeline.
It works like for grouping layers in regular design tools: select the animations you want to group and press <kbd>⌘</kbd><kbd>G</kbd>.
To ungroup, selected the element and press <kbd>⌘</kbd><kbd>⇧</kbd><kbd>G</kbd>.
Grouping animations together is particularly useful to organize the timeline in a more logical way.</p>
<h2>Rename animation groups</h2>
<p>To go even further, it is now possible to rename the animation groups.
For instance, you can make a group of “Move” + “Opacity” and name it “Slide in”.
Or, you can group all the animations of the beginning of your scene, and name it “Intro”.
This is particularly useful to organize the timeline in a more readable way.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Added a 5px security margin before starting to drag elements</li>
<li>Added an empty state to the file list</li>
<li>Fixed a bug that would reorder items in the layer list and the timeline when dragging them</li>
<li>Improved the experience while reordering items</li>
<li>Updated UI of the timeline and the layer list</li>
</ul>
`,fields:{date:`2020-12-19T00:00:00.000Z`,shortId:`2020-12-19`,slug:`2020-12-19-group-animations-in-the-timeline`},frontmatter:{title:`Group animations in the timeline`,video:{name:`20201219-group_animations.mp4`,publicURL:`https://assets.jitter.video/20201219-group_animations.mp4`},image:null}},{html:`<p>It is now possible to copy and paste animations.
For this:</p>
<ul>
<li>Step 1: Select the animation you want to copy and press <kbd>⌘</kbd><kbd>C</kbd></li>
<li>Step 2: Select the object you want to paste it on, and press <kbd>⌘</kbd><kbd>V</kbd></li>
</ul>
<p>That's it!
And of course, it also works with <kbd>ctrl</kbd><kbd>C</kbd> and <kbd>ctrl</kbd><kbd>V</kbd> on Windows and Linux.</p>
<h2>Copy &#x26; Paste layers (with their animations)</h2>
<p>It is also now possible to copy and paste layers: the duplicated layer will come with all its animations.
This is super helful when you have similar elements in your creations: you can design the animation once on the first object, and then make copies to speed up your workflow.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Added new examples to <a href="https://jitter.video/templates/">the gallery</a></li>
<li>It is now possible to move a multi-selection of layers with the keyboard arrows</li>
</ul>
`,fields:{date:`2020-12-11T00:00:00.000Z`,shortId:`2020-12-11`,slug:`2020-12-11-copy--paste-animations`},frontmatter:{title:`Copy & Paste animations`,video:{name:`20201211-copy_and_paste.mp4`,publicURL:`https://assets.jitter.video/20201211-copy_and_paste.mp4`},image:null}},{html:`<p>We are really excited to release the <a href="https://jitter.video/templates/">gallery of examples</a>.
In this gallery, you can click on any example to explore how it was done, and duplicate the file to remix it.</p>
<p>This is the first step towards our vision of:</p>
<ul>
<li>Enabling users to build on top of each other's work,</li>
<li>Enabling users to learn motion design through the tool.</li>
</ul>
<p>We can't wait to add more examples to the gallery, and see what you create. Happy remixing!</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Improved the navigation between the app sections</li>
<li>Enable to remix projects</li>
<li>The file list is now accessible at the <code>jitter.video/files</code> URL</li>
<li>Stop playback when leaving the editor</li>
<li>Decreased timeline grid to 10ms for more precision</li>
<li>Updated the interface of the Move action with handles</li>
<li>Fixed multiple display bugs (multi-selection, Move action…)</li>
<li>Cancel native trackpad gestures on the editor</li>
<li>Fix “pinch to zoom out” behavior on Safari</li>
<li>Stop auto-creating a file when the file list is empty</li>
</ul>
`,fields:{date:`2020-12-04T00:00:00.000Z`,shortId:`2020-12-04`,slug:`2020-12-04-example-gallery`},frontmatter:{title:`Example gallery`,video:{name:`20201204-gallery.mp4`,publicURL:`https://assets.jitter.video/20201204-gallery.mp4`},image:null}},{html:`<p>This release is mostly about consolidating what we shipped in the previous weeks.</p>
<ul>
<li>Improved the graphical editing of Move action</li>
<li>Added an arrow head to represent the direction of the Move actions</li>
<li>Display the size and angle information near the mouse cursor when editing graphically</li>
<li>Improve responsiveness when dragging the time cursor in the timeline</li>
<li>Fixed a bug on the Resize action, where the object would sometimes jump</li>
<li>Shortened the export page URLs</li>
</ul>
`,fields:{date:`2020-11-27T00:00:00.000Z`,shortId:`2020-11-27`,slug:`2020-11-27-improvements-and-fixes`},frontmatter:{title:`Improvements and fixes`,video:{name:`20201127-improvements.mp4`,publicURL:`https://assets.jitter.video/20201127-improvements.mp4`},image:null}},{html:`<p>We just added the ellipse shape.
It is great for making perfect circles, but we  also added a few extra cursors you can play with:</p>
<ul>
<li><strong>Donut</strong>: this creates a hole in the ellipse, with a number between 0% (no hole) and 100% (as big as the ellipse)</li>
<li><strong>Sweep</strong>: this creates a pie, with a number between 0% and 100%</li>
<li><strong>Start angle</strong>: this represents the angle where the pie starts</li>
</ul>
<p>These 3 parameters can be combined together – and of course, you can animate them with the <strong>Arc</strong> action.</p>
<h2>Resize animation</h2>
<p>It is now possible to resize any shape during the animation.
This is particularly useful for rectangles or media containers.
For example, you can design a nice intro animation by making a rectangle grow until it takes up all the surface of the scene.</p>
<p>The <strong>Resize</strong> action lets you choose an anchor point: this is the point that remains in the same place while the object is resizing. For instance, if you make a rectangle grow from a width of 100px to a width of 200px, you can choose the anchor point:</p>
<ul>
<li>On the left edge: the rectangle will expand by pushing its right edge further right,</li>
<li>On the right edge: the rectangle will expand by pushing its left edge further left,</li>
<li>In the center: the rectangle will expand by pushing both edges equally.</li>
</ul>
<h2>Other improvements and fixes</h2>
<ul>
<li>Added sections labels to the Animation menu, and reordered the actions</li>
<li>Display the Text Content section in Animate mode when a text is selected</li>
<li>Fixed the input fields of the Text effect inspector</li>
<li>Removed the From / To toggle of the Text effect inspector</li>
<li>Removed the Scale property from the Design inspector for all objects</li>
<li>The width and height of the Star shape can now be different</li>
<li>Restored graphical editing of actions</li>
<li>Improved the ghost display when the object does not change position</li>
<li>Allow to resize the timeline vertically</li>
<li>Added 50ms steps on the timeline</li>
<li>Added autoplay when switching the From / To modes</li>
<li>Keep the UI hidden for 500ms at the end of an auto-preview</li>
</ul>
`,fields:{date:`2020-11-20T00:00:00.000Z`,shortId:`2020-11-20`,slug:`2020-11-20-ellipse--arc-tool`},frontmatter:{title:`Ellipse & Arc Tool`,video:{name:`20201120-ellipse.mp4`,publicURL:`https://assets.jitter.video/20201120-ellipse.mp4`},image:null}},{html:`<p>We introduce a toggle in the top bar that allows you to switch easily between a mode when you can design your objects, and a mode where you can animate them.</p>
<p>In <strong>Design</strong> mode, you can focus on the design of your objects before any animation is applied to it.
We display the design inspector with all the object properties.</p>
<p>In <strong>Animate</strong> mode, you can focus on adding animations to your objects, and customize them in the inspector.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>When an action is selected, adding a new action now uses the same timing parameters as the selected action</li>
<li>Clicking on the timeline now unselects any selected action, but keeps the focus on the selected object</li>
<li>Actions now preview automatically when updating the easing function</li>
<li>Removed the Scale property from the design inspector</li>
<li>Converted Scale values to percents</li>
<li>Input fields now display units even when they are being edited</li>
<li>Input fields now support optional min and max thresholds when editing the value with keyboard arrows</li>
<li>Action input fields now support an optional “\xA0<strong>-</strong>\xA0” value to indicate the property is not animated</li>
<li>When an input field is in focus, hitting the space bar now previews the animation</li>
<li>Added an icon to represent the artboard</li>
<li>Improved the default values when adding a new action</li>
<li>Improved display performance for invisible shadows</li>
<li>Fixed the display of the Animation menu that could sometimes be partially off-screen</li>
<li><span class="tag">experimental</span> Resize action</li>
</ul>
`,fields:{date:`2020-11-13T00:00:00.000Z`,shortId:`2020-11-13`,slug:`2020-11-13-animate--design-modes`},frontmatter:{title:`Animate & Design modes`,video:{name:`20201113-animate-design-modes.mp4`,publicURL:`https://assets.jitter.video/20201113-animate-design-modes.mp4`},image:null}},{html:`<p>All the actions (Move, Scale, Rotate…) now support two modes:</p>
<ul>
<li>The <strong>To →</strong>\xA0mode: the action starts from the current state of the object and brings it to a new value,</li>
<li>The <strong>→ From</strong> mode: the action brings the object into its current state.</li>
</ul>
<p>The <strong>→ From</strong> mode is particularly useful to make objects appear into the scene. Before that, you had to add an action, update the design to reflect the initial state of the object, and go back to the action to make sure it transformed the object into its main state. Now, you can simply add an action to the object and toggle the <strong>→ From</strong> mode.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Fixed a bug that could cause the hover box to remain displayed after the mouse left</li>
<li>Fixed the highlight of actions applied on the same layer</li>
<li>Simplified the inspector of actions that handle multiple properties</li>
</ul>
`,fields:{date:`2020-11-06T00:00:00.000Z`,shortId:`2020-11-06`,slug:`2020-11-06-animate-elements-into-view`},frontmatter:{title:`Animate elements into view`,video:null,image:null}},{html:`<p>This release is mostly about consolidating what we shipped in the previous weeks.</p>
<ul>
<li>Improved the way fonts, images and videos are uploaded to the server</li>
<li>Improved the file duplication process</li>
<li>Improved the file synchronization process</li>
<li>Fixed a bug that could make the application crash on a page reload</li>
</ul>
`,fields:{date:`2020-10-30T00:00:00.000Z`,shortId:`2020-10-30`,slug:`2020-10-30-improvements-and-fixes`},frontmatter:{title:`Improvements and fixes`,video:{name:`20201030-improvements.mp4`,publicURL:`https://assets.jitter.video/20201030-improvements.mp4`},image:null}},{html:`<p>It is now possible to share a project with the URL.
For the user who opens the URL, it will create a copy of the project in her own library.
The original project and the duplicated one will keep living their separate lives in each other's browsers.</p>
<p>This is a first important step towards our vision of a fully collaborative experience.
This milestones makes it possible for experienced designers to share their projects on the Internet, and for more novice users to duplicate these projects and learn from their peers.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li><span class="tag">experimental</span> Trigger animations in cascade with a fixed offset between them</li>
</ul>
`,fields:{date:`2020-10-23T00:00:00.000Z`,shortId:`2020-10-23`,slug:`2020-10-23-project-sharing`},frontmatter:{title:`Project sharing`,video:null,image:null}},{html:`<p>It is now possible to create groups of layers:</p>
<ul>
<li>When multiple layers are selected, press <kbd>⌘</kbd><kbd>G</kbd>  when multiple layers are selected to group them (use <kbd>ctrl</kbd><kbd>G</kbd> on Windows / Linux)</li>
<li>When a group is selected, press <kbd>⌘</kbd><kbd>⇧</kbd><kbd>G</kbd> to ungroup (or <kbd>ctrl</kbd><kbd>⇧</kbd><kbd>G</kbd> on Windows / Linux)</li>
</ul>
<p>Groups work very much like layers: in particular, you can move, resize, scale and rotate them. Please note that resizing a group will not resize its content – they works very much like frames in Figma.</p>
<p>But the best part of it is that you can also add animations to the group itself! This is really powerful: you can for instance animate 2 objects, group them, and add another animation to the group itself.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>It is now possible to reorder multiple animations in the timeline at once</li>
<li>It is now possible to reorder multiple layers at once</li>
<li>Improved the selection of animations in the timeline on a mouse click</li>
<li>Improved the time cursor behavior when clicking in the timeline</li>
<li>Fixed a bug that would not display the handles of a rotated object</li>
<li>Fixed a bug on the Move animation that would conflict with overlapping animations</li>
<li>Fixed a bug that would display the snap lines of an artboard incorrectly after the artboard was moved</li>
<li>Fixed a bug that would display the snap lines of a ghost incorrectly after the artboard was moved</li>
<li>Fixed a bug on the Undo / Redo commands</li>
</ul>
`,fields:{date:`2020-10-16T00:00:00.000Z`,shortId:`2020-10-16`,slug:`2020-10-16-grouping-layers`},frontmatter:{title:`Grouping layers`,video:null,image:null}},{html:`<p>We are really excited to share some work-in-progress about masking. This will be really powerful: you can mask a group of animated layers with any animated mask. We have a working prototype of this, and we can't wait to share it publicly with you!</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Improved the behavior of clicks on the timeline</li>
<li>Animations now keep the same order in the timeline when grouping / ungrouping them</li>
<li>Layers now keep the same order in the timeline when grouping / ungrouping them</li>
<li>Fixed a bug that would cause a conflict between a Move and other overlapping animations</li>
</ul>
`,fields:{date:`2020-10-09T00:00:00.000Z`,shortId:`2020-10-09`,slug:`2020-10-09-proof-of-concept-masks`},frontmatter:{title:`Proof-of-concept: Masks`,video:{name:`20201009-masks.mp4`,publicURL:`https://assets.jitter.video/20201009-masks.mp4`},image:null}},{html:`<p>When you move a layer on the canvas, we now automatically snap it to the other layers of the artboard. We use a few useful anchor points: the corners, and the center of the layers.</p>
<p>This also works with animation ghosts. For instance, if you add a Move animation to a layer, you can snap the final position of the layer to its initial position.</p>
<h2>Text box auto resize</h2>
<p>You can now choose how the text box behaves:</p>
<ul>
<li><strong>Auto-width</strong>: the box always fits the content, and grows / shrinks with it</li>
<li><strong>Auto-height</strong>: the box has a fixed width, and the height grows / shrinks to fit the content</li>
<li><strong>Fixed size</strong>: the box size is fixed, and does not adapt to the text</li>
</ul>
<p>In the inspector, these options are available in the <em>Auto resize</em> field of the <em>Text</em> section.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Fixed a bug that would prevent to move layers with keyboard arrows</li>
</ul>
`,fields:{date:`2020-10-02T00:00:00.000Z`,shortId:`2020-10-02`,slug:`2020-10-02-snapping-layers`},frontmatter:{title:`Snapping layers`,video:null,image:null}},{html:`<p>Good news for users who need to reuse the same template multiple times: it is now possible to duplicate a file. And to make sure you don't get lost with all your files, you can also rename them.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Improved the time cursor and playback behavior</li>
<li>It is now possible to rotate an object by more than 360°, to spin several times</li>
</ul>
`,fields:{date:`2020-09-25T00:00:00.000Z`,shortId:`2020-09-25`,slug:`2020-09-25-rename-and-duplicate-files`},frontmatter:{title:`Rename and duplicate files`,video:{name:`20200925-rename-duplicate-files.mp4`,publicURL:`https://assets.jitter.video/20200925-rename-duplicate-files.mp4`},image:null}},{html:`<p>We simplified the creation of an animation.
After you add a Move, Rotate or Scale animation, you can manipulate your object directly on the canvas, and it will create the corresponding animations automatically.</p>
<p>Additionally, it is now possible to edit the Rotate and Scale animations graphically: after you create these animations, you can grab the handles of the object and edit the rotation angle or scale factor directly on the canvas.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>It is now possible to select multiple layers by holding <kbd>⇧</kbd></li>
<li>We display the multiple states of an animated object with semi-transparent copies (“ghosts”)</li>
</ul>
`,fields:{date:`2020-09-18T00:00:00.000Z`,shortId:`2020-09-18`,slug:`2020-09-18-create--edit-animations-graphically`},frontmatter:{title:`Create & edit animations graphically`,video:null,image:null}},{html:`<p>You can now use your own fonts for your animations!
To do so, we added an “Upload your font” option at the top of the font list menu: it triggers a panel where you can drag and drop your font file (or use the system file browser).</p>
<p>We currently support the following file types:</p>
<ul>
<li>TrueType (<code>*.ttf</code>)</li>
<li>OpenType (<code>*.otf</code>)</li>
</ul>
<p><strong>💡 Note:</strong> at the moment, it is not possible to delete a custom font.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Added the possibility to edit the duration and easing of multiple animations at once</li>
<li>Improved the visibility of the 📣 Feedback button</li>
</ul>
`,fields:{date:`2020-09-11T00:00:00.000Z`,shortId:`2020-09-11`,slug:`2020-09-11-use-your-own-fonts`},frontmatter:{title:`Use your own fonts`,video:null,image:{name:`20200911-custom-fonts.png`,publicURL:`https://assets.jitter.video/20200911-custom-fonts.png`}}},{html:`<p>It is now possible to add complex animations in 1 click.
We added 6 presets to make elements appear and disappear easily.
It is also possible to customize parameters of the presets, like the direction of a translation, or the easing function of the animation.</p>
<h2>Group animations in the timeline</h2>
<p>As projects are getting bigger, the timeline can become more complex to read.
We just added the possibility to tidy up the timeline by grouping animations together: when multiple animations are selected, hitting <kbd>⌘</kbd><kbd>G</kbd> folds them under a group.
You can ungroup the animations by hitting <kbd>⇧</kbd><kbd>⌘</kbd><kbd>G</kbd>.</p>
<p>Groups work like you expect: moving a group in the timeline moves all the enclosed animations by the same offset; and stretching a group's duration stretches the enclosed animations proportionally.</p>
`,fields:{date:`2020-09-04T00:00:00.000Z`,shortId:`2020-09-04`,slug:`2020-09-04-animation-presets`},frontmatter:{title:`Animation presets`,video:null,image:{name:`20200904-animation-presets.png`,publicURL:`https://assets.jitter.video/20200904-animation-presets.png`}}},{html:`<p>It is now possible to select multiple animations in the timeline by holding <kbd>⇧</kbd> and clicking on the desired animations.
Once multiple segments are selected, you can move and resize them all together.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Resizing animations in the timeline now rounds the values to the nearest millisecond</li>
<li>Added a “Feedback” button in the interface</li>
<li>Improved the Intercom prompt to start a conversation</li>
</ul>
`,fields:{date:`2020-08-28T00:00:00.000Z`,shortId:`2020-08-28`,slug:`2020-08-28-select-multiple-animations-in-the-timeline`},frontmatter:{title:`Select multiple animations in the timeline`,video:null,image:{name:`20200828-timeline-multiselect.png`,publicURL:`https://assets.jitter.video/20200828-timeline-multiselect.png`}}},{html:`<p>This week, we worked on ways to simplify the creation of an animation.
What if we could design the initial and final states of an element, and let the app magically create an animation between those 2 states?
This is what we are testing at the moment: <a href="mailto:hi@snackthis.co?subject=Hello%20SnackThis">reach out to us</a> if you want to give it a try!</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>The labels in the Text Effect inspector are more explicit</li>
<li>Fixed a bug that would prevent to drag Text Effect animation in the timeline</li>
</ul>
`,fields:{date:`2020-08-21T00:00:00.000Z`,shortId:`2020-08-21`,slug:`2020-08-21-magic-motion-proof-of-concept`},frontmatter:{title:`Magic Motion proof-of-concept`,video:{name:`20200821-magic-motion.mp4`,publicURL:`https://assets.jitter.video/20200821-magic-motion.mp4`},image:null}},{html:`<p>This week we release an important feature for the future developments of our product: we introduce a checkout process to export the GIFs and videos.
We want to move fast towards the best possible product, and we think this is what will help us the most for that goal.
In particular, having paying users:</p>
<ul>
<li>sets high expectations about what we deliver, and holds us accountable</li>
<li>provides high quality feedback, and helps us focus on the most pressing problems</li>
<li>provides a great measurement of the value we provide</li>
</ul>
<h2>Intercom</h2>
<p>We want to keep a constant bond with our users to make sure we focus on the right things, so we just added Intercom to our website.
Please reach out to us anytime, whether you have a question, a comment or just want to say hi: we are always really, really happy to talk to you! 🙂</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>We now communicate on our progress with a public changelog – there you are!</li>
<li>Users can now access their “My Account” page</li>
<li>Fixed a bug that would make possible to edit an animation without seeing the result in the canvas</li>
</ul>
`,fields:{date:`2020-08-14T00:00:00.000Z`,shortId:`2020-08-14`,slug:`2020-08-14-checkout-process`},frontmatter:{title:`Checkout process`,video:null,image:null}},{html:`<p>The interface just got a big upgrade: it is cleaner, more lightweight, and more understandable.
The color code of the layers is blue, the color code of the animations is red: it is now easier to understand if you are editing the layer or the animation.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>All operations now have a From / To toggle</li>
<li>The timeline now indicates what to do to add the first animation</li>
<li>Reordered and improved the Text Effect inspector sections</li>
<li>For text effects, you can now split texts in letters</li>
<li>You can now resize a text effect segment in the timeline</li>
<li>You can now select an operation segment by clicking anywhere on the timeline</li>
<li>Operation segments now display handles on hover</li>
<li>Removed the size in the Artboard preset selector</li>
<li>Improved the separation of the timeline and the canvas</li>
</ul>
`,fields:{date:`2020-08-07T00:00:00.000Z`,shortId:`2020-08-07`,slug:`2020-08-07-ui-revamp`},frontmatter:{title:`UI revamp`,video:null,image:{name:`20200807-ui-revamp.png`,publicURL:`https://assets.jitter.video/20200807-ui-revamp.png`}}},{html:`<p>Text effects now support easing functions.
You can select a prebuilt effect (for instance “Slide and Fade”) and decide how the word (or line) comes in.
For instance, you can select “Slow down” for a classic look, or “Elastic” for a more playful ambience.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Shadow animations and Star animation inspectors now have a From / To toggle</li>
<li>Texts now support shadows</li>
<li>You can now animate the text color</li>
<li>You can now animate the text shadow</li>
<li><span class="tag">experimental</span> Add Timeline empty state</li>
<li><span class="tag">experimental</span> Add Animate / Design tabs to the inspector</li>
</ul>
`,fields:{date:`2020-07-31T00:00:00.000Z`,shortId:`2020-07-31`,slug:`2020-07-31-text-effect-easing`},frontmatter:{title:`Text Effect easing`,video:{name:`20200731-text-node-easing.mp4`,publicURL:`https://assets.jitter.video/20200731-text-node-easing.mp4`},image:null}},{html:`<p>We added the Star object, with 2 specific controls to help you shape it exactly like you want: number of spikes, and thickness.
For instance, you can set the thickness to 38.2% to get a straight star, or to 50% if you want to get a more friendly star.</p>
<h2>Star animation</h2>
<p>Like any other object, you can animate all of the star's basic properties.
But we also made it easy to animate the star's specific properties (number of spikes, thickness).
Animating the thickness property is particularly useful if you want to make a cool apparition effect.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>The Animation menu is now more consistent across all objects</li>
<li>We added the corner radius property to Rectangles, Images and Videos</li>
<li>You can now animate the corner radius</li>
<li>Shadow animations now have better default values</li>
</ul>
`,fields:{date:`2020-07-24T00:00:00.000Z`,shortId:`2020-07-24`,slug:`2020-07-24-star-shape`},frontmatter:{title:`Star shape`,video:{name:`20200724-star-animation.mp4`,publicURL:`https://assets.jitter.video/20200724-star-animation.mp4`},image:null}},{html:`<p>This week, we introduce the possibility to save your files and come back to them later.
The home screen now lists all your files.
You can create a new file with the “New file” button, and delete old ones with the Trash icon.</p>
<h2>Shadow support</h2>
<p>All shapes, images and videos now support shadows.
Like in traditional design tools, you can express a shadow with a color, an opacity, a blur radius, and a position offset.</p>
<h2>Color &#x26; Shadow animation</h2>
<p>It is now possible to animate the shadow of an object, as well as its color.
All the properties of the shadow are grouped under the same animation, because it is more common to animate them synchronously.
If you need to desynchronize shadow properties, you can simply add two Shadow animations and set custom parameters for each of them.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>Buttons to add images &#x26; videos are now merged into a single “Add media” icon</li>
</ul>
`,fields:{date:`2020-07-17T00:00:00.000Z`,shortId:`2020-07-17`,slug:`2020-07-17-file-library`},frontmatter:{title:`File library`,video:null,image:{name:`20200717-file-library.png`,publicURL:`https://assets.jitter.video/20200717-file-library.png`}}},{html:`<p>We're excited to add a much requested feature: you can now undo / redo all your actions with <kbd>⌘</kbd> <kbd>Z</kbd> and <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>Z</kbd> (<kbd>ctrl</kbd> <kbd>Z</kbd> and <kbd>ctrl</kbd> <kbd>⇧</kbd> <kbd>Z</kbd> on Windows &#x26; Linux).
This is definitely a big improvement for productivity and creativity, as it lets you be in the flow without the fear of making mistakes.</p>
<h2>Font styles &#x26; line height</h2>
<p>Text just got a big upgrade with the support of all the font styles proposed by Google Fonts (font weight and italics).
We also added a control for the line height: using a small line height is particularly useful to make bold statements with fonts fonts like Montserrat 900, Oswald, or Fjalla One (in all caps).</p>
<h2>Move objects along guides, resize from center</h2>
<p>We added 2 other much requested features: you can now move an object along horizontal or vertical guides by holding <kbd>⇧</kbd> while dragging, and resize an object from its center by holding <kbd>⌥</kbd> while resizing (<kbd>alt</kbd> on Windows and Linux).</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>We replaced the <code>⚡️</code> icon by a <code>⚡️ Animate</code> button on the canvas</li>
<li>The timeline now scrolls automatically to the selected operation</li>
<li>Fixed a bug that would make the export crash in some cases</li>
<li>Fixed an issue that would not display alignment guides in some cases</li>
<li>Fixed a display bug in the text effect inspector</li>
</ul>
`,fields:{date:`2020-07-10T00:00:00.000Z`,shortId:`2020-07-10`,slug:`2020-07-10-undo--redo`},frontmatter:{title:`Undo / Redo`,video:null,image:{name:`20200710-text-inspector.png`,publicURL:`https://assets.jitter.video/20200710-text-inspector.png`}}},{html:`<p>The 4 basic animations (move, rotate, scale, opacity) just got an upgrade: you can now control all the parameters, including the start value, from their inspector. Being able to customize the animation from the same place makes it much easier to create what you want in a shorter amount of time.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>The Rotate animation now supports negative angle values</li>
<li>The Animation menu now has icons to illustrate the animations</li>
<li>We updated the UI of the inspector</li>
<li>We simplified the animation inspector a lot, removing options that were too complicated or not ready yet (enforce initial value, build in / build out toggle)</li>
<li>We temporarily removed the presets as they made the interface more cluttered</li>
<li>Fixed a bug about video upload</li>
</ul>
`,fields:{date:`2020-07-03T00:00:00.000Z`,shortId:`2020-07-03`,slug:`2020-07-03-more-control-over-the-animations`},frontmatter:{title:`More control over the animations`,video:null,image:{name:`20200703-opacity-inspector.png`,publicURL:`https://assets.jitter.video/20200703-opacity-inspector.png`}}},{html:`<p>We now support video as a media.
Just like images, you can import a video in your project and animate its basic properties.
We currently support the MP4 format, and videos under 100MB.</p>
<h2>Other improvements and fixes</h2>
<ul>
<li>We added some animation presets to simplify the creation of classic animations</li>
<li>Animation parameters are now expressed in terms of absolute values (instead of relative)</li>
<li>We now use the original file name to identify an image in the layer list</li>
<li>Selecting an element in the layer list now highlights its animations in the timeline, and vice versa</li>
<li>The timeline height is now capped to leave more space for the canvas</li>
<li>You can now reorder animations in the timeline</li>
<li>New animations are now added at the bottom of the timeline</li>
<li>The UI elements displayed on the canvas are now hidden while playing an animation</li>
<li>Fixed a bug about the selection box that would not fit the object</li>
<li>Fixed a bug about resizing objects with a Move animation</li>
</ul>
`,fields:{date:`2020-06-26T00:00:00.000Z`,shortId:`2020-06-26`,slug:`2020-06-26-video-support`},frontmatter:{title:`Video support`,video:null,image:null}}]};function st(){let{entries:e}=ot,t=[];for(let n of e)if(n.fields.slug!==null&&(t.push({slug:n.fields.slug,title:n.frontmatter.title}),t.length===3))break;return t}var ct=({index:e,open:t,data:n,...a})=>{let o=st();return(0,U.jsx)(at,{index:e,open:t,...a,"data-sentry-element":`Submenu`,"data-sentry-component":`SubmenuProduct`,"data-sentry-source-file":`Product.tsx`,children:(0,U.jsxs)(`div`,{className:Ve,"aria-haspopup":`true`,children:[(0,U.jsxs)(`div`,{className:i(J,Je),children:[(0,U.jsxs)(`div`,{className:i(q,`submenuCard1`,Ue,Xe),children:[(0,U.jsx)(r,{to:n.cards.card1.href,className:Q,"aria-label":n.cards.card1.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Product.tsx`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card1.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card1.ctaLabel})]})})]}),(0,U.jsxs)(`div`,{className:i(q,`submenuCard2`,Ue,$e),children:[(0,U.jsx)(r,{to:n.cards.card2.href,className:Q,"aria-label":n.cards.card2.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Product.tsx`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card2.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card2.ctaLabel})]})})]})]}),(0,U.jsx)(`div`,{className:i(J,Ye),children:(0,U.jsxs)(`div`,{className:i(q,`submenuCard1`,We,Xe),children:[(0,U.jsx)(r,{to:n.cards.card1.href,className:Q,"aria-label":n.cards.card1.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Product.tsx`}),(0,U.jsxs)(`div`,{className:Y,children:[(0,U.jsx)(`div`,{className:Ze,children:t&&(0,U.jsx)(`div`,{className:`_cardLogo_1ctqk_810`,children:(0,S.cloneElement)(n.cards.card1.graphic,{className:`fill-current`,"aria-hidden":`true`})})}),(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card1.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card1.ctaLabel})]})]})]})}),(0,U.jsx)(`div`,{className:i(J,Ye),children:(0,U.jsxs)(`div`,{className:i(q,`submenuCard2`,We,$e),children:[(0,U.jsx)(r,{to:n.cards.card2.href,className:Q,"aria-label":n.cards.card2.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Product.tsx`}),(0,U.jsxs)(`div`,{className:Y,children:[n.cards.card2.imageUrl&&(0,U.jsx)(`img`,{className:`_image_1ctqk_1083`,src:n.cards.card2.imageUrl}),(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card2.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card2.ctaLabel})]})]})]})}),(0,U.jsxs)(`div`,{className:J,children:[(0,U.jsxs)(`div`,{className:i(q,`submenuCard3`,Ue,et),children:[(0,U.jsx)(r,{to:n.cards.card3.href,className:Q,"aria-label":n.cards.card3.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Product.tsx`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card3.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card3.ctaLabel})]})})]}),(0,U.jsxs)(`div`,{className:i(q,`submenuCard4`,Ue,tt),children:[(0,U.jsx)(r,{to:n.cards.card4?.href?n.cards.card4?.href:``,className:Q,"aria-label":n.cards.card4?.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Product.tsx`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsxs)(`div`,{className:Z,children:[n?.cards?.card4?.title&&(0,U.jsx)(`h3`,{className:`_subtitle_1ctqk_989`,dangerouslySetInnerHTML:{__html:n.cards.card4.title}}),n?.cards?.card4?.ctaLabel&&(0,U.jsx)(`span`,{className:`_sublink_1ctqk_680`,children:n.cards.card4.ctaLabel})]})})]})]}),(0,U.jsx)(`div`,{className:i(J,He),children:(0,U.jsxs)(`nav`,{className:Ke,"aria-labelledby":`submenuNavTitle-${e}`,children:[(0,U.jsx)(`p`,{className:i(ze,Ge),id:`submenuNavTitle-${e}`,children:`What's new`}),(0,U.jsx)(`ul`,{className:qe,children:o.map((e,t)=>(0,U.jsx)(`li`,{className:ze,children:(0,U.jsx)(d,{href:`/changelog/${e.slug}`,children:e.title})},t))}),(0,U.jsx)(`div`,{className:Re,children:(0,U.jsxs)(u,{href:`/changelog/`,themeColor:`gray`,"data-sentry-element":`ButtonLink`,"data-sentry-source-file":`Product.tsx`,children:[`See what's new`,`\xA0→`]})})]})})]})})},lt=({index:e,open:t,data:n,...o})=>{let[s,c]=(0,S.useState)(0),{setOpenSubmenuIndex:l}=m();return(0,S.useEffect)(()=>{c(0)},[t]),(0,U.jsx)(at,{index:e,open:t,...o,"data-sentry-element":`Submenu`,"data-sentry-component":`SubmenuCases`,"data-sentry-source-file":`Cases.tsx`,children:(0,U.jsxs)(`div`,{className:Ve,"aria-haspopup":`true`,children:[(0,U.jsx)(`div`,{className:i(J),children:(0,U.jsxs)(`div`,{className:i(q,`submenuCard1`,We,nt,s===0&&`_submenuCaseActiveCard_1ctqk_880`),onMouseEnter:()=>{c(0)},style:a({"--card-color":n.cards.card1.color}),children:[(0,U.jsx)(r,{to:n.cards.card1.href,className:Q,"aria-label":n.cards.card1.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Cases.tsx`}),(0,U.jsxs)(`div`,{className:Y,children:[(0,U.jsx)(`div`,{className:Qe,children:n.cards.card1.smallDesktopLogo?.svg&&(0,U.jsx)(`div`,{className:`_cardLogoInner_1ctqk_926`,style:{width:`${n.cards.card1.smallDesktopLogo?.width}px`},dangerouslySetInnerHTML:{__html:n.cards.card1.smallDesktopLogo?.svg}})}),(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card1.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card1.ctaLabel})]})]})]})}),(0,U.jsx)(`div`,{className:i(J,Ye),children:(0,U.jsxs)(`div`,{className:i(q,`submenuCard2`,We,rt,s===1&&`_submenuCaseActiveCard_1ctqk_880`),onMouseEnter:()=>{c(1)},style:a({"--card-color":n.cards.card2.color}),children:[(0,U.jsx)(r,{to:n.cards.card2.href,className:Q,"aria-label":n.cards.card2.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Cases.tsx`}),(0,U.jsxs)(`div`,{className:Y,children:[(0,U.jsx)(`div`,{className:Qe,children:n.cards.card2.desktopLogo?.svg&&(0,U.jsx)(`div`,{className:`_cardLogoInner_1ctqk_926`,style:{width:`${n.cards.card2.desktopLogo?.width}px`},dangerouslySetInnerHTML:{__html:n.cards.card2.desktopLogo?.svg}})}),(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card2.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card2.ctaLabel})]})]})]})}),(0,U.jsx)(`div`,{className:i(J,Ye),children:(0,U.jsxs)(`div`,{className:i(q,`submenuCard3`,We,it,s===2&&`_submenuCaseActiveCard_1ctqk_880`),onMouseEnter:()=>{c(2)},style:a({"--card-color":n.cards.card3.color}),children:[(0,U.jsx)(r,{to:n.cards.card3.href,className:Q,"aria-label":n.cards.card3.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Cases.tsx`}),(0,U.jsxs)(`div`,{className:Y,children:[(0,U.jsx)(`div`,{className:Qe,children:n.cards.card3.desktopLogo?.svg&&(0,U.jsx)(`div`,{className:`_cardLogoInner_1ctqk_926`,style:{width:`${n.cards.card3.desktopLogo?.width}px`},dangerouslySetInnerHTML:{__html:n.cards.card3.desktopLogo?.svg}})}),(0,U.jsxs)(`div`,{className:Z,children:[(0,U.jsx)(`h3`,{className:$,dangerouslySetInnerHTML:{__html:n.cards.card3.title}}),(0,U.jsx)(`span`,{className:X,children:n.cards.card3.ctaLabel})]})]})]})}),(0,U.jsxs)(`div`,{"aria-hidden":`true`,className:i(J,Je),children:[(0,U.jsxs)(`div`,{className:i(q,`submenuCard2`,Ue,rt,s===1&&`_submenuCaseActiveCard_1ctqk_880`),onMouseEnter:()=>{c(1)},children:[(0,U.jsx)(r,{to:n.cards.card2.href,className:Q,"aria-label":n.cards.card2.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Cases.tsx`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(`div`,{className:Qe,children:n.cards.card2.smallDesktopLogo?.svg&&(0,U.jsx)(`div`,{className:`_cardLogoInner_1ctqk_926`,style:{width:`${n.cards.card2.smallDesktopLogo?.width}px`},dangerouslySetInnerHTML:{__html:n.cards.card2.smallDesktopLogo?.svg}})})})]}),(0,U.jsxs)(`div`,{className:i(q,`submenuCard3`,Ue,it,s===2&&`_submenuCaseActiveCard_1ctqk_880`),onMouseEnter:()=>{c(2)},children:[(0,U.jsx)(r,{to:n.cards.card3.href,className:Q,"aria-label":n.cards.card3.title,"data-sentry-element":`RouterLink`,"data-sentry-source-file":`Cases.tsx`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(`div`,{className:Qe,children:n.cards.card3.smallDesktopLogo?.svg&&(0,U.jsx)(`div`,{className:`_cardLogoInner_1ctqk_926`,style:{width:`${n.cards.card3.smallDesktopLogo?.width}px`},dangerouslySetInnerHTML:{__html:n.cards.card3.smallDesktopLogo?.svg}})})})]})]}),n.extraColumn&&(0,U.jsx)(`div`,{className:i(`_submenuCol_1ctqk_592`,`_submenuColText_1ctqk_597`),children:(0,U.jsxs)(`nav`,{className:`_submenuNav_1ctqk_716`,"aria-labelledby":`submenuNavTitle-${e}`,children:[(0,U.jsx)(`p`,{className:i(`_submenuText_1ctqk_538`,`_submenuColTextTitle_1ctqk_708`),id:`submenuNavTitle-${e}`,children:n.extraColumn.title}),(0,U.jsx)(`ul`,{className:`_submenuSideNav_1ctqk_720`,children:n.extraColumn.links.map((e,t)=>(0,U.jsx)(`li`,{className:`_submenuText_1ctqk_538`,children:(0,U.jsx)(d,{href:e.href,onClick:()=>{l(null)},children:e.label})},t))}),(0,U.jsx)(`div`,{className:`_submenuTextFooter_1ctqk_538`,children:n.extraColumn.cta?.href&&(0,U.jsxs)(u,{href:n.extraColumn.cta.href,themeColor:`gray`,onClick:()=>{l(null)},children:[n.extraColumn.cta.label,` \xA0→`]})})]})})]})})},ut={menu:[{label:`Product`,id:`product`,href:`/product/`,content:{cards:{card1:{title:`Import <br />from Figma`,href:`/product/#figma-plugin`,graphic:(0,S.createElement)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,fill:`none`,viewBox:`0 0 36 56`},(0,S.createElement)(`g`,{clipPath:`url(#a)`},(0,S.createElement)(`path`,{fill:`#0ACF83`,d:`M9.2601 55.1103c4.883 0 8.846-4.0654 8.846-9.0747v-9.0747h-8.846c-4.88301 0-8.846038 4.0655-8.846038 9.0747 0 5.0093 3.963028 9.0747 8.846038 9.0747Z`}),(0,S.createElement)(`path`,{fill:`#A259FF`,d:`M.414062 27.8872c0-5.0092 3.963028-9.0747 8.846038-9.0747h8.846v18.1494h-8.846c-4.88301 0-8.846038-4.0655-8.846038-9.0747Z`}),(0,S.createElement)(`path`,{fill:`#F24E1E`,d:`M.414062 9.73874C.414062 4.72952 4.37709.664062 9.2601.664062h8.846V18.8134h-8.846c-4.88301 0-8.846038-4.0654-8.846038-9.07466Z`}),(0,S.createElement)(`path`,{fill:`#FF7262`,d:`M18.1055.664062h8.846c4.883 0 8.8461 4.065458 8.8461 9.074678 0 5.00926-3.9631 9.07466-8.8461 9.07466h-8.846V.664062Z`}),(0,S.createElement)(`path`,{fill:`#1ABCFE`,d:`M35.7976 27.8872c0 5.0092-3.9631 9.0747-8.8461 9.0747s-8.846-4.0655-8.846-9.0747 3.963-9.0747 8.846-9.0747 8.8461 4.0655 8.8461 9.0747Z`})),(0,S.createElement)(`defs`,null,(0,S.createElement)(`clipPath`,{id:`a`},(0,S.createElement)(`path`,{fill:`#fff`,d:`M.410156.664062h35.3912v54.4481H.410156z`})))),ctaLabel:`Learn more`},card2:{title:`A brand-new way to design and animate`,href:`/product/#design`,ctaLabel:`Learn more`,imageUrl:`/aw-cms/images/move.svg`},card3:{title:`Unlock collaboration`,href:`/product/#collaborate`,ctaLabel:`Learn more`},card4:{title:`Export to 4K, GIF, Lottie`,href:`/product/#export`,ctaLabel:`Learn more`}}}},{label:`Customers`,id:`customers`,href:`/customers/`,content:{cards:{card1:{color:`#00B2FF`,title:`How Perplexity brings their brand to life with Jitter`,href:`/customers/perplexity/`,desktopLogo:{width:96,svg:`<svg viewBox="0 0 96 111" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_2520_3089)"><path d="M79.3594 12.5837L56.0721 32.2521H79.3594V12.5837ZM51.0194 29.0134L85.1078 0.222661V32.2521H95.9966V80.6371H82.9158V111L51.0194 81.7639V110.086H45.271V81.7774L12.6451 110.875V80.6371H0V32.2521H13.0808V0L45.271 28.6626V0.607258H51.0194V29.0168V29.0134ZM41.154 37.9941C29.3465 38.0009 17.5491 37.9941 5.74838 37.9941V74.8951H12.6451V65.7458L41.1573 37.9975L41.154 37.9941ZM55.1534 37.9941L82.9192 65.766V74.8918H90.2516V37.9907C78.559 37.9907 66.8562 37.9975 55.1534 37.9907V37.9941ZM40.671 32.2521L18.8292 12.803V32.2521H40.671ZM45.271 74.1091V41.9919L18.3968 68.1445V98.0789L45.271 74.1091ZM51.0971 42.0526V74.0551L77.1675 97.9507C77.1675 88.0052 77.1641 78.0664 77.1641 68.1208L51.0971 42.0526Z" fill="#00B2FF"/></g><defs><clipPath id="clip0_2520_3089"><rect width="96" height="111" fill="white"/></clipPath></defs></svg>`},smallDesktopLogo:{width:82,svg:`<svg viewBox="0 0 96 111" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_2520_3089)"><path d="M79.3594 12.5837L56.0721 32.2521H79.3594V12.5837ZM51.0194 29.0134L85.1078 0.222661V32.2521H95.9966V80.6371H82.9158V111L51.0194 81.7639V110.086H45.271V81.7774L12.6451 110.875V80.6371H0V32.2521H13.0808V0L45.271 28.6626V0.607258H51.0194V29.0168V29.0134ZM41.154 37.9941C29.3465 38.0009 17.5491 37.9941 5.74838 37.9941V74.8951H12.6451V65.7458L41.1573 37.9975L41.154 37.9941ZM55.1534 37.9941L82.9192 65.766V74.8918H90.2516V37.9907C78.559 37.9907 66.8562 37.9975 55.1534 37.9907V37.9941ZM40.671 32.2521L18.8292 12.803V32.2521H40.671ZM45.271 74.1091V41.9919L18.3968 68.1445V98.0789L45.271 74.1091ZM51.0971 42.0526V74.0551L77.1675 97.9507C77.1675 88.0052 77.1641 78.0664 77.1641 68.1208L51.0971 42.0526Z" fill="#00B2FF"/></g><defs><clipPath id="clip0_2520_3089"><rect width="96" height="111" fill="white"/></clipPath></defs></svg>`},ctaLabel:`Learn more`},card2:{color:`#DA0000`,title:`How 27b uses Jitter to scale motion without slowing down`,href:`/customers/27b/`,desktopLogo:{width:160,svg:`<svg viewBox="0 0 85 60" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.6979 12C18.6945 12 21.8744 12.9082 24.2376 14.7246C26.6355 16.541 27.8345 18.9354 27.8345 21.9077C27.8345 24.6158 27.0699 26.7955 25.5408 28.4468C24.0464 30.065 21.7701 31.6337 18.7119 33.1529C15.6884 34.6391 13.6901 35.8115 12.717 36.6701C11.7439 37.4958 11.2227 38.404 11.1532 39.3947H28.7207V46.1815H0.675176C0.640423 45.8843 0.623047 45.3724 0.623047 44.6458C0.623047 41.1121 1.33548 38.2223 2.76034 35.9766C4.18521 33.7309 6.8438 31.5842 10.7361 29.5366C13.6554 27.9844 15.7058 26.7129 16.8874 25.7221C18.069 24.7314 18.6598 23.4929 18.6598 22.0068C18.6598 20.9499 18.3122 20.1243 17.6172 19.5298C16.9221 18.9024 15.949 18.5886 14.6979 18.5886C11.5702 18.5886 10.0063 20.2399 10.0063 23.5425H1.09221C1.12696 19.8436 2.34331 17.0034 4.74126 15.0218C7.1392 13.0073 10.4581 12 14.6979 12Z" fill="#DA0000"/><path d="M28.5794 12.4623H55.9472L55.9498 19.3482C53.3433 22.8159 51.067 26.8615 49.1208 31.4851C47.1747 36.1087 45.5238 41.3102 44.5855 46.264H34.9937C36.1753 40.9469 38.0694 35.5472 40.2589 30.8906C42.4483 26.234 44.7941 22.4361 47.2963 19.4968H28.5819L28.5794 12.4623Z" fill="#DA0000"/><path fill-rule="evenodd" clip-rule="evenodd" d="M65.9759 23.7405L65.9759 12.4462H57.3225L57.3225 46.1814H65.6632V43.0605H65.7674C67.4008 45.6035 69.8509 46.8749 73.1176 46.8749C76.5234 46.8749 79.2515 45.6695 81.3019 43.2586C83.3523 40.8478 84.3776 37.6278 84.3776 33.5986C84.3776 29.5695 83.3697 26.3495 81.3541 23.9387C79.3731 21.5278 76.6972 20.3223 73.3262 20.3223C70.1637 20.3223 67.7483 21.4617 66.0802 23.7405H65.9759ZM66.81 28.4467C67.7136 27.1917 68.8952 26.5642 70.3548 26.5642C71.8492 26.5642 73.0481 27.2082 73.9517 28.4962C74.8553 29.7512 75.3071 31.452 75.3071 33.5986C75.3071 35.7453 74.8553 37.4626 73.9517 38.7506C73.0481 40.0056 71.8492 40.6331 70.3548 40.6331C68.8952 40.6331 67.7136 40.0056 66.81 38.7506C65.9412 37.4957 65.5068 35.7783 65.5068 33.5986C65.5068 31.419 65.9412 29.7016 66.81 28.4467Z" fill="#DA0000"/></svg>`},smallDesktopLogo:{width:100,svg:`<svg viewBox="0 0 85 60" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.6979 12C18.6945 12 21.8744 12.9082 24.2376 14.7246C26.6355 16.541 27.8345 18.9354 27.8345 21.9077C27.8345 24.6158 27.0699 26.7955 25.5408 28.4468C24.0464 30.065 21.7701 31.6337 18.7119 33.1529C15.6884 34.6391 13.6901 35.8115 12.717 36.6701C11.7439 37.4958 11.2227 38.404 11.1532 39.3947H28.7207V46.1815H0.675176C0.640423 45.8843 0.623047 45.3724 0.623047 44.6458C0.623047 41.1121 1.33548 38.2223 2.76034 35.9766C4.18521 33.7309 6.8438 31.5842 10.7361 29.5366C13.6554 27.9844 15.7058 26.7129 16.8874 25.7221C18.069 24.7314 18.6598 23.4929 18.6598 22.0068C18.6598 20.9499 18.3122 20.1243 17.6172 19.5298C16.9221 18.9024 15.949 18.5886 14.6979 18.5886C11.5702 18.5886 10.0063 20.2399 10.0063 23.5425H1.09221C1.12696 19.8436 2.34331 17.0034 4.74126 15.0218C7.1392 13.0073 10.4581 12 14.6979 12Z" fill="#DA0000"/><path d="M28.5794 12.4623H55.9472L55.9498 19.3482C53.3433 22.8159 51.067 26.8615 49.1208 31.4851C47.1747 36.1087 45.5238 41.3102 44.5855 46.264H34.9937C36.1753 40.9469 38.0694 35.5472 40.2589 30.8906C42.4483 26.234 44.7941 22.4361 47.2963 19.4968H28.5819L28.5794 12.4623Z" fill="#DA0000"/><path fill-rule="evenodd" clip-rule="evenodd" d="M65.9759 23.7405L65.9759 12.4462H57.3225L57.3225 46.1814H65.6632V43.0605H65.7674C67.4008 45.6035 69.8509 46.8749 73.1176 46.8749C76.5234 46.8749 79.2515 45.6695 81.3019 43.2586C83.3523 40.8478 84.3776 37.6278 84.3776 33.5986C84.3776 29.5695 83.3697 26.3495 81.3541 23.9387C79.3731 21.5278 76.6972 20.3223 73.3262 20.3223C70.1637 20.3223 67.7483 21.4617 66.0802 23.7405H65.9759ZM66.81 28.4467C67.7136 27.1917 68.8952 26.5642 70.3548 26.5642C71.8492 26.5642 73.0481 27.2082 73.9517 28.4962C74.8553 29.7512 75.3071 31.452 75.3071 33.5986C75.3071 35.7453 74.8553 37.4626 73.9517 38.7506C73.0481 40.0056 71.8492 40.6331 70.3548 40.6331C68.8952 40.6331 67.7136 40.0056 66.81 38.7506C65.9412 37.4957 65.5068 35.7783 65.5068 33.5986C65.5068 31.419 65.9412 29.7016 66.81 28.4467Z" fill="#DA0000"/></svg>`},ctaLabel:`Learn more`},card3:{color:`#00c1b2`,title:`How Deliveroo adds delight to their product with Jitter`,href:`/customers/deliveroo/`,desktopLogo:{width:100,svg:`<svg viewBox="0 0 38 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.9351 20.7552C14.9663 20.7485 14.9871 20.7174 14.9804 20.6862L11.7025 5.46542C11.6861 5.39195 11.7329 5.31997 11.8056 5.30364C11.8056 5.30364 11.8064 5.30364 11.8071 5.30364L21.8375 3.21459C22.0149 3.17748 22.1225 3.24724 22.1604 3.42387L25.3893 18.356C25.3915 18.3671 25.4019 18.3738 25.413 18.3715C25.4205 18.3701 25.4257 18.3649 25.4286 18.3574C25.4375 18.33 25.4442 18.2981 25.4479 18.2617C26.0809 12.35 26.7095 6.43759 27.3336 0.524423C27.3433 0.433143 27.3604 0.373031 27.3848 0.344089C27.4249 0.296593 27.4746 0.275814 27.5347 0.281751L37.8294 1.36153C37.9073 1.36969 37.9644 1.43945 37.9563 1.51811C37.0375 10.1719 36.1188 18.8346 35.2001 27.507C35.1399 28.0747 34.993 28.6194 34.7592 29.1396C32.8847 33.3125 30.996 37.4736 29.0932 41.622C29.0605 41.6925 28.9834 41.7318 28.9077 41.7163L2.69543 36.2431C2.65387 36.2342 2.62121 36.2023 2.61231 36.16L0.00303368 24.0005C-0.0125507 23.9285 0.0334604 23.8573 0.105446 23.8417L14.9351 20.7552ZM19.5837 25.7326C19.9095 23.8476 16.668 23.0187 16.2049 24.9281C15.8457 26.4094 16.6383 27.1931 18.1106 27.1367C18.9047 27.1055 19.4568 26.465 19.5837 25.7326ZM26.9648 26.94C27.2527 26.1563 26.8513 25.2873 26.0683 24.9994L25.727 24.874C24.9433 24.586 24.0743 24.9875 23.7863 25.7704L23.6676 26.0932C23.3797 26.8769 23.7811 27.7459 24.5641 28.0339L24.9054 28.1593C25.6891 28.4472 26.5581 28.0457 26.8461 27.2628L26.9648 26.94Z" fill="#6FF3ED"/></svg>`},smallDesktopLogo:{width:156,svg:`<svg viewBox="0 0 156 42" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_2523_412)"><path d="M14.9351 20.7552C14.9663 20.7485 14.9871 20.7174 14.9804 20.6862L11.7025 5.46542C11.6861 5.39195 11.7329 5.31997 11.8056 5.30364C11.8056 5.30364 11.8064 5.30364 11.8071 5.30364L21.8375 3.21459C22.0149 3.17748 22.1225 3.24724 22.1604 3.42387L25.3893 18.356C25.3915 18.3671 25.4019 18.3738 25.413 18.3715C25.4205 18.3701 25.4257 18.3649 25.4286 18.3574C25.4375 18.33 25.4442 18.2981 25.4479 18.2617C26.0809 12.35 26.7095 6.43759 27.3336 0.524423C27.3433 0.433143 27.3604 0.373031 27.3848 0.344089C27.4249 0.296593 27.4746 0.275814 27.5347 0.281751L37.8294 1.36153C37.9073 1.36969 37.9644 1.43945 37.9563 1.51811C37.0375 10.1719 36.1188 18.8346 35.2001 27.507C35.1399 28.0747 34.993 28.6194 34.7592 29.1396C32.8847 33.3125 30.996 37.4736 29.0932 41.622C29.0605 41.6925 28.9834 41.7318 28.9077 41.7163L2.69543 36.2431C2.65387 36.2342 2.62121 36.2023 2.61231 36.16L0.00303368 24.0005C-0.0125507 23.9285 0.0334604 23.8573 0.105446 23.8417L14.9351 20.7552ZM19.5837 25.7326C19.9095 23.8476 16.668 23.0187 16.2049 24.9281C15.8457 26.4094 16.6383 27.1931 18.1106 27.1367C18.9047 27.1055 19.4568 26.465 19.5837 25.7326ZM26.9648 26.94C27.2527 26.1563 26.8513 25.2873 26.0683 24.9994L25.727 24.874C24.9433 24.586 24.0743 24.9875 23.7863 25.7704L23.6676 26.0932C23.3797 26.8769 23.7811 27.7459 24.5641 28.0339L24.9054 28.1593C25.6891 28.4472 26.5581 28.0457 26.8461 27.2628L26.9648 26.94Z" fill="#30F7EE"/><path d="M85.8099 16.3196C86.9916 16.3196 87.9494 15.3617 87.9494 14.18C87.9494 12.9984 86.9916 12.0405 85.8099 12.0405C84.6283 12.0405 83.6704 12.9984 83.6704 14.18C83.6704 15.3617 84.6283 16.3196 85.8099 16.3196Z" fill="white"/><path d="M51.369 31.4984C44.5096 30.1196 44.8384 18.5834 51.8106 17.8992C53.6005 17.7233 55.136 18.2925 56.4169 19.6068C56.4421 19.6335 56.4844 19.6342 56.5111 19.609C56.5245 19.5964 56.5319 19.5786 56.5319 19.56V12.3667C56.5319 12.3259 56.5653 12.2925 56.6061 12.2925H59.8543C59.8944 12.2925 59.9271 12.3251 59.9271 12.3652C59.9271 17.3967 59.9271 22.4372 59.9278 27.4873C59.9278 28.6947 60.2046 29.9281 60.4799 31.1162C60.5156 31.2698 60.4547 31.3463 60.2974 31.3463H57.1167C57.0313 31.3463 56.9579 31.2862 56.9408 31.203L56.6536 29.8005C56.6447 29.7574 56.6024 29.73 56.5593 29.7389C56.5445 29.7418 56.5311 29.7492 56.5208 29.7596C55.1397 31.1133 53.3497 31.8969 51.369 31.4984ZM56.5801 24.7771C56.5927 22.9248 55.0603 21.4131 53.156 21.3997C51.2517 21.3864 49.6977 22.8773 49.6851 24.7288C49.6725 26.5812 51.205 28.0928 53.1093 28.1062C55.0135 28.1196 56.5675 26.6287 56.5801 24.7771Z" fill="white"/><path d="M80.9722 12.292H77.7885C77.7303 12.292 77.6831 12.3392 77.6831 12.3974V31.2397C77.6831 31.2979 77.7303 31.345 77.7885 31.345H80.9722C81.0304 31.345 81.0775 31.2979 81.0775 31.2397V12.3974C81.0775 12.3392 81.0304 12.292 80.9722 12.292Z" fill="white"/><path d="M74.5163 30.1144C69.5509 32.9515 62.4614 31.7604 62.2069 24.8677C62.0651 21.028 64.8221 17.7575 68.7753 17.8242C73.421 17.9029 76.2032 21.6758 75.3356 26.153C75.3275 26.1946 75.2919 26.2242 75.2496 26.2242L65.9939 26.2265C65.916 26.2265 65.8522 26.2903 65.8522 26.3682C65.8522 26.3972 65.8611 26.4254 65.8781 26.4491C67.5872 28.8751 70.9282 28.3549 73.1909 27.1994C73.2637 27.1623 73.3527 27.1912 73.3898 27.2639C73.3913 27.2662 73.392 27.2684 73.3928 27.2706L74.5787 29.9244C74.6098 29.9942 74.5831 30.0766 74.5163 30.1144ZM65.6421 23.5237C65.6993 23.5274 65.7883 23.5608 65.841 23.5601C67.4091 23.5445 68.9765 23.5363 70.5445 23.5363C70.8807 23.5356 71.4603 23.5756 71.916 23.5422C71.9835 23.537 72.034 23.4784 72.0288 23.4109C72.028 23.3998 72.0258 23.3894 72.0221 23.379C71.7037 22.4847 71.1152 21.8658 70.2581 21.5222C68.4837 20.8113 66.0718 21.3055 65.565 23.4176C65.5494 23.4829 65.5746 23.5185 65.6421 23.5237Z" fill="white"/><path d="M115.159 30.1587C111.481 32.293 105.321 32.4318 103.435 27.6571C101.375 22.4444 105.009 16.8882 110.871 18.0036C114.792 18.7495 116.631 22.4363 116.008 26.152C115.995 26.2255 115.952 26.2619 115.878 26.2619L106.595 26.2797C106.53 26.2797 106.477 26.3324 106.477 26.3969C106.477 26.4103 106.48 26.4237 106.485 26.437C106.499 26.4764 106.525 26.5201 106.562 26.5691C108.364 28.9268 111.557 28.3873 113.864 27.2749C113.927 27.2437 114.005 27.2704 114.036 27.3342C114.036 27.3357 114.037 27.3365 114.037 27.3379L115.219 29.9695C115.256 30.0511 115.236 30.1142 115.159 30.1587ZM112.698 23.4849C112.45 20.4482 106.385 20.6055 106.302 23.4879C106.301 23.5205 106.326 23.548 106.359 23.5495C106.359 23.5495 106.361 23.5495 106.362 23.5495L112.657 23.5294C112.68 23.5294 112.698 23.5116 112.698 23.4886C112.698 23.4871 112.698 23.4864 112.698 23.4849Z" fill="white"/><path d="M118.468 31.3453C118.414 31.3453 118.369 31.3007 118.369 31.2458C118.369 28.0822 118.368 24.9059 118.364 21.7171C118.362 20.5534 118.094 19.4121 117.849 18.2521C117.838 18.2002 117.871 18.1497 117.923 18.1386C117.93 18.1371 117.936 18.1364 117.943 18.1364H121.206C121.281 18.1364 121.326 18.1727 121.341 18.2455L121.64 19.6525C121.645 19.6763 121.668 19.6911 121.691 19.6859C121.701 19.6837 121.709 19.6785 121.716 19.6711C123.325 17.7379 125.485 17.4173 127.698 18.4852C127.729 18.4993 127.742 18.5356 127.729 18.5668L126.218 21.9605C126.184 22.0369 126.094 22.0711 126.018 22.0369C126.017 22.0369 126.017 22.0362 126.016 22.0354C124.868 21.4981 122.463 21.2436 121.877 22.8169C121.804 23.0143 121.767 23.3772 121.766 23.9048C121.763 26.3583 121.763 28.7998 121.765 31.2302C121.765 31.2941 121.714 31.3453 121.65 31.3453H118.468Z" fill="white"/><path d="M136.903 31.0376C133.651 32.3994 129.752 31.2655 128.196 27.9378C125.967 23.1712 129.026 17.6313 134.528 17.8807C138.631 18.0662 141.109 21.3701 140.907 25.284C140.772 27.8963 139.319 30.0261 136.903 31.0376ZM137.651 24.6881C137.618 22.8373 136.052 21.3642 134.152 21.3976C132.252 21.431 130.738 22.9582 130.77 24.8083C130.803 26.6592 132.37 28.1323 134.269 28.0989C136.17 28.0655 137.684 26.5382 137.651 24.6881Z" fill="white"/><path d="M146.705 31.1191C142.395 29.5451 141.246 23.4939 144.137 20.1722C146.692 17.2357 151.668 17.0301 154.273 20.023C157.041 23.203 156.489 28.7169 152.563 30.7896C150.763 31.7403 148.615 31.816 146.705 31.1191ZM152.727 24.7807C152.743 22.9284 151.214 21.4138 149.313 21.3974C147.412 21.3811 145.857 22.869 145.84 24.7206C145.824 26.5729 147.353 28.0876 149.254 28.1039C151.156 28.1203 152.71 26.6323 152.727 24.7807Z" fill="white"/><path d="M87.4055 18.1357H84.2678C84.1965 18.1357 84.1387 18.1936 84.1387 18.2649V31.2163C84.1387 31.2876 84.1965 31.3454 84.2678 31.3454H87.4055C87.4768 31.3454 87.5346 31.2876 87.5346 31.2163V18.2649C87.5346 18.1936 87.4768 18.1357 87.4055 18.1357Z" fill="white"/><path d="M92.8906 31.2989L89.3573 18.2184C89.3477 18.1842 89.3685 18.1486 89.4026 18.1389C89.4086 18.1375 89.4138 18.1367 89.4197 18.1367H92.9544C92.9841 18.1367 93.0093 18.1568 93.0167 18.1857L95.5473 28.5746C95.5555 28.6094 95.5911 28.6302 95.6253 28.6221C95.6483 28.6161 95.6668 28.5983 95.6727 28.5746L98.2063 18.1857C98.2137 18.1568 98.239 18.1367 98.2687 18.1367H101.837C101.873 18.1367 101.902 18.1657 101.902 18.2013C101.902 18.2072 101.901 18.2132 101.9 18.2184L98.377 31.2989C98.3696 31.3271 98.3436 31.3464 98.3147 31.3464H92.9529C92.924 31.3464 92.898 31.3271 92.8906 31.2989Z" fill="white"/></g><defs><clipPath id="clip0_2523_412"><rect width="156" height="41.4389" fill="white" transform="translate(0 0.280762)"/></clipPath></defs></svg>`},ctaLabel:`Learn more`}},extraColumn:{title:`All customers`,links:[{label:`Creative teams`,href:`/customers/#creative`},{label:`Agencies`,href:`/customers/#agencies`},{label:`Studios`,href:`/customers/#studios`}],cta:{label:`See all customers`,href:`/customers/#customers`}}}},{label:`Templates`,slug:`/templates/`},{label:`Pricing`,slug:`/pricing/`}],menuMobile:[{label:`Product`,href:`/product/`},{label:`Customers`,href:`/customers/`},{label:`Templates`,href:`/templates/`},{label:`Pricing`,href:`/pricing/`}]},dt=e=>(0,U.jsx)(`svg`,{width:16,height:10,viewBox:`0 0 16 10`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...e,children:(0,U.jsx)(`path`,{d:`M0.5 10H15.5V8.33333H0.5V10ZM0.5 5.83333H15.5V4.16667H0.5V5.83333ZM0.5 0V1.66667H15.5V0H0.5Z`})}),ft=e=>(0,U.jsxs)(`svg`,{width:20,height:20,viewBox:`0 0 20 20`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...e,children:[(0,U.jsx)(`g`,{clipPath:`url(#clip0_794_3025)`,children:(0,U.jsx)(`path`,{d:`M15.8334 5.34175L14.6584 4.16675L10.0001 8.82508L5.34175 4.16675L4.16675 5.34175L8.82508 10.0001L4.16675 14.6584L5.34175 15.8334L10.0001 11.1751L14.6584 15.8334L15.8334 14.6584L11.1751 10.0001L15.8334 5.34175Z`,fill:`white`})}),(0,U.jsx)(`defs`,{children:(0,U.jsx)(`clipPath`,{id:`clip0_794_3025`,children:(0,U.jsx)(`rect`,{width:20,height:20,fill:`white`})})})]});typeof window<`u`&&y.registerPlugin(H);var pt=({appearInEnabled:e=!1,theme:t=`dark`,greyBackground:n=!1,hideContactSales:r=!1})=>{let a=(0,S.useRef)(null),h=(0,S.useRef)(null),C=(0,S.useRef)(null),w=(0,S.useRef)(null),T=p(),[E,ee]=(0,S.useState)(!1),[D,te]=(0,S.useState)(!1),O=(0,S.useRef)(null),k=(0,S.useRef)(0),A=(0,S.useRef)(!1),{isMinimized:j,openSubmenuIndex:M,setIsMinimized:N,setOpenSubmenuIndex:P,isSticky:F,setIsSticky:I,localScrollDirection:L,setLocalScrollDirection:R}=m(),[z,B]=(0,S.useState)(!1),[ne,V]=(0,S.useState)(!1),re=ce(),{isMobile:ie}=b(),{width:ae}=se(),oe=t===`light`&&(!F||j)&&M===null?`white`:`black`,W=n&&(!F||j)&&M===null?`white`:`gray`,[ue,de]=(0,S.useState)(!1),[fe,G]=(0,S.useState)(null),[pe,me]=(0,S.useState)(!1),[he,K]=(0,S.useState)(!1),{scrollY:ge,scrollDirection:q}=_(),Re=e=>{e.keyCode===9&&(document.documentElement.classList.add(`keyboard-user`),de(!0))},ze=()=>{document.documentElement.classList.remove(`keyboard-user`),de(!1)};return g(()=>{let e=y.timeline();H.create(`quadOut`,`0.25, 0.46, 0.45, 0.94`),H.create(`overShoot`,`0.33, 1.42, 0.05, 0.96`),y.killTweensOf(h.current);let t=0;if(M!==null){let e=((C.current?.querySelectorAll(`.${be}`)[M])?.querySelector(`.${Oe}`))?.querySelector(`.${Be}`);if(!e)return;t=(a.current?.offsetHeight||0)+e.offsetHeight;let n=window.innerHeight-15-6-window.innerHeight/10;t>n&&(t=n)}let n=0;(F||M!==null)&&(n=1);let r=F?.3:.2,i;i=M!==null&&h.current?-h.current.offsetTop||0:F?j?`-14rem`:0:`-3.45rem`;let o=F?.75:.5,s=!F&&M===null?.2:0,c;c=M!==null||F&&!j?`overShoot`:`expo.out`;let l=M===null?a.current?.offsetWidth:window.innerWidth,u=M===null?a.current?.offsetHeight:t+(h.current?.offsetTop||0),d=M===null?.7:.5;e.to(h.current,{opacity:n,duration:r,ease:`quadOut`}).to(h.current,{y:i,duration:o,delay:s,ease:c},`<`).to(h.current,{width:l,height:u,duration:d,ease:`expo.out`},`<`)},[F,j,M,ae,z]),(0,S.useEffect)(()=>{I(ge>1),ge>k?.current?(N(!1),R(`down`)):R(`up`),k.current=ge},[ge,N,R,I]),(0,S.useEffect)(()=>{O.current!==null&&clearTimeout(O.current);let e=null;e=setTimeout(F?()=>{te(!0)}:()=>{te(!1)},400),O.current=e},[F]),(0,S.useEffect)(()=>{L===`down`?(N(!0),P(null)):N(!1)},[L,ge,N,P]),(0,S.useEffect)(()=>{R(q)},[q,R]),(0,S.useEffect)(()=>{re&&document.body.classList.add(`is-mobile-device`)},[re]),(0,S.useEffect)(()=>(K(!1),P(null),G(null),window.addEventListener(`keydown`,Re),window.addEventListener(`mousemove`,ze),setTimeout(()=>{ee(!0)},100),setTimeout(()=>{me(!0)},500),()=>{window.removeEventListener(`keydown`,Re),window.removeEventListener(`mousemove`,ze)}),[P]),(0,S.useEffect)(()=>{z?setTimeout(()=>{V(!0)},10):V(!1)},[z]),(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(u,{href:`#main-content`,themeColor:`gray`,size:`small`,className:je,"data-sentry-element":`ButtonLink`,"data-sentry-source-file":`Header.tsx`,children:`Skip to main content`}),(0,U.jsxs)(`header`,{className:i(ve,F&&`_isSticky_1ctqk_38`,D&&`_wasSticky_1ctqk_154`,j&&`_isMinimized_1ctqk_38`,e&&`_hasAppearIn_1ctqk_34`,pe&&`_animateIn_1ctqk_34`,T&&`_isLoggedIn_1ctqk_55`,t===`light`&&`_light_1ctqk_93`,z&&`_mobileMenuOpen_1ctqk_34`,M!==null&&`_hasSubmenu_1ctqk_73`,(F&&!j||M!==null)&&`_showBackground_1ctqk_96`),children:[(0,U.jsxs)(v,{className:Me,"data-sentry-element":`Container`,"data-sentry-source-file":`Header.tsx`,children:[(0,U.jsx)(`div`,{ref:a,className:i(ye,Ne)}),(0,U.jsx)(`div`,{ref:h,className:ye}),(0,U.jsx)(`div`,{ref:w,className:Pe,children:(0,U.jsxs)(`div`,{className:Fe,children:[(0,U.jsxs)(`div`,{className:xe,children:[(0,U.jsx)(`div`,{className:Se,children:(0,U.jsx)(le,{onMouseEnter:()=>{P(null),G(null)},"data-sentry-element":`HeaderLogo`,"data-sentry-source-file":`Header.tsx`})}),(0,U.jsxs)(`nav`,{ref:C,className:Ie,children:[(0,U.jsx)(`h2`,{className:`sr-only`,"aria-hidden":`true`,children:`Main navigation`}),(0,U.jsx)(`ul`,{role:`menubar`,"aria-label":`Main navigation menu`,children:ut.menu.map((e,t)=>(0,U.jsxs)(`li`,{role:`menuitem`,className:i(be,t===M&&`_openSubmenu_1ctqk_314`,fe===t&&`_navItemHoveredActive_1ctqk_64`,fe!==null&&`_navItemHovered_1ctqk_64`),onMouseEnter:n=>{E?(G(t),e.id===`product`||e.id===`customers`||e.id===`resources`?(M!==null&&K(!0),n.stopPropagation(),P(t),N(!1)):(K(!1),P(null))):(K(!1),P(null),G(null))},onMouseLeave:()=>{K(!1),P(null),G(null)},children:[e.id===`product`||e.id===`customers`?(0,U.jsx)(d,{href:e.href,className:Ce,"aria-haspopup":`true`,"aria-expanded":M===t?`true`:`false`,onFocusCapture:()=>{ue&&(N(!1),P(null))},children:e.label}):(0,U.jsx)(d,{href:e.slug||`/`,className:Ce,onMouseEnter:()=>{P(null)},onFocusCapture:()=>{ue&&(N(!1),P(null))},onMouseLeave:()=>{G(null)},children:e.label}),ue&&(e.id===`product`||e.id===`customers`)&&(0,U.jsx)(`button`,{type:`button`,className:`_submenuAccessibilityOpener_1ctqk_1141`,"aria-controls":`siteSubmenu${t}`,"aria-label":M===t?`Close submenu: ${e.label}`:`Open submenu: ${e.label}`,"aria-selected":M===t?`true`:`false`,onClick:()=>{M===t?P(null):(P(t),N(!1))},onFocusCapture:()=>{ue&&(N(!1),P(null))},children:(0,U.jsx)(x,{"aria-hidden":`true`})}),e.id===`product`&&(0,U.jsx)(ct,{index:t,open:t===M,fast:he,data:e.content}),e.id===`customers`&&(0,U.jsx)(lt,{index:t,open:t===M,fast:he,data:e.content})]},t))})]})]}),(0,U.jsx)(`div`,{className:we,children:(0,U.jsx)(v,{"data-sentry-element":`Container`,"data-sentry-source-file":`Header.tsx`,children:(0,U.jsxs)(`div`,{className:Ae,children:[T?(0,U.jsxs)(`div`,{className:Te,children:[!r&&(0,U.jsx)(u,{href:`/contact-sales/`,themeColor:W,className:i(`_button_1ctqk_100`,`_contactSalesLink_1ctqk_405`),onClick:()=>{o.log(`Contact Sales Button Clicked`,{contact_sales_origin:`navbar`})},onFocusCapture:()=>{N(!1)},onMouseEnter:()=>{P(null)},children:`Contact sales`}),(0,U.jsx)(u,{href:l(),themeColor:oe,className:Le,onFocusCapture:()=>{N(!1)},children:`My files`})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(d,{href:c(),className:i(Ce,fe===11&&`_navItemHoveredActive_1ctqk_64`,fe!==null&&`_navItemHovered_1ctqk_64`),onFocusCapture:()=>{N(!1)},onClick:()=>{o.log(`Signup Started`,{signup_started_origin:`topbar_login`})},onMouseEnter:()=>{P(null)},onMouseLeave:()=>{G(null)},children:`Log in`}),(0,U.jsxs)(`div`,{className:Te,children:[!r&&(0,U.jsx)(u,{href:`/contact-sales/`,themeColor:W,className:i(`_button_1ctqk_100`,`_contactSalesLink_1ctqk_405`),onClick:()=>{o.log(`Contact Sales Button Clicked`,{contact_sales_origin:`navbar`})},onFocusCapture:()=>{N(!1)},onMouseEnter:()=>{P(null)},children:`Contact sales`}),(0,U.jsx)(u,{href:s(),themeColor:oe,className:Le,onFocusCapture:()=>{N(!1)},onClick:()=>{o.log(`Signup Started`,{signup_started_origin:`topbar_login`})},children:`Sign up`})]})]}),(0,U.jsx)(`div`,{className:Ee,children:(0,U.jsx)(f,{themeColor:ae<1025&&(z?`black`:`white`)||oe,className:i(Le,ke),onClick:()=>{ie?(z||(A.current=F),I(z?A.current:!1),B(!z)):R(`up`)},onFocus:()=>{I(!0),N(!0)},"aria-label":z?`Close menu`:`Open menu`,"data-sentry-element":`Button`,"data-sentry-source-file":`Header.tsx`,children:z?(0,U.jsx)(ft,{"aria-hidden":`true`}):(0,U.jsx)(dt,{"aria-hidden":`true`})})})]})})})]})})]}),(0,U.jsx)(`div`,{className:i(De),onMouseEnter:()=>{P(null)}}),ie&&z&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(`h2`,{className:`sr-only`,"aria-hidden":`true`,children:`Main navigation`}),(0,U.jsx)(_e,{data:ut.menuMobile||[],open:ne,hideContactSales:r})]})]})]})};export{ce as n,se as r,pt as t};
//# debugId=bdcfb4e7-1524-5da4-9d13-d8e3f1d817bc
