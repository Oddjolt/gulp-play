(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={1:`WAKE UP ON PURPOSE`,2:`PICK YOUR FLOOR`,3:`WHO NOTICES`,4:`DOGS BELIEVE TOO`,6:`SLEEPING DOGS`,7:`PROPS THAT BEND THE RULES`,8:`THREATS AS TOOLS`};function t(t,n){let r=Math.floor(t/10);return{title:`${r}·${t%10}  ${n.toUpperCase()}`,group:e[r]??``}}var n=1/60,r=.25,i=.7,a=function(e){return e[e.EMPTY=0]=`EMPTY`,e[e.SOLID=1]=`SOLID`,e[e.POST=2]=`POST`,e[e.ONEWAY=3]=`ONEWAY`,e[e.PLASTER=4]=`PLASTER`,e[e.WATER=5]=`WATER`,e[e.LADDER=6]=`LADDER`,e[e.CRACKED=7]=`CRACKED`,e}({}),o=function(e){return e[e.NONE=0]=`NONE`,e[e.STONE=1]=`STONE`,e[e.POST=2]=`POST`,e[e.WOOD=3]=`WOOD`,e[e.PLASTER=4]=`PLASTER`,e[e.WATER=5]=`WATER`,e}({}),s=function(e){return e[e.PLAYER=0]=`PLAYER`,e[e.DOG=1]=`DOG`,e[e.MONKEY=2]=`MONKEY`,e}({}),c=function(e){return e[e.RUN=0]=`RUN`,e[e.TUCK=1]=`TUCK`,e[e.SPREAD=2]=`SPREAD`,e}({}),l=function(e){return e[e.GROUND=0]=`GROUND`,e[e.AIR=1]=`AIR`,e[e.UNAWARE=2]=`UNAWARE`,e[e.GULP=3]=`GULP`,e[e.FALL=4]=`FALL`,e[e.LADDER=5]=`LADDER`,e[e.DEAD=6]=`DEAD`,e[e.GONE=7]=`GONE`,e}({}),u=function(e){return e[e.NONE=0]=`NONE`,e[e.RELEASE=1]=`RELEASE`,e[e.OPPOSITE=2]=`OPPOSITE`,e[e.BUMP_SOLID=3]=`BUMP_SOLID`,e[e.BUMP_CREATURE=4]=`BUMP_CREATURE`,e[e.LOOK_DOWN=5]=`LOOK_DOWN`,e[e.DOUBT=6]=`DOUBT`,e[e.BIRD=7]=`BIRD`,e[e.PLINK=8]=`PLINK`,e[e.WHISTLE=9]=`WHISTLE`,e[e.SIGN=10]=`SIGN`,e}({}),d=function(e){return e[e.NONE=0]=`NONE`,e[e.PIT=1]=`PIT`,e[e.DOG=2]=`DOG`,e[e.WATER=3]=`WATER`,e}({}),f=function(e){return e[e.NONE=0]=`NONE`,e[e.PATROL=1]=`PATROL`,e[e.CHASE=2]=`CHASE`,e[e.SKID=3]=`SKID`,e[e.CREEP=4]=`CREEP`,e[e.SLEEP=5]=`SLEEP`,e[e.FETCH=6]=`FETCH`,e[e.FOLLOW=7]=`FOLLOW`,e}({}),p=function(e){return e[e.PERCHED=0]=`PERCHED`,e[e.FLYING=1]=`FLYING`,e[e.LANDED=2]=`LANDED`,e[e.LEAVING=3]=`LEAVING`,e[e.GONE=4]=`GONE`,e[e.BLINDING=5]=`BLINDING`,e}({}),m=function(e){return e[e.ARMED=0]=`ARMED`,e[e.FALLING=1]=`FALLING`,e[e.WAITING=2]=`WAITING`,e[e.SPENT=3]=`SPENT`,e}({}),h=function(e){return e[e.PATROL=0]=`PATROL`,e[e.RAISING=1]=`RAISING`,e[e.BLOWING=2]=`BLOWING`,e[e.COOLDOWN=3]=`COOLDOWN`,e[e.LOOKING=4]=`LOOKING`,e[e.GULP=5]=`GULP`,e[e.FALLING=6]=`FALLING`,e[e.DOWN=7]=`DOWN`,e[e.GONE=8]=`GONE`,e}({}),g=function(e){return e[e.IDLE=0]=`IDLE`,e[e.RAISING=1]=`RAISING`,e[e.SHOWN=2]=`SHOWN`,e[e.COOLDOWN=3]=`COOLDOWN`,e}({}),_=function(e){return e[e.REST=0]=`REST`,e[e.FLYING=1]=`FLYING`,e[e.LANDED=2]=`LANDED`,e[e.SUNK=3]=`SUNK`,e[e.CARRIED=4]=`CARRIED`,e}({}),v=function(e){return e[e.STUCK=0]=`STUCK`,e[e.HELD=1]=`HELD`,e}({}),y=function(e){return e[e.PERCHED=0]=`PERCHED`,e[e.SWOOP=1]=`SWOOP`,e[e.CARRY=2]=`CARRY`,e[e.DONE=3]=`DONE`,e}({}),b=function(e){return e[e.NONE=0]=`NONE`,e[e.STEP=1]=`STEP`,e[e.JUMP=2]=`JUMP`,e[e.LAND=3]=`LAND`,e[e.UNAWARE_START=4]=`UNAWARE_START`,e[e.NOTICE=5]=`NOTICE`,e[e.SCRAMBLE_SAVE=6]=`SCRAMBLE_SAVE`,e[e.FALL_START=7]=`FALL_START`,e[e.REGROUND=8]=`REGROUND`,e[e.DEATH=9]=`DEATH`,e[e.RESPAWN=10]=`RESPAWN`,e[e.REEL=11]=`REEL`,e[e.CHECKPOINT=12]=`CHECKPOINT`,e[e.EXIT=13]=`EXIT`,e[e.PEBBLE_DROP=14]=`PEBBLE_DROP`,e[e.PLINK=15]=`PLINK`,e[e.BIRD_TAKEOFF=16]=`BIRD_TAKEOFF`,e[e.BIRD_LAND=17]=`BIRD_LAND`,e[e.BIRD_MISS=18]=`BIRD_MISS`,e[e.BARK=19]=`BARK`,e[e.DOG_SKID=20]=`DOG_SKID`,e[e.WHISTLE_RAISE=21]=`WHISTLE_RAISE`,e[e.WHISTLE=22]=`WHISTLE`,e[e.SIGN_RAISE=23]=`SIGN_RAISE`,e[e.SIGN_SHOW=24]=`SIGN_SHOW`,e[e.SMASH=25]=`SMASH`,e[e.SPLASH=26]=`SPLASH`,e[e.LADDER=27]=`LADDER`,e[e.BUMP=28]=`BUMP`,e[e.WAKE=29]=`WAKE`,e[e.DARK=30]=`DARK`,e[e.SEESAW_FLIP=31]=`SEESAW_FLIP`,e[e.SEESAW_LAUNCH=32]=`SEESAW_LAUNCH`,e[e.INSPECTOR_GULP=33]=`INSPECTOR_GULP`,e[e.INSPECTOR_FALL=34]=`INSPECTOR_FALL`,e[e.BIRD_PERCH=35]=`BIRD_PERCH`,e[e.GHOST_CLIMB=36]=`GHOST_CLIMB`,e[e.BONE_THROW=37]=`BONE_THROW`,e[e.BONE_LAND=38]=`BONE_LAND`,e[e.FETCH=39]=`FETCH`,e[e.ROD_GRAB=40]=`ROD_GRAB`,e[e.DIP=41]=`DIP`,e[e.VULTURE_WAKE=42]=`VULTURE_WAKE`,e[e.VULTURE_GRAB=43]=`VULTURE_GRAB`,e[e.VULTURE_DROP=44]=`VULTURE_DROP`,e[e.BONE_PICKUP=45]=`BONE_PICKUP`,e[e.ROD_PLANT=46]=`ROD_PLANT`,e}({}),x=function(e){return e[e.PLAYING=0]=`PLAYING`,e[e.COMPLETE=1]=`COMPLETE`,e}({});function S(e,t,n,r,i,a,o){return{key:e,def:t,unit:n,min:r,max:i,step:a,doc:o}}var C=18,w=[S(`runMax`,9,`tiles/s`,1,20,.1,`Player top run speed`),S(`groundAccel`,70,`tiles/s²`,5,300,1,`Ground acceleration`),S(`groundDecel`,90,`tiles/s²`,5,300,1,`Ground deceleration (and reversing)`),S(`airAccel`,45,`tiles/s²`,0,300,1,`Air acceleration`),S(`jumpHeight`,3.2,`tiles`,.5,8,.1,`Full-jump apex height`),S(`gravityUp`,60,`tiles/s²`,5,200,1,`Gravity while rising`),S(`gravityDown`,85,`tiles/s²`,5,200,1,`Gravity while falling`),S(`jumpCut`,.45,`x`,0,1,.01,`vy factor when jump is released while rising`),S(`terminalVel`,22,`tiles/s`,5,40,.5,`Max fall speed`),S(`jumpBufferTicks`,7,`ticks`,0,30,1,`Jump press buffer`),S(`coyoteTicks`,6,`ticks`,0,30,1,`Coyote time after an aware walk-off`),S(`ladderSpeed`,5,`tiles/s`,1,12,.1,`Ladder climb speed`),S(`doubtSeconds`,2,`s`,.2,10,.05,`Unaware time before DOUBT (URL: doubt)`),S(`releaseGraceTicks`,3,`ticks`,0,30,1,`Release grace (URL: grace)`),S(`gulpBeatTicks`,21,`ticks`,1,120,1,`Gulp beat length (URL: beat, in seconds)`),S(`scrambleSpeed`,14,`tiles/s`,0,21,.1,`Sideways speed during the gulp beat`),S(`scrambleEnabled`,1,`0/1`,0,1,1,`Scramble during the beat (URL: scramble)`),S(`stepTolerance`,.25,`tiles`,0,.45,.01,`Reground / step-up tolerance (R7)`),S(`playerW`,.6,`tiles`,.3,.95,.05,`Player width`),S(`playerH`,1.4,`tiles`,.5,1.95,.05,`Player height, upright`),S(`tuckH`,.8,`tiles`,.3,.95,.05,`Player height, tucked`),S(`spreadW`,.9,`tiles`,.3,.95,.05,`Player width, spread (G4)`),S(`spreadH`,1.1,`tiles`,.5,1.95,.05,`Player height, spread (G4)`),S(`dogW`,1.1,`tiles`,.3,1.95,.05,`Dog width`),S(`dogH`,1,`tiles`,.3,1.95,.05,`Dog height (taller than a tuck hole, R2)`),S(`respawnTicks`,30,`ticks`,1,30,1,`Death to respawn (0.5 s max, §4 fairness)`),S(`dogMax`,8.6,`tiles/s`,1,20,.1,`Dog chase speed`),S(`dogPatrolSpeed`,3,`tiles/s`,.5,10,.1,`Dog patrol (walk) speed`),S(`dogSight`,9,`tiles`,1,30,.5,`Dog sight ahead`),S(`dogSightHeight`,3,`tiles`,.5,10,.5,`Dog sight: max height difference`),S(`dogDoubtSeconds`,2.5,`s`,.2,10,.05,`Dog doubt limit`),S(`dogGiveUpTicks`,180,`ticks`,1,600,1,`Dog gives up after this long without sight`),S(`dogStopSpeed`,.5,`tiles/s`,0,5,.1,`A target slower than this counts as stopped`),S(`dogCreepDelayTicks`,30,`ticks`,0,600,1,`Stopped this long, a dog creeps closer`),S(`smashFrac`,.95,`x`,.1,1,.01,`Smash speed as a fraction of max run speed`),S(`smashSustainTicks`,24,`ticks`,0,120,1,`Ticks at smash speed before a smash`),S(`smashSpeedCost`,.1,`x`,0,.9,.01,`Speed lost by a smash`),S(`birdRadius`,6,`tiles`,0,20,.5,`Bird take-off radius`),S(`birdFlightTicks`,48,`ticks`,C,240,1,`Bird flight duration`),S(`pebbleGravity`,25,`tiles/s²`,5,200,1,`Pebble gravity`),S(`plinkRadius`,9,`tiles`,0,30,.5,`Plink hearing radius on stone and posts`),S(`plinkRadiusWood`,6,`tiles`,0,30,.5,`Plink hearing radius on one-way (wood)`),S(`plinkRadiusPlaster`,7,`tiles`,0,30,.5,`Plink hearing radius on plaster`),S(`plinkRadiusWater`,0,`tiles`,0,30,.5,`Plink hearing radius in water (silent)`),S(`inspectorCone`,60,`deg`,5,170,1,`Inspector sight cone, full angle`),S(`sightRange`,9,`tiles`,1,30,.5,`Inspector sight range`),S(`whistleRadius`,10,`tiles`,1,40,.5,`Whistle hearing radius`),S(`whistleRaiseTicks`,24,`ticks`,C,240,1,`Whistle raise (telegraph) to blow`),S(`inspectorSpeed`,2,`tiles/s`,0,10,.1,`Inspector patrol speed`),S(`signRange`,6,`tiles`,1,30,.5,`LOOK DOWN! sign range`),S(`signRaiseTicks`,C,`ticks`,C,120,1,`E press (telegraph) to sign shown`),S(`signCooldownTicks`,60,`ticks`,0,600,1,`Sign cooldown (1 s)`),S(`stepStride`,.9,`tiles`,.2,5,.05,`Distance between STEP events`)];function T(){let e={};for(let t of w)e[t.key]=t.def;return e}var E=Object.freeze(T());new Map(w.map(e=>[e.key,e]));var D=1e-6,O=.5-r/2,k=.5+r/2,A={dx:.5,stepUp:.5,dy:.5,yMin:.5,yMax:.5,ladderTops:!0,tile:a.EMPTY,tx:0,ty:0,top:.5},j={tx:0,ty:0,kind:o.NONE};function M(e,t,n){return t<0||t>=e.cols?a.SOLID:n<0||n>=e.rows?a.EMPTY:e.tiles[n*e.cols+t]}function N(e){return e===a.SOLID||e===a.CRACKED||e===a.PLASTER}function P(e,t,n,r){return!t||!e.plasterSlot?-1:e.plasterSlot[r*e.cols+n]*100}function ee(e){return Math.max(0,Math.floor((e+D)*10))|0}function F(e){return Math.min(9,Math.floor((e-D)*10))|0}var I={from:.5,best:.5};function te(e,t,n,r,i){let a=ee(e.y+A.stepUp-i),o=F(e.y+e.h-i),s=A.dx>0,c=s?1:-1;for(let e=s?0:9;e>=0&&e<10;e+=c){let i=r+(s?e:e+1)/10,{from:c,best:l}=I;if(!(s?i<c-1e-6||i>=l:i>c+1e-6||i<=l)){for(let r=a;r<=o;r++)if(t[n+r*10+e]===0)return I.best=i,!0}}return!1}function ne(e,t,n,r,i){let a=ee(e.x-e.w*.5-r),o=F(e.x+e.w*.5-r),s=A.dy>0,c=s?1:-1;for(let e=s?0:9;e>=0&&e<10;e+=c){let r=i+(s?e:e+1)/10,{from:c,best:l}=I;if(!(s?r<c-1e-6||r>=l:r>c+1e-6||r<=l)){for(let i=a;i<=o;i++)if(t[n+e*10+i]===0)return I.best=r,!0}}return!1}function re(e){switch(e){case a.SOLID:case a.CRACKED:return o.STONE;case a.POST:return o.POST;case a.ONEWAY:case a.LADDER:return o.WOOD;case a.PLASTER:return o.PLASTER;case a.WATER:return o.WATER;default:return o.NONE}}function ie(e,t,n){let r=t.x,i=ae(e,t,n);if(!n?.length||A.stepUp<=0||!fe(e,t,n))return i;let a=A.yMin,o=A.yMax,s=A.stepUp;A.yMin=t.y,A.yMax=t.y+s;let c=de(e,t,n)&&A.top>t.y+1e-6;if(A.yMin=a,A.yMax=o,c)return i;t.x=r,A.stepUp=0;let l=ae(e,t,n);return A.stepUp=s,l}function ae(e,t,n){let r=A.dx;if(r===0)return!1;let i=t.w*.5,o=Math.floor(t.y+D)|0,s=Math.floor(t.y+A.stepUp+D)|0,c=Math.floor(t.y+t.h-D)|0,l=!1;if(r>0){let u=t.x+i,d=u+r,f=Math.floor(d)|0;for(let r=Math.floor(u-D)|0;r<=f&&!l;r++)for(let i=o;i<=c;i++){let o=M(e,r,i),c,f=o===a.PLASTER?P(e,n,r,i):-1;if(f>=0&&n){if(I.from=u,I.best=d,!te(t,n,f,r,i))continue;c=I.best}else if(i<s)continue;else if(N(o))c=r;else if(o===a.POST)c=r+O;else continue;c>=u-1e-6&&c<d&&(d=c,l=!0,A.tile=o,A.tx=r,A.ty=i)}return t.x=d-i,l}let u=t.x-i,d=u+r,f=Math.floor(d)|0;for(let r=Math.floor(u+D)|0;r>=f&&!l;r--)for(let i=o;i<=c;i++){let o=M(e,r,i),c,f=o===a.PLASTER?P(e,n,r,i):-1;if(f>=0&&n){if(I.from=u,I.best=d,!te(t,n,f,r,i))continue;c=I.best}else if(i<s)continue;else if(N(o))c=r+1;else if(o===a.POST)c=r+k;else continue;c<=u+1e-6&&c>d&&(d=c,l=!0,A.tile=o,A.tx=r,A.ty=i)}return t.x=d+i,l}function oe(e,t){let n=t.w*.5;return t.x+n>e+O+1e-6&&t.x-n<e+k-1e-6}function se(e,t,n,r,i){switch(t){case a.SOLID:case a.CRACKED:case a.PLASTER:case a.ONEWAY:return!0;case a.POST:return oe(n,i);case a.LADDER:return A.ladderTops&&M(e,n,r+1)!==a.LADDER;default:return!1}}function ce(e,t,n){return N(e)?!0:e===a.POST&&oe(t,n)}function le(e,t,n){let r=A.dy;if(r===0)return!1;let i=t.w*.5,o=t.x-i,s=t.x+i,c=Math.floor(o+D)|0,l=Math.floor(s-D)|0,u=!1;if(r<0){let i=t.y+r,o=Math.floor(t.y+D)|0,s=Math.floor(i)|0;for(let r=c;r<=l;r++)for(let c=o;c>=s&&!(c+1<=i);c--){let o=M(e,r,c),s=o===a.PLASTER?P(e,n,r,c):-1;if(s>=0&&n){if(I.from=t.y,I.best=i,!ne(t,n,s,r,c))continue;i=I.best}else{if(c+1>t.y+1e-6||!se(e,o,r,c,t))continue;i=c+1}u=!0,A.tile=o,A.tx=r,A.ty=c,j.tx=r,j.ty=c,j.kind=re(o);break}return t.y=i,u}let d=t.y+t.h,f=d+r,p=Math.floor(d-D)|0,m=Math.floor(f)|0;for(let r=c;r<=l;r++)for(let i=p;i<=m&&!(i>=f);i++){let o=M(e,r,i),s=o===a.PLASTER?P(e,n,r,i):-1;if(s>=0&&n){if(I.from=d,I.best=f,!ne(t,n,s,r,i))continue;f=I.best}else{if(i<d-1e-6||!ce(o,r,t))continue;f=i}u=!0,A.tile=o,A.tx=r,A.ty=i;break}return t.y=f-t.h,u}var ue={x:.5,y:.5,w:.5,h:.5};function de(e,t,n){let r=t.w*.5,i=t.x-r,o=t.x+r,s=Math.floor(i+D)|0,c=Math.floor(o-D)|0,l=Math.floor(t.x)|0,u=n&&n.length>0?10:1,d=(A.yMin-D)*u;for(let r=Math.floor((A.yMax+D)*u)|0;r>=d;r--){let d=r/u,f=Math.floor(d)|0,p=r%u===0,m=p?f-1:f;for(let u=0;u<2;u++)for(let h=u===0?l:s;h<=(u===0?l:c);h++){if(u===1&&h===l)continue;let s=M(e,h,m);if(!p&&s!==a.PLASTER)continue;let c=M(e,h,f),g=s===a.PLASTER?P(e,n,h,m):-1,_=c===a.PLASTER?P(e,n,h,f):-1;if(n&&(g>=0||_>=0)){if(g<0&&!se(e,s,h,m,t)||_<0&&ce(c,h,t))continue;let a=p?0:r%10,l=!1,u=F(o-h);for(let e=ee(i-h);e<=u;e++)if(!(g>=0&&n[g+(p?9:a-1)*10+e])&&!(_>=0&&!n[_+a*10+e])){l=!0;break}if(!l)continue}else if(!se(e,s,h,m,t)||ce(c,h,t))continue;if(!(n?.length&&d!==t.y&&(ue.x=t.x,ue.y=d,ue.w=t.w,ue.h=t.h,fe(e,ue,n))))return A.top=d,j.tx=h,j.ty=m,j.kind=re(s),!0}}return!1}function fe(e,t,n){let r=t.w*.5,i=t.x-r,o=t.x+r,s=Math.floor(i+D)|0,c=Math.floor(o-D)|0,l=Math.floor(t.y+t.h-D)|0;for(let r=Math.floor(t.y+D)|0;r<=l;r++)for(let l=s;l<=c;l++){let s=M(e,l,r),c=s===a.PLASTER?P(e,n,l,r):-1;if(c>=0&&n){let e=ee(i-l),a=F(o-l),s=F(t.y+t.h-r);for(let i=ee(t.y-r);i<=s;i++)for(let t=e;t<=a;t++)if(n[c+i*10+t]===0)return!0}else if(ce(s,l,t))return!0}return!1}function pe(e,t){let n=t.w*.5,r=Math.floor(t.y+D)|0,i=Math.floor(t.x+n-D)|0;for(let o=Math.floor(t.x-n+D)|0;o<=i;o++)if(M(e,o,r)===a.WATER)return!0;return!1}function me(e,t){let n=Math.floor(t.x)|0;return A.tx=n,M(e,n,Math.floor(t.y+1e-6)|0)===a.LADDER||M(e,n,Math.floor(t.y+t.h*.5)|0)===a.LADDER}var he={x:.5,y:.5,w:D*4,h:.5};function ge(e,t,n,r){let i=Math.floor(t)|0;he.x=t,he.y=n;for(let s=Math.min(Math.floor(n+D)|0,e.rows-1);s>=0;s--){let c=M(e,i,s),l=c===a.PLASTER?P(e,r,i,s):-1;if(l>=0&&r){let e=Math.floor((t-i)*10)|0,a=Math.min(10,Math.floor((n+D-s)*10))|0;for(let t=a;t>0;t--)if(!r[l+(t-1)*10+e])return A.top=s+t/10,j.tx=i,j.ty=s,j.kind=o.PLASTER,!0}else if(s+1<=n+1e-6&&(c===a.WATER||se(e,c,i,s,he)))return A.top=s+1,j.tx=i,j.ty=s,j.kind=re(c),!0}return j.kind=o.NONE,!1}var _e={x0:.5,y0:.5,x1:.5,y1:.5,enter:.5,exit:.5};function ve(e,t,n,r){let{x0:i,y0:a,x1:o,y1:s,enter:c,exit:l}=_e;if(c>=l)return!1;let u=o-i,d=s-a;for(let o=0;o<10;o++){let s=r+o/10,f=r+(o+1)/10;if(d===0&&(a<s||a>=f))continue;let p=d>0?(s-a)/d:d<0?(f-a)/d:c,m=d>0?(f-a)/d:d<0?(s-a)/d:l,h=Math.max(c,p),g=Math.min(l,m);if(!(h>=g))for(let r=0;r<10;r++){if(e[t+o*10+r])continue;let a=n+r/10,s=n+(r+1)/10;if(u===0){if(i>=a&&i<s)return!0;continue}let c=((u>0?a:s)-i)/u,l=((u>0?s:a)-i)/u;if(Math.max(h,c)<Math.min(g,l))return!0}}return!1}function ye(e,t){let n=_e.x0,r=_e.y0,i=Math.floor(n)|0,o=Math.floor(r)|0,s=Math.floor(_e.x1)|0,c=Math.floor(_e.y1)|0,l=_e.x1-n,u=_e.y1-r,d=l<0?-l:l,f=u<0?-u:u,p=l>0?1:-1,m=u>0?1:-1,h=d>0?(l>0?i+1-n:n-i)/d:1/0,g=f>0?(u>0?o+1-r:r-o)/f:1/0,_=d>0?1/d:1/0,v=f>0?1/f:1/0;_e.enter=0;for(let n=e.cols+e.rows+4;n>0;n--){let n=M(e,i,o),r=n===a.PLASTER?P(e,t,i,o):-1;if(r>=0&&t){if(_e.exit=Math.min(1,h,g),ve(t,r,i,o))return!1}else if(N(n))return!1;if(i===s&&o===c||h>1&&g>1)return!0;h<g?(_e.enter=h,i+=p,h+=_):(_e.enter=g,o+=m,g+=v)}return!0}function be(e,t,n,r,i,a){return _e.x0=t,_e.y0=n,_e.x1=r,_e.y1=i,ye(e,a)}function xe(e,t,n,r){return _e.x0=t.x,_e.y0=t.y+t.h*.75,_e.x1=n.x,_e.y1=n.y+n.h*.5,ye(e,r)}var L=8192,Se=class extends Error{source;errors;constructor(e,t){super(`${e}: ${t.length} level error${t.length===1?``:`s`}\n  `+t.join(`
  `)),this.name=`LevelParseError`,this.source=e,this.errors=t}},Ce=[`id`,`name`,`par`,`hint`,`seed`,`sign`],we={D:{face:`face`,patrol:`tiles`,sight:`tiles`,sleep:`flag`,hear:`tiles`,walk:`flag`},B:{radius:`tiles`,head:`flag`,reach:`tiles`},I:{face:`face`,patrol:`tiles`,range:`tiles`,whistle:`tiles`,float:`flag`},W:{w:`tiles`,low:`face`,launch:`tiles`},A:{face:`face`}},R={D:`dog`,B:`bird`,I:`inspector`,W:`see-saw`,A:`monkey`},Te=5,z=6,B=6,Ee=.9,De=1.65,Oe=/^@\s*(\d+),(\d+)\s*=\s*T(?:\s+(.*))?$/,ke=`k`,Ae={"#":a.SOLID,"|":a.POST,"=":a.ONEWAY,P:a.PLASTER,"~":a.WATER,H:a.LADDER,k:a.CRACKED};function je(e,t){return e.col-t.col||e.row-t.row}function Me(e){return e===` `?`a space`:e===`	`?`a tab`:`'${e}'`}function Ne(e,t=`level`){let n=[],r=e.split(`
`).map(e=>e.endsWith(`\r`)?e.slice(0,-1):e),i=-1;for(let e=0;e<r.length;e++)if(r[e].trim()===`---`){i=e;break}if(i<0)throw new Se(t,[`no "---" line: the header (id, name, par, …) must be followed by --- and then the grid`]);let o=new Map,s=new Map,c=new Map,l=new Map;for(let e=0;e<i;e++){let t=r[e].trim(),i=e+1;if(t===``||t.startsWith(`//`))continue;if(t.startsWith(`@`)){let e=Oe.exec(t);if(e){let t=Number(e[1])+`,`+Number(e[2]),r=(e[3]??``).trim(),a=l.get(t)??c.get(t);a?n.push(`line ${i}: cell ${t} is already declared on line ${a.line}`):(r===``&&n.push(`line ${i}: the hint at cell ${t} has no text`),l.set(t,{text:r,line:i,used:!1}));continue}let r=Pe(t,i,n);if(!r)continue;let a=r.glyph.includes(`,`)?c:s;a.has(r.glyph)?n.push(`line ${i}: glyph '${r.glyph}' is already declared`):l.has(r.glyph)?n.push(`line ${i}: cell ${r.glyph} is already declared on line ${l.get(r.glyph).line}`):a.set(r.glyph,r);continue}let a=/^([A-Za-z]+)\s*:\s*(.*)$/.exec(t);if(!a){n.push(`line ${i}: expected "key: value", "@g = K key=value …" or a // comment, got "${t}"`);continue}let u=a[1].toLowerCase();Ce.includes(u)?o.has(u)?n.push(`line ${i}: "${u}" is given twice`):o.set(u,{value:a[2].trim(),line:i}):n.push(`line ${i}: unknown header key "${a[1]}" (known: ${Ce.join(`, `)})`)}let u=o.get(`id`),d=0;if(!u)n.push(`header: "id" is missing (id: 0–99)`);else if(!/^\d{1,2}$/.test(u.value))n.push(`line ${u.line}: id must be an integer 0–99, got "${u.value}"`);else{d=Number(u.value);let e=/(?:^|[\\/])(\d\d)-[^\\/]*\.txt$/.exec(t);e&&Number(e[1])!==d&&n.push(`line ${u.line}: id ${d} does not match the file name (${e[1]})`)}let f=o.get(`name`),p=f?f.value:``;f?p===``&&n.push(`line ${f.line}: name is empty`):n.push(`header: "name" is missing`);let m=o.get(`par`),h=0;m?(h=m.value===``?NaN:Number(m.value),(!Number.isFinite(h)||h<0)&&(n.push(`line ${m.line}: par must be a number of seconds ≥ 0, got "${m.value}"`),h=0)):n.push(`header: "par" is missing (seconds; use 0 until the solution is timed)`);let g=o.get(`seed`),_=d;if(g){let e=/^\d+$/.test(g.value)?Number(g.value):NaN;!Number.isFinite(e)||e>4294967295?n.push(`line ${g.line}: seed must be an integer 0–4294967295, got "${g.value}"`):_=e}let v=o.get(`hint`),y=v?v.value:``,b=o.get(`sign`),x=b?.value??`on`;b&&x!==`on`&&x!==`off`&&n.push(`line ${b.line}: sign must be on or off`);let S=r.length;for(;S>i+1&&r[S-1].trim()===``;)S--;let C=r.slice(i+1,S),w=i+2;if(C.length===0)throw n.push(`the grid is empty: put the ASCII rows after the --- line`),new Se(t,n);let T=C.length,D=C[0].length,O=!0;D===0&&(n.push(`line ${w} (grid row 0): the row is empty`),O=!1),(D>8192||T>512)&&(n.push(`the grid is ${D} × ${T}; the most allowed is ${L} × 512`),O=!1);for(let e=1;e<T;e++)C[e].length!==D&&(n.push(`line ${w+e} (grid row ${e}): ${C[e].length} characters, but row 0 has ${D} — every row must be the same length`),O=!1);if(!O)throw new Se(t,n);let k=new Uint8Array(D*T),j=[],M=[],N=[],P=[],ee=[],F=[],I=[],te=[],ne=[],re=[],ie=[],ae=[],oe=[],se=[],ce=[],le=[],ue=(e,t)=>`line ${w+e} (grid row ${e}, col ${t})`,pe=e=>ue(e.row,e.col),me=(e,t,r,i)=>{let a=(e,t)=>r?.get(e)??t;switch(e){case`D`:{let e=a(`walk`,0)===1;I.push({...t,facing:a(`face`,-1),patrol:a(`patrol`,-1),sight:a(`sight`,-1),sleep:e||a(`sleep`,0)===1,hear:a(`hear`,Te),walk:e});break}case`U`:oe.push(t);break;case`A`:ce.push({...t,facing:a(`face`,-1)});break;case`B`:F.push({...t,radius:a(`radius`,-1),head:a(`head`,0)===1,reach:r?.get(`reach`)});break;case`I`:te.push({...t,facing:i===0?a(`face`,1):i,patrol:a(`patrol`,-1),range:a(`range`,-1),whistle:r?.get(`whistle`),float:a(`float`,0)===1});break;case`W`:{let e={...t,w:a(`w`,z),low:a(`low`,-1),launch:a(`launch`,B)};e.w<=0&&n.push(`${pe(t)}: a see-saw needs w > 0`),re.push(e);break}}};for(let e=0;e<T;e++){let t=C[e],r=T-1-e;for(let i=0;i<D;i++){let o=t[i];if(o===`.`)continue;let l=Ae[o];if(l!==void 0){k[r*D+i]=l,l===a.CRACKED&&le.push({col:i,row:e,tx:i,ty:r});continue}let u={col:i,row:e,tx:i,ty:r,x:i+.5,y:r},d=c.size?c.get(i+`,`+r):void 0;if(d?.kind===o)d.used=!0,me(o,u,d.values,0);else switch(o){case`S`:j.push(u);break;case`X`:M.push(u);break;case`C`:case`F`:N.push(u);break;case`R`:P.push(u);break;case`T`:ee.push(u);break;case`B`:case`D`:case`W`:case`U`:case`A`:me(o,u,null,0);break;case`G`:ie.push(u);break;case`L`:ae.push(u);break;case`N`:se.push(u);break;case`Y`:ne.push(u);break;case`I`:{let r=i+1<D?t[i+1]:``;r!==`<`&&r!==`>`?n.push(`${ue(e,i)}: 'I' must be followed by '<' or '>' (the way the inspector faces)`):(me(`I`,u,null,r===`<`?-1:1),i++);break}case`<`:case`>`:n.push(`${ue(e,i)}: '${o}' is only valid directly after 'I'`);break;default:{let t=s.get(o);t?(t.used=!0,me(t.kind,u,t.values,0)):o===` `||o===`	`?n.push(`${ue(e,i)}: ${Me(o)} in the grid — use '.' for an empty tile`):/^[0-9a-z]$/.test(o)?n.push(`${ue(e,i)}: glyph '${o}' is not declared — add a header line like "@${o} = D face=left"`):n.push(`${ue(e,i)}: unknown character ${Me(o)}`)}}}}for(let e of c.values())e.used||n.push(`line ${e.line}: place a ${e.kind} at world cell ${e.glyph} for this behavior`);for(let e of s.values())e.used||n.push(`line ${e.line}: glyph '${e.glyph}' is declared but never placed in the grid`);j.length===0&&n.push(`the grid has no start: place exactly one 'S'`);for(let e=1;e<j.length;e++)n.push(`${pe(j[e])}: a second 'S' — a level has exactly one start`);M.length===0&&n.push(`the grid has no exit: place at least one 'X'`);let he=[],ge=!1;for(let e of ee){let t=e.tx+`,`+e.ty,r=l.get(t);r?(r.used=!0,he.push({...e,text:r.text})):y!==``&&!ge?(ge=!0,he.push({...e,text:y})):n.push(`${pe(e)}: 'T' needs a "hint: …" line in the header or an "@${t} = T …" line`)}for(let[e,t]of l)t.used||n.push(`line ${t.line}: no 'T' at world cell ${e} for this hint`);!ge&&y!==``&&v&&n.push(`line ${v.line}: hint text but no 'T' in the grid to anchor it`),d!==0&&P.length!==3&&n.push(`the grid has ${P.length} reel${P.length===1?``:`s`} ('R'); a level has exactly three`),j.sort(je),M.sort(je),N.sort(je),P.sort(je),F.sort(je),I.sort(je),te.sort(je),ne.sort(je),re.sort(je),ie.sort(je),ae.sort(je),oe.sort(je),se.sort(je),ce.sort(je),le.sort(je),he.sort(je);let _e=new Int32Array(D*T).fill(-1),ve=0;for(let e=0;e<k.length;e++)k[e]===a.PLASTER&&(_e[e]=ve++);let ye={cols:D,rows:T,tiles:k},be=(e,t,r,i,a=!1)=>{let o={x:e.x,y:e.y,w:t,h:r};A.yMin=e.y,A.yMax=e.y,fe(ye,o)?n.push(`${pe(e)}: no room for ${i} (${t} × ${r} tiles) — it would be inside a solid`):!a&&!de(ye,o)&&n.push(`${pe(e)}: ${i} must stand on real ground (#, k, P, | or = directly below)`)},xe=E;for(let e of j)be(e,xe.playerW,xe.playerH,`the player at 'S'`);for(let e of N)be(e,xe.playerW,xe.playerH,`the player at checkpoint '${C[e.row][e.col]}'`);for(let e of I)be(e,xe.dogW,xe.dogH,`the dog`,e.walk);for(let e of te)be(e,xe.playerW,xe.playerH,`the inspector`,e.float);for(let e of se)be(e,Ee,De,`the nest 'N'`);for(let e of ce)be(e,xe.playerW,xe.playerH,`the monkey`);if(n.length>0)throw new Se(t,n);let we={id:d,name:p,par:h,hint:he.length>0?he[0].text:``,seed:_,cols:D,rows:T,tiles:k,ascii:Object.freeze(C),start:j[0],exits:Object.freeze(M),signEnabled:x!==`off`,checkpoints:Object.freeze(N),reels:Object.freeze(P),birds:Object.freeze(F),dogs:Object.freeze(I),inspectors:Object.freeze(te),cords:Object.freeze(ne),seesaws:Object.freeze(re),bones:Object.freeze(ie),rods:Object.freeze(ae),vultures:Object.freeze(oe),nests:Object.freeze(se),monkeys:Object.freeze(ce),cracked:Object.freeze(le),hints:Object.freeze(he),hintAnchor:he.length>0?he[0]:null,plasterCount:ve,plasterSlot:_e};return Object.freeze(we)}function Pe(e,t,n){let r=/^@\s*(\S+)\s*=\s*(\S+)\s*(.*)$/.exec(e);if(!r)return n.push(`line ${t}: expected "@g = K key=value …" (e.g. "@1 = D face=left"), got "${e}"`),null;let i=r[1],a=r[2];if((!/^[0-9a-z]$/.test(i)||i===ke)&&!/^(0|[1-9]\d*),(0|[1-9]\d*)$/.test(i))return n.push(`line ${t}: glyph "${i}" must be one digit or lowercase letter other than 'k' (the cracked tile)`),null;let o=Object.prototype.hasOwnProperty.call(we,a)?we[a]:null;if(!o)return n.push(`line ${t}: "${a}" takes no params — kinds are D (dog), B (bird), I (inspector), W (see-saw), A (monkey)`),null;let s=new Map;for(let e of r[3].split(/\s+/)){if(e===``)continue;let r=e.indexOf(`=`),i=r<0?e:e.slice(0,r),c=r<0?``:e.slice(r+1),l=Object.prototype.hasOwnProperty.call(o,i)?o[i]:null;if(!l){n.push(`line ${t}: a ${R[a]} has no param "${i}" (it has: ${Object.keys(o).join(`, `)})`);continue}if(s.has(i)){n.push(`line ${t}: "${i}" is given twice`);continue}let u=Fe(l,c);if(Number.isNaN(u)){let e=l===`face`?`left or right`:l===`flag`?`0 or 1`:`a number of tiles ≥ 0`;n.push(`line ${t}: ${i}=${c} — expected ${e}`)}else s.set(i,u)}return{glyph:i,kind:a,line:t,values:s,used:!1}}function Fe(e,t){if(e===`face`)return t===`left`?-1:t===`right`?1:NaN;if(e===`flag`)return t===`0`?0:t===`1`?1:NaN;if(t===``)return NaN;let n=Number(t);return!Number.isFinite(n)||n<0?NaN:n}var Ie=1e3,Le=1001,Re=1002,ze=1003,Be=1004,Ve=1005,He=1006,Ue=1007,We=1008,Ge=1009,Ke=1010,qe=1011,Je=1012,Ye=1013,Xe=1014,Ze=1015,Qe=1016,$e=1017,et=1018,tt=1020,nt=35902,rt=35899,it=1021,at=1022,ot=1023,st=1026,ct=1027,lt=1028,ut=1029,dt=1030,ft=1031,pt=1033,mt=33776,ht=33777,gt=33778,_t=33779,vt=35840,yt=35841,bt=35842,xt=35843,St=36196,Ct=37492,wt=37496,Tt=37488,Et=37489,Dt=37490,Ot=37491,kt=37808,At=37809,jt=37810,Mt=37811,Nt=37812,Pt=37813,Ft=37814,It=37815,Lt=37816,Rt=37817,zt=37818,Bt=37819,Vt=37820,Ht=37821,Ut=36492,Wt=36494,Gt=36495,Kt=36283,qt=36284,Jt=36285,Yt=36286,Xt=2300,Zt=2301,Qt=2302,$t=2303,en=2400,tn=2401,nn=2402,rn=3200,an=`srgb`,on=`srgb-linear`,sn=`linear`,cn=`srgb`,ln=7680,un=35044,dn=35048,fn=2e3;function pn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function mn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function gn(){let e=hn(`canvas`);return e.style.display=`block`,e}var _n={};function vn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bn(...e){let t=e.join(` `);t in _n||(_n[t]=!0,V(...e))}function xn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tn=Math.PI/180,En=180/Math.PI;function Dn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+`-`+wn[t&255]+wn[t>>8&255]+`-`+wn[t>>16&15|64]+wn[t>>24&255]+`-`+wn[n&63|128]+wn[n>>8&255]+`-`+wn[n>>16&255]+wn[n>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function On(e,t,n){return Math.max(t,Math.min(n,e))}function kn(e,t){return(e%t+t)%t}function An(e,t,n){return(1-n)*e+n*t}function jn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Mn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nn(e,t){if(t.constructor===Float32Array)return e;let n=Mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Pn(e,t){if(t.constructor===Float32Array)return e;let n=Mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=On(this.x,e.x,t.x),this.y=On(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=On(this.x,e,t),this.y=On(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(On(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ln.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ln.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=On(this.x,e.x,t.x),this.y=On(this.y,e.y,t.y),this.z=On(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=On(this.x,e,t),this.y=On(this.y,e,t),this.z=On(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(On(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return In.copy(this).projectOnVector(e),this.sub(In)}reflect(e){return this.sub(In.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},In=new W,Ln=new Fn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Rn.makeScale(e,t)),this}rotate(e){return bn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Rn.makeRotation(-e)),this}translate(e,t){return bn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Rn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rn=new G,zn=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vn(){let e={enabled:!0,workingColorSpace:on,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Un(e.r),e.g=Un(e.g),e.b=Un(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Wn(e.r),e.g=Wn(e.g),e.b=Wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[on]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:zn,fromXYZ:Bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:zn,fromXYZ:Bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),e}var Hn=Vn();function Un(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Gn,Kn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gn===void 0&&(Gn=hn(`canvas`)),Gn.width=e.width,Gn.height=e.height;let t=Gn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Gn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=hn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Un(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Un(t[e]/255)*255):t[e]=Un(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},qn=0,Jn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qn++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Yn(r[t].image)):e.push(Yn(r[t]))}else e=Yn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Yn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Kn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Xn=0,Zn=new W,Qn=class e extends Cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Le,i=Le,a=He,o=We,s=ot,c=Ge,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xn++}),this.uuid=Dn(),this.name=``,this.source=new Jn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zn).x}get height(){return this.source.getSize(Zn).y}get depth(){return this.source.getSize(Zn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ie:e.x-=Math.floor(e.x);break;case Le:e.x=e.x<0?0:1;break;case Re:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ie:e.y-=Math.floor(e.y);break;case Le:e.y=e.y<0?0:1;break;case Re:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null,Qn.DEFAULT_MAPPING=300,Qn.DEFAULT_ANISOTROPY=1;var $n=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=On(this.x,e.x,t.x),this.y=On(this.y,e.y,t.y),this.z=On(this.z,e.z,t.z),this.w=On(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=On(this.x,e,t),this.y=On(this.y,e,t),this.z=On(this.z,e,t),this.w=On(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(On(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $n(0,0,e,t),this.scissorTest=!1,this.viewport=new $n(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Qn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Jn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rr=class extends Qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new W,or=new ir,sr=new W(0,0,0),cr=new W(1,1,1),lr=new W,ur=new W,dr=new W,fr=new ir,pr=new Fn,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(On(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-On(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-On(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(On(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-On(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new W,vr=new Fn,yr=new ir,br=new W,xr=new W,Sr=new W,Cr=new Fn,wr=new W(1,0,0),Tr=new W(0,1,0),Er=new W(0,0,1),Dr={type:`added`},Or={type:`removed`},kr={type:`childadded`,child:null},Ar={type:`childremoved`,child:null},jr=class e extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new mr,r=new Fn,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new G}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dr),kr.child=e,this.dispatchEvent(kr),kr.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Or),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dr),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};jr.DEFAULT_UP=new W(0,1,0),jr.DEFAULT_MATRIX_AUTO_UPDATE=!0,jr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mr=class extends jr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Nr={type:`move`},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Rr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var zr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Hn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Hn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Hn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Hn.workingColorSpace){if(e=kn(e,1),t=On(t,0,1),n=On(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Rr(i,r,e+1/3),this.g=Rr(i,r,e),this.b=Rr(i,r,e-1/3)}return Hn.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Fr[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Hn.workingToColorSpace(Br.copy(this),e),Math.round(On(Br.r*255,0,255))*65536+Math.round(On(Br.g*255,0,255))*256+Math.round(On(Br.b*255,0,255))}getHexString(e=an){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Hn.workingColorSpace){Hn.workingToColorSpace(Br.copy(this),t);let n=Br.r,r=Br.g,i=Br.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Hn.workingColorSpace){return Hn.workingToColorSpace(Br.copy(this),t),e.r=Br.r,e.g=Br.g,e.b=Br.b,e}getStyle(e=an){Hn.workingToColorSpace(Br.copy(this),e);let t=Br.r,n=Br.g,r=Br.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(Lr);let n=An(Ir.h,Lr.h,t),r=An(Ir.s,Lr.s,t),i=An(Ir.l,Lr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Br=new zr;zr.NAMES=Fr;var Vr=class extends jr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hr=new W,Ur=new W,Wr=new W,Gr=new W,Kr=new W,qr=new W,Jr=new W,Yr=new W,Xr=new W,Zr=new W,Qr=new $n,$r=new $n,ei=new $n,ti=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hr.subVectors(e,t),r.cross(Hr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hr.subVectors(r,t),Ur.subVectors(n,t),Wr.subVectors(e,t);let a=Hr.dot(Hr),o=Hr.dot(Ur),s=Hr.dot(Wr),c=Ur.dot(Ur),l=Ur.dot(Wr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gr)!==null&&Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gr.x),s.addScaledVector(a,Gr.y),s.addScaledVector(o,Gr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qr.setScalar(0),$r.setScalar(0),ei.setScalar(0),Qr.fromBufferAttribute(e,t),$r.fromBufferAttribute(e,n),ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qr,i.x),a.addScaledVector($r,i.y),a.addScaledVector(ei,i.z),a}static isFrontFacing(e,t,n,r){return Hr.subVectors(n,t),Ur.subVectors(e,t),Hr.cross(Ur).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hr.subVectors(this.c,this.b),Ur.subVectors(this.a,this.b),Hr.cross(Ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kr.subVectors(r,n),qr.subVectors(i,n),Yr.subVectors(e,n);let s=Kr.dot(Yr),c=qr.dot(Yr);if(s<=0&&c<=0)return t.copy(n);Xr.subVectors(e,r);let l=Kr.dot(Xr),u=qr.dot(Xr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Kr,a);Zr.subVectors(e,i);let f=Kr.dot(Zr),p=qr.dot(Zr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kr,a).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ii):ii.fromBufferAttribute(r,t),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ai.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ai.copy(e.boundingBox)),ai.applyMatrix4(e.matrixWorld),this.union(ai)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fi),pi.subVectors(this.max,fi),oi.subVectors(e.a,fi),si.subVectors(e.b,fi),ci.subVectors(e.c,fi),li.subVectors(si,oi),ui.subVectors(ci,si),di.subVectors(oi,ci);let t=[0,-li.z,li.y,0,-ui.z,ui.y,0,-di.z,di.y,li.z,0,-li.x,ui.z,0,-ui.x,di.z,0,-di.x,-li.y,li.x,0,-ui.y,ui.x,0,-di.y,di.x,0];return!gi(t,oi,si,ci,pi)||(t=[1,0,0,0,1,0,0,0,1],!gi(t,oi,si,ci,pi))?!1:(mi.crossVectors(li,ui),t=[mi.x,mi.y,mi.z],gi(t,oi,si,ci,pi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new W,new W,new W,new W,new W,new W,new W,new W],ii=new W,ai=new ni,oi=new W,si=new W,ci=new W,li=new W,ui=new W,di=new W,fi=new W,pi=new W,mi=new W,hi=new W;function gi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hi.fromArray(e,a);let o=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),s=t.dot(hi),c=n.dot(hi),l=r.dot(hi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _i=new W,vi=new U,yi=0,bi=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=un,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=e===void 0?void 0:Mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix3(e),this.setXY(t,vi.x,vi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix3(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix4(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyNormalMatrix(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.transformDirection(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Nn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Pn(e,this.array):Math.round(e*t)}},xi=class extends bi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Si=class extends bi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ci=class extends bi{constructor(e,t,n){super(new Float32Array(e),t,n)}},wi=new ni,Ti=new W,Ei=new W,Di=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ti.subVectors(e,this.center);let t=Ti.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ti,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ei.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ti.copy(e.center).add(Ei)),this.expandByPoint(Ti.copy(e.center).sub(Ei))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=0,ki=new ir,Ai=new jr,ji=new W,Mi=new ni,Ni=new ni,Pi=new W,Fi=class e extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oi++}),this.uuid=Dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(pn(e)?Si:xi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,n){return ki.makeTranslation(e,t,n),this.applyMatrix4(ki),this}scale(e,t,n){return ki.makeScale(e,t,n),this.applyMatrix4(ki),this}lookAt(e){return Ai.lookAt(e),Ai.updateMatrix(),this.applyMatrix4(Ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ci(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mi.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Pi),Pi.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Pi)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ni.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(Mi.min,Ni.min),Mi.expandByPoint(Pi),Pi.addVectors(Mi.max,Ni.max),Mi.expandByPoint(Pi)):(Mi.expandByPoint(Ni.min),Mi.expandByPoint(Ni.max))}Mi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pi.fromBufferAttribute(a,t),o&&(ji.fromBufferAttribute(e,t),Pi.add(ji)),r=Math.max(r,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new bi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new bi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new bi(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ii=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=un,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Li(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Li(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Li(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Dn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ri=new W,zi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Mn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ri.fromBufferAttribute(this,t),Ri.applyMatrix4(e),this.setXYZ(t,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ri.fromBufferAttribute(this,t),Ri.applyNormalMatrix(e),this.setXYZ(t,Ri.x,Ri.y,Ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ri.fromBufferAttribute(this,t),Ri.transformDirection(e),this.setXYZ(t,Ri.x,Ri.y,Ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){vn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new bi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Nn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Pn(e,this.data.array):Math.round(e*t)}},Bi=new W,Vi=new W,Hi=new G,Ui=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bi.subVectors(n,t).cross(Vi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Bi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hi.getNormalMatrix(e),r=this.coplanarPoint(Bi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wi=0,Gi=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wi++}),this.uuid=Dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ln,this.stencilZFail=ln,this.stencilZPass=ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new zr().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ui().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ki=class extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new zr(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qi,Ji=new W,Yi=new W,Xi=new W,Zi=new U,Qi=new U,$i=new ir,ea=new W,ta=new W,na=new W,ra=new U,ia=new U,aa=new U,oa=class extends jr{constructor(e=new Ki){if(super(),this.isSprite=!0,this.type=`Sprite`,qi===void 0){qi=new Fi;let e=new Ii(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute(`position`,new zi(e,3,0,!1)),qi.setAttribute(`uv`,new zi(e,2,3,!1))}this.geometry=qi,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Yi.setFromMatrixScale(this.matrixWorld),$i.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-Xi.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;sa(ea.set(-.5,-.5,0),Xi,a,Yi,r,i),sa(ta.set(.5,-.5,0),Xi,a,Yi,r,i),sa(na.set(.5,.5,0),Xi,a,Yi,r,i),ra.set(0,0),ia.set(1,0),aa.set(1,1);let o=e.ray.intersectTriangle(ea,ta,na,!1,Ji);if(o===null&&(sa(ta.set(-.5,.5,0),Xi,a,Yi,r,i),ia.set(0,1),o=e.ray.intersectTriangle(ea,na,ta,!1,Ji),o===null))return;let s=e.ray.origin.distanceTo(Ji);s<e.near||s>e.far||t.push({distance:s,point:Ji.clone(),uv:ti.getInterpolation(Ji,ea,ta,na,ra,ia,aa,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function sa(e,t,n,r,i,a){Zi.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Qi.copy(Zi):(Qi.x=a*Zi.x-i*Zi.y,Qi.y=i*Zi.x+a*Zi.y),e.copy(t),e.x+=Qi.x,e.y+=Qi.y,e.applyMatrix4($i)}var ca=new W,la=new W,ua=new W,da=new W,fa=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ca)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ca.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ca.copy(this.origin).addScaledVector(this.direction,t),ca.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){la.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),da.copy(this.origin).sub(la);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),s=-da.dot(ua),c=da.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(la).addScaledVector(ua,d),f}intersectSphere(e,t){if(e.radius<0)return null;ca.subVectors(e.center,this.origin);let n=ca.dot(this.direction),r=ca.dot(ca)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ca)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,te=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,ae=M-ee*N,oe=ie*re-ae*ne,se=I*ae-te*ie,ce=ne*te-re*I;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=F*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pa=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new zr(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ma=new ir,ha=new fa,ga=new Di,_a=new W,va=new W,ya=new W,ba=new W,xa=new W,Sa=new W,Ca=new W,wa=new W,Ta=class extends jr{constructor(e=new Fi,t=new pa){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Sa.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(xa.fromBufferAttribute(s,e),a?Sa.addScaledVector(xa,r):Sa.addScaledVector(xa.sub(t),r))}t.add(Sa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ha.copy(e.ray).recast(e.near),ga.containsPoint(ha.origin)===!1&&(ha.intersectSphere(ga,_a)===null||ha.origin.distanceToSquared(_a)>(e.far-e.near)**2)||(ma.copy(i).invert(),ha.copy(e.ray).applyMatrix4(ma),(n.boundingBox===null||ha.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ha)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Da(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Da(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Da(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Da(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ea(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;wa.copy(s),wa.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(wa);return l<n.near||l>n.far?null:{distance:l,point:wa.clone(),object:e}}function Da(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,va),e.getVertexPosition(c,ya),e.getVertexPosition(l,ba);let u=Ea(e,t,n,r,va,ya,ba,Ca);if(u){let e=new W;ti.getBarycoord(Ca,va,ya,ba,e),i&&(u.uv=ti.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ti.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ti.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ti.getNormal(va,ya,ba,t.normal),u.face=t,u.barycoord=e}return u}var Oa=class extends Qn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ze,l=ze,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ka=class extends bi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Aa=new ir,ja=new ir,Ma=[],Na=new ni,Pa=new ir,Fa=new Ta,Ia=new Di,La=class extends Ta{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ka(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Pa)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),Na.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(Na)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),Ia.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),e.ray.intersectsSphere(Ia)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Aa),ja.multiplyMatrices(n,Aa),Fa.matrixWorld=ja,Fa.raycast(e,Ma);for(let e=0,n=Ma.length;e<n;e++){let n=Ma[e];n.instanceId=i,n.object=this,t.push(n)}Ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(r*this.count),r,this.count,lt,Ze));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ra=new Di,za=new U(.5,.5),Ba=new W,Va=class{constructor(e=new Ui,t=new Ui,n=new Ui,r=new Ui,i=new Ui,a=new Ui){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ra)}intersectsSprite(e){return Ra.center.set(0,0,0),Ra.radius=.7071067811865476+za.distanceTo(e.center),Ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ra)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ha=new ir,Ua=class e{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ha.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Va),n[e].setFromProjectionMatrix(Ha,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Va),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Wa=class extends Qn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends Qn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ka=class extends Qn{constructor(e,t,n=Xe,r,i,a,o=ze,s=ze,c,l=st,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qa=class extends Ka{constructor(e,t=Xe,n=301,r,i,a=ze,o=ze,s,c=st){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ja=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ya=class e extends Fi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ci(c,3)),this.setAttribute(`normal`,new Ci(l,3)),this.setAttribute(`uv`,new Ci(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xa=class e extends Fi{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ci(a,3)),this.setAttribute(`normal`,new Ci(o,3)),this.setAttribute(`uv`,new Ci(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Za=class e extends Fi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ci(u,3)),this.setAttribute(`normal`,new Ci(d,3)),this.setAttribute(`uv`,new Ci(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class e extends Fi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Ci(i,3)),this.setAttribute(`normal`,new Ci(i.slice(),3)),this.setAttribute(`uv`,new Ci(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},$a=class e extends Qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},eo=class e extends Fi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ci(p,3)),this.setAttribute(`normal`,new Ci(m,3)),this.setAttribute(`uv`,new Ci(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},to=class e extends Fi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Ci(s,3)),this.setAttribute(`normal`,new Ci(c,3)),this.setAttribute(`uv`,new Ci(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},no=class e extends Fi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ci(p,3)),this.setAttribute(`normal`,new Ci(m,3)),this.setAttribute(`uv`,new Ci(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ro(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ao(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ao(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function io(e){let t={};for(let n=0;n<e.length;n++){let r=ro(e[n]);for(let e in r)t[e]=r[e]}return t}function ao(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function oo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function so(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Hn.workingColorSpace}var co={clone:ro,merge:io},lo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fo=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lo,this.fragmentShader=uo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=oo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new zr().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new $n().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},po=class extends fo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},mo=class extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new zr(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ho=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=rn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _o(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bo=class extends yo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:en,endingEnd:en}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tn:i=e,o=2*t-n;break;case nn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tn:a=e,s=2*n-t;break;case nn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xo=class extends yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},So=class extends yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Co=class extends yo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Eo(n,t,g,y,r);i[p]=wo(x,o,_,b,m)}return i}};function wo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function To(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Eo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=To(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Do=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vo(e.settings)&&(n.settings={inTangents:_o(e.settings.inTangents,Array),outTangents:_o(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xt:t=this.InterpolantFactoryMethodDiscrete;break;case Zt:t=this.InterpolantFactoryMethodLinear;break;case Qt:t=this.InterpolantFactoryMethodSmooth;break;case $t:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xt;case this.InterpolantFactoryMethodLinear:return Zt;case this.InterpolantFactoryMethodSmooth:return Qt;case this.InterpolantFactoryMethodBezier:return $t}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vo(this.settings)&&(Oo(this.settings.inTangents,e),Oo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vo(this.settings)&&(ko(this.settings.inTangents,e),ko(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&mn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Qt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,vo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Oo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ko(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Do.prototype.ValueTypeName=``,Do.prototype.TimeBufferType=Float32Array,Do.prototype.ValueBufferType=Float32Array,Do.prototype.DefaultInterpolation=Zt;var Ao=class extends Do{constructor(e,t,n){super(e,t,n)}};Ao.prototype.ValueTypeName=`bool`,Ao.prototype.ValueBufferType=Array,Ao.prototype.DefaultInterpolation=Xt,Ao.prototype.InterpolantFactoryMethodLinear=void 0,Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Do{constructor(e,t,n,r){super(e,t,n,r)}};jo.prototype.ValueTypeName=`color`;var Mo=class extends Do{constructor(e,t,n,r){super(e,t,n,r)}};Mo.prototype.ValueTypeName=`number`;var No=class extends yo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Po=class extends Do{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName=`quaternion`,Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Do{constructor(e,t,n){super(e,t,n)}};Fo.prototype.ValueTypeName=`string`,Fo.prototype.ValueBufferType=Array,Fo.prototype.DefaultInterpolation=Xt,Fo.prototype.InterpolantFactoryMethodLinear=void 0,Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Do{constructor(e,t,n,r){super(e,t,n,r)}};Io.prototype.ValueTypeName=`vector`;var Lo=class extends jr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new zr(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ro=class extends Lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(jr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zr(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zo=new ir,Bo=new W,Vo=new W,Ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=Ge,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new $n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bo),Vo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uo=new W,Wo=new Fn,Go=new W,Ko=class extends jr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Wo,Go),Go.x===1&&Go.y===1&&Go.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Wo,Go.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Wo,Go),Go.x===1&&Go.y===1&&Go.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Wo,Go.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qo=new W,Jo=new U,Yo=new U,Xo=class extends Ko{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=En*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return En*2*Math.atan(Math.tan(Tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qo.x,qo.y).multiplyScalar(-e/qo.z),qo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qo.x,qo.y).multiplyScalar(-e/qo.z)}getViewSize(e,t){return this.getViewBounds(e,Jo,Yo),t.subVectors(Yo,Jo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zo=class extends Ko{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qo=class extends Ho{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$o=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(jr.DEFAULT_UP),this.updateMatrix(),this.target=new jr,this.shadow=new Qo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},es=-90,ts=1,ns=class extends jr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xo(es,ts,e,t);r.layers=this.layers,this.add(r);let i=new Xo(es,ts,e,t);i.layers=this.layers,this.add(i);let a=new Xo(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new Xo(es,ts,e,t);o.layers=this.layers,this.add(o);let s=new Xo(es,ts,e,t);s.layers=this.layers,this.add(s);let c=new Xo(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rs=class extends Xo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},is=`\\[\\]\\.:\\/`,as=RegExp(`[\\[\\]\\.:\\/]`,`g`),os=`[^\\[\\]\\.:\\/]`,ss=`[^`+is.replace(`\\.`,``)+`]`,cs=`((?:WC+[\\/:])*)`.replace(`WC`,os),ls=`(WCOD+)?`.replace(`WCOD`,ss),us=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,os),ds=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,os),fs=RegExp(`^`+cs+ls+us+ds+`$`),ps=[`material`,`materials`,`bones`,`map`],ms=class{constructor(e,t,n){let r=n||hs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(as,``)}static parseTrackName(e){let t=fs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ps.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;H(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hs.Composite=ms,hs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hs.prototype.GetterByBindingType=[hs.prototype._getValue_direct,hs.prototype._getValue_array,hs.prototype._getValue_arrayElement,hs.prototype._getValue_toArray],hs.prototype.SetterByBindingTypeAndVersioning=[[hs.prototype._setValue_direct,hs.prototype._setValue_direct_setNeedsUpdate,hs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hs.prototype._setValue_array,hs.prototype._setValue_array_setNeedsUpdate,hs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hs.prototype._setValue_arrayElement,hs.prototype._setValue_arrayElement_setNeedsUpdate,hs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hs.prototype._setValue_fromArray,hs.prototype._setValue_fromArray_setNeedsUpdate,hs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function gs(e,t,n,r){let i=_s(r);switch(n){case it:return e*t;case lt:return e*t/i.components*i.byteLength;case ut:return e*t/i.components*i.byteLength;case dt:return e*t*2/i.components*i.byteLength;case ft:return e*t*2/i.components*i.byteLength;case at:return e*t*3/i.components*i.byteLength;case ot:return e*t*4/i.components*i.byteLength;case pt:return e*t*4/i.components*i.byteLength;case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yt:case xt:return Math.max(e,16)*Math.max(t,8)/4;case vt:case bt:return Math.max(e,8)*Math.max(t,8)/2;case St:case Ct:case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wt:case Dt:case Ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case At:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case jt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Mt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Nt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Pt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ft:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case It:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Lt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case zt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Bt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Vt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ht:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ut:case Wt:case Gt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Kt:case qt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Jt:case Yt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _s(e){switch(e){case Ge:case Ke:return{byteLength:1,components:1};case Je:case qe:case Qe:return{byteLength:2,components:1};case $e:case et:return{byteLength:2,components:4};case Xe:case Ye:case Ze:return{byteLength:4,components:1};case nt:case rt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function vs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ys(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new zr(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zr(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zr(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new zr(16777215)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},bs={basic:{uniforms:io([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:io([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new zr(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:io([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new zr(0)},specular:{value:new zr(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:io([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new zr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:io([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new zr(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:io([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:io([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:io([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:io([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:io([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:io([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:io([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:io([q.lights,q.fog,{color:{value:new zr(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};bs.physical={uniforms:io([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new zr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new zr(0)},specularColor:{value:new zr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var xs={r:0,b:0,g:0},Ss=new ir,Cs=new G;Cs.set(-1,0,0,0,1,0,0,0,1);function ws(e,t,n,r,i,a){let o=new zr(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ta(new Ya(1,1,1),new fo({name:`BackgroundCubeMaterial`,uniforms:ro(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ss.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cs),l.material.toneMapped=Hn.getTransfer(i.colorSpace)!==cn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ta(new eo(2,2),new fo({name:`BackgroundMaterial`,uniforms:ro(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Hn.getTransfer(i.colorSpace)!==cn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(xs,so(e)),n.buffers.color.setClear(xs.r,xs.g,xs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ts(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Es(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ds(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Os(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ui,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ks=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ya(5,5,5),i=new fo({name:`CubemapFromEquirect`,uniforms:ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ta(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=He),new ns(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},As=256,js=3,Ms=20,Ns=256,Ps=16,Fs=3,Is=new W,Ls=new zr,Rs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ns(1,10,null),this._boxMesh=new Ta(new Ya(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Is}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ls));let h=new ns(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ws(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(As,jn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?As:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zs(e,!1,!1),n=Math.log2(e)-js;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ws()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vs(),this._integrationMaterial=Hs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ps);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Fs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ns*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Us());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function zs(e,t,n){return new ks(e,{minFilter:We,generateMipmaps:t,type:Qe,colorSpace:on,depthBuffer:n})}function Bs(e,t,n){return new fo({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Vs(){return Bs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ns}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hs(){return Bs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ps}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Us(){return Bs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ms}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ws(){return Bs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gs(){return Bs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ks(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new ks(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Rs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Rs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function qs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Js(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Si:xi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ys(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Xs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Zs(e,t,n){let r=new WeakMap,i=new $n;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new nr(h,p,m,u);g.type=Ze,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Qs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var $s={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ec(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Fi;u.setAttribute(`position`,new Ci([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ci([0,2,0,0,2,0],2));let d=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ta(u,d),p=new Zo(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new tr(t,n,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ka(t,n),a===!0&&(l.format=ct,l.type=tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Hn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=$s[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var tc=new Qn,nc=new Ka(1,1),rc=new qa(1),ic=new nr,ac=new rr,oc=new Wa,sc=[],cc=[],lc=new Float32Array(16),uc=new Float32Array(9),dc=new Float32Array(4);function fc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sc[i];if(a===void 0&&(a=new Float32Array(i),sc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hc(e,t){let n=cc[t];n===void 0&&(n=new Int32Array(t),cc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2fv(this.addr,t),mc(n,t)}}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pc(n,t))return;e.uniform3fv(this.addr,t),mc(n,t)}}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4fv(this.addr,t),mc(n,t)}}function bc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;dc.set(r),e.uniformMatrix2fv(this.addr,!1,dc),mc(n,r)}}function xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;uc.set(r),e.uniformMatrix3fv(this.addr,!1,uc),mc(n,r)}}function Sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;lc.set(r),e.uniformMatrix4fv(this.addr,!1,lc),mc(n,r)}}function Cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2iv(this.addr,t),mc(n,t)}}function Tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pc(n,t))return;e.uniform3iv(this.addr,t),mc(n,t)}}function Ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4iv(this.addr,t),mc(n,t)}}function Dc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2uiv(this.addr,t),mc(n,t)}}function kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pc(n,t))return;e.uniform3uiv(this.addr,t),mc(n,t)}}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4uiv(this.addr,t),mc(n,t)}}function jc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?jc(nc):tc,n.setTexture2D(t||a,i)}function Nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ac,i)}function Pc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?jc(rc):oc,n.setTextureCube(t||a,i)}function Fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ic,i)}function Ic(e){switch(e){case 5126:return gc;case 35664:return _c;case 35665:return vc;case 35666:return yc;case 35674:return bc;case 35675:return xc;case 35676:return Sc;case 5124:case 35670:return Cc;case 35667:case 35671:return wc;case 35668:case 35672:return Tc;case 35669:case 35673:return Ec;case 5125:return Dc;case 36294:return Oc;case 36295:return kc;case 36296:return Ac;case 35678:case 36198:case 36298:case 36306:case 35682:return Mc;case 35679:case 36299:case 36307:return Nc;case 35680:case 36300:case 36308:case 36293:return Pc;case 36289:case 36303:case 36311:case 36292:return Fc}}function Lc(e,t){e.uniform1fv(this.addr,t)}function Rc(e,t){let n=fc(t,this.size,2);e.uniform2fv(this.addr,n)}function zc(e,t){let n=fc(t,this.size,3);e.uniform3fv(this.addr,n)}function Bc(e,t){let n=fc(t,this.size,4);e.uniform4fv(this.addr,n)}function Vc(e,t){let n=fc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hc(e,t){let n=fc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Uc(e,t){let n=fc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Wc(e,t){e.uniform1iv(this.addr,t)}function Gc(e,t){e.uniform2iv(this.addr,t)}function Kc(e,t){e.uniform3iv(this.addr,t)}function qc(e,t){e.uniform4iv(this.addr,t)}function Jc(e,t){e.uniform1uiv(this.addr,t)}function Yc(e,t){e.uniform2uiv(this.addr,t)}function Xc(e,t){e.uniform3uiv(this.addr,t)}function Zc(e,t){e.uniform4uiv(this.addr,t)}function Qc(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?jc(nc):tc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function $c(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ac,a[e])}function el(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?jc(rc):oc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tl(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ic,a[e])}function nl(e){switch(e){case 5126:return Lc;case 35664:return Rc;case 35665:return zc;case 35666:return Bc;case 35674:return Vc;case 35675:return Hc;case 35676:return Uc;case 5124:case 35670:return Wc;case 35667:case 35671:return Gc;case 35668:case 35672:return Kc;case 35669:case 35673:return qc;case 5125:return Jc;case 36294:return Yc;case 36295:return Xc;case 36296:return Zc;case 35678:case 36198:case 36298:case 36306:case 35682:return Qc;case 35679:case 36299:case 36307:return $c;case 35680:case 36300:case 36308:case 36293:return el;case 36289:case 36303:case 36311:case 36292:return tl}}var rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ic(t.type)}},il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nl(t.type)}},al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;function sl(e,t){e.seq.push(t),e.map[t.id]=t}function cl(e,t,n){let r=e.name,i=r.length;for(ol.lastIndex=0;;){let a=ol.exec(r),o=ol.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sl(n,l===void 0?new rl(s,e,t):new il(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new al(s),sl(n,e)),n=e}}}var ll=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ul(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dl=37297,fl=0;function pl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ml=new G;function hl(e){Hn._getMatrix(ml,Hn.workingColorSpace,e);let t=`mat3( ${ml.elements.map(e=>e.toFixed(4))} )`;switch(Hn.getTransfer(e)){case sn:return[t,`LinearTransferOETF`];case cn:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pl(e.getShaderSource(t),r)}return i}function _l(e,t){let n=hl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var vl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function yl(e,t){let n=vl[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var bl=new W;function xl(){return Hn.getLuminanceCoefficients(bl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bl.x.toFixed(4)}, ${bl.y.toFixed(4)}, ${bl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Sl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Tl).join(`
`)}function Cl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Tl(e){return e!==``}function El(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ol=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(e){return e.replace(Ol,Al)}function Al(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return kl(n)}var jl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(e){return e.replace(jl,Nl)}function Nl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Pl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Fl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Il(e){return Fl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ll={302:`ENVMAP_MODE_REFRACTION`};function Rl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ll[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var zl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Bl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:zl[e.combine]||`ENVMAP_BLENDING_NONE`}function Vl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Il(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Rl(n),d=Bl(n),f=Sl(n),p=Cl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tl).join(`
`),g.length>0&&(g+=`
`)):(h=[Pl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Tl).join(`
`),g=[Pl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:yl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,_l(`linearToOutputTexel`,n.outputColorSpace),xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Tl).join(`
`)),o=kl(o),o=El(o,n),o=Dl(o,n),s=kl(s),s=El(s,n),s=Dl(s,n),o=Ml(o),s=Ml(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ul(i,i.VERTEX_SHADER,v),x=ul(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gl(i,b,`vertex`),n=gl(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ll(i,m),w=wl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,dl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Hl=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wl(e),t.set(e,n)),n}},Wl=class{constructor(e){this.id=Hl++,this.code=e,this.usedTimes=0}};function Gl(e){return e===1030||e===37490||e===36285}function Kl(e,t,n,r,i,a){let o=new hr,s=new Ul,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=bs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,L=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,we=he&&!!i.sheenRoughnessMap,R=!!i.specularMap,Te=!!i.specularColorMap,z=!!i.specularIntensityMap,B=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Hn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?Ne.length-1:null,envMapSize:I?Ne[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&Gl(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:L,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:R,specularColorMap:Te,specularIntensityMap:z,transmission:ge,transmissionMap:B,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:R&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:B&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Hn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Hn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=bs[t];n=co.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Vl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ql(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Jl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Jl),r.length>1&&r.sort(t||Yl),i.length>1&&i.sort(t||Yl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Zl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Xl,e.set(t,[i])):n>=r.length?(i=new Xl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ql(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new zr};break;case`SpotLight`:n={position:new W,direction:new W,color:new zr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new zr,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new zr,groundColor:new zr};break;case`RectAreaLight`:n={color:new zr,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function $l(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var eu=0;function tu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nu(e){let t=new Ql,n=$l(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new ir,o=new ir;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(tu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=eu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ru(e){let t=new nu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function iu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ru(e),t.set(n,[a])):r>=i.length?(a=new ru(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var au=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ou=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,su=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],cu=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],lu=new ir,uu=new W,du=new W;function fu(e,t,n){let r=new Va,i=new U,a=new U,o=new $n,s=new ho,c=new go,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:au,fragmentShader:ou}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Fi;m.setAttribute(`position`,new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ta(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new tr(i.x,i.y,{format:dt,type:Qe,minFilter:He,magFilter:He,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ka(i.x,i.y,Ze),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=st,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ze,d.map.depthTexture.magFilter=ze}else l.isPointLight?(d.map=new ks(i.x),d.map.depthTexture=new qa(i.x,Xe)):(d.map=new tr(i.x,i.y),d.map.depthTexture=new Ka(i.x,i.y,Xe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=st,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=He,d.map.depthTexture.magFilter=He):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ze,d.map.depthTexture.magFilter=ze);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),uu.setFromMatrixPosition(l.matrixWorld),e.position.copy(uu),du.copy(e.position),du.add(su[t]),e.up.copy(cu[t]),e.lookAt(du),e.updateMatrixWorld(),n.makeTranslation(-uu.x,-uu.y,-uu.z),lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(i.x,i.y,{format:dt,type:Qe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pu(e,t){function n(){let t=!1,n=new $n,r=null,i=new $n(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new zr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,I={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new $n().fromArray(te),ie=new $n().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),se(e.CULL_FACE),me(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function L(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new zr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:L,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Ee,texStorage3D:De,texSubImage2D:R,texSubImage3D:Te,compressedTexSubImage2D:z,compressedTexSubImage3D:B,scissor:Me,viewport:Ne,reset:Ie}}function mu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):hn(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sn:Hn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),P(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function F(){ee=0}function I(){return ee}function te(e){ee=e}function ne(){let e=ee;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e}function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&z(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function oe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[Ie]:e.REPEAT,[Le]:e.CLAMP_TO_EDGE,[Re]:e.MIRRORED_REPEAT},le={[ze]:e.NEAREST,[Be]:e.NEAREST_MIPMAP_NEAREST,[Ve]:e.NEAREST_MIPMAP_LINEAR,[He]:e.LINEAR,[Ue]:e.LINEAR_MIPMAP_NEAREST,[We]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=re(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Hn.getPrimaries(Hn.workingColorSpace),r=o.colorSpace===``?null:Hn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=B(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ct,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&me(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=gs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=gs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Hn.getPrimaries(Hn.workingColorSpace),r=o.colorSpace===``?null:Hn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=B(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);de(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===ct,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,R(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=R(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)}function L(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=R(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)}function Se(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let Ce=[];function we(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function R(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function B(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Hn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=F,this.getTextureUnits=I,this.setTextureUnits=te,this.setTexture2D=ie,this.setTexture2DArray=ae,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=xe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te,this.dispose=j}function hu(e,t){function n(n,r=``){let i,a=Hn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_u=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fo({vertexShader:gu,fragmentShader:_u,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ta(new eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new vu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new Xo;T.viewport=new $n;let E=new Xo;E.viewport=new $n;let D=[T,E],O=new rs,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Pr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Pr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Pr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ct:st,a=_.stencil?tt:Xe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new tr(d.textureWidth,d.textureHeight,{format:ot,type:Ge,depthTexture:new Ka(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new tr(f.framebufferWidth,f.framebufferHeight,{format:ot,type:Ge,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=En*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null;function I(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Xo,o.layers.enable(n),o.viewport=new $n,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ja,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let te=new vs;te.setAnimationLoop(I),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},bu=new ir,xu=new G;xu.set(-1,0,0,0,1,0,0,0,1);function Su(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,so(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Cu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var wu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tu=null;function Eu(){return Tu===null&&(Tu=new Oa(wu,16,16,dt,Qe),Tu.name=`DFG_LUT`,Tu.minFilter=He,Tu.magFilter=He,Tu.wrapS=Le,Tu.wrapT=Le,Tu.generateMipmaps=!1,Tu.needsUpdate=!0),Tu}var Du=class{constructor(e={}){let{canvas:t=gn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ge}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pt,ft,ut]),g=new Set([Ge,Xe,Je,tt,$e,et]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=an;let j=0,M=0,N=null,P=-1,ee=null,F=new $n,I=new $n,te=null,ne=new zr(0),re=0,ie=t.width,ae=t.height,oe=1,se=null,ce=null,le=new $n(0,0,ie,ae),ue=new $n(0,0,ie,ae),de=!1,fe=new Va,pe=new Ua,me=!1,he=!1,ge=new ir,_e=new W,ve=new $n,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?oe:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,qe,!1),t.addEventListener(`webglcontextrestored`,Ye,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),L===null){let t=`webgl2`;if(L=Se(t,e),L===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ue()}catch(e){throw t.removeEventListener(`webglcontextlost`,qe,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),H(`WebGLRenderer: `+e.message),e}function Ue(){Ce=new qs(L),Ce.init(),Be=new hu(L,Ce),we=new Ds(L,Ce,e,Be),R=new pu(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new Xs(L),z=new ql,B=new mu(L,Ce,R,z,we,Be,Te),Ee=new Ks(T),De=new ys(L),Ve=new Ts(L,De),Oe=new Js(L,De,Te,Ve),ke=new Qs(L,Oe,De,Ve,Te),Le=new Zs(L,we,B),Pe=new Os(z),Ae=new Kl(T,Ee,Ce,we,Ve,Pe),je=new Su(T,z),Me=new Zl,Ne=new iu(Ce),Ie=new ws(T,Ee,R,ke,p,s),Fe=new fu(T,ke,we),He=new Cu(L,Te,we,R),Re=new Es(L,Ce,Te),ze=new Ys(L,Ce,Te),Te.programs=Ae.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=Me,T.shadowMap=Fe,T.state=R,T.info=Te}m!==1009&&(w=new ec(m,t.width,t.height,o,r,i));let Ke=new yu(T,L);this.xr=Ke,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){Ke.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*oe,ae*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(F.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(I.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,qe,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Ie.dispose(),Me.dispose(),Ne.dispose(),B.dispose(),z.dispose(),Ee.dispose(),ke.dispose(),Oe.dispose(),Ve.dispose(),He.dispose(),Ae.dispose(),Ke.dispose(),Ke.removeEventListener(`sessionstart`,ct),Ke.removeEventListener(`sessionend`,lt),dt.stop()};function qe(e){e.preventDefault(),vn(`WebGLRenderer: Context Lost.`),E=!0}function Ye(){vn(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ue(),Te.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function Ze(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nt(e){let t=e.target;t.removeEventListener(`dispose`,nt),rt(t)}function rt(e){it(e),z.remove(e)}function it(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ae.releaseProgram(e)}),e.isShaderMaterial&&Ae.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Oe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Re;if(c!==null&&(h=De.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?De.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function at(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&Pe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ne.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,me=Pe.init(this.clippingPlanes,he),me===!0&&Pe.setGlobalState(this.clippingPlanes,t),D!==null&&Fe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];at(o,n,t,e),r.add(o)}else at(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ot=null;function st(e){ot&&ot(e)}function ct(){dt.stop()}function lt(){dt.start()}let dt=new vs;dt.setAnimationLoop(st),typeof self<`u`&&dt.setContext(self),this.setAnimationLoop=function(e){ot=e,Ke.setAnimationLoop(e),e===null?dt.stop():dt.start()},Ke.addEventListener(`sessionstart`,ct),Ke.addEventListener(`sessionend`,lt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ke.enabled===!0&&Ke.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(t),t=Ke.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ne.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,fn,t.reversedDepth),he=this.localClippingEnabled,me=Pe.init(this.clippingPlanes,he),b=Me.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ke.enabled===!0&&Ke.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,T.sortObjects)}mt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),be=Ke.enabled===!1||Ke.isPresenting===!1||Ke.hasDepthSensing()===!1,be&&Ie.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&Pe.beginShadows();let i=x.state.shadowsArray;if(Fe.render(i,e,t),me===!0&&Pe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];gt(n,r,e,a)}be&&Ie.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(b,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),be&&Ie.render(e),ht(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ve.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&Pe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ke.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&Pe.setGlobalState(T.clippingPlanes,n),r&&R.viewport(F.copy(r)),i.length>0&&_t(i,t,n),a.length>0&&_t(a,t,n),o.length>0&&_t(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?Qe:Ge,minFilter:We,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Hn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),re=T.getClearAlpha(),re<1&&T.setClearColor(16777215,.5),T.clear(),be&&Ie.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&Pe.setGlobalState(T.clippingPlanes,r),_t(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function _t(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vt(o,t,n,s,l,c)}}function vt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function yt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bt(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ae.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ae.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ct(e,s),d}else s.uniforms=Ae.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ae.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Pe.uniform),Ct(e,s),r.needsLights=Et(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function St(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ll.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ct(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wt(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Hn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==ee)){let t=e===ee&&r.id===P;Pe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Pe.numPlanes||v.numIntersection!==Pe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?xt(r,t,i,s,h):bt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Le.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Eu()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Tt(j,k),a&&r.fog===!0&&je.refreshFogUniforms(j,a),je.refreshMaterialUniforms(j,r,oe,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}ll.upload(L,St(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ll.upload(L,St(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,w),He.bind(n,w)}}return w}function Tt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Et(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest,R.viewport(F),R.scissor(I),R.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest}else F.copy(le).multiplyScalar(oe).floor(),I.copy(ue).multiplyScalar(oe).floor(),te=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(F),R.scissor(I),R.setScissorTest(te),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Dt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Dt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),a)}finally{let e=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Dt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Be.convert(l),Be.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xn(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Hn._getUnpackColorSpace()}};function Ou(e,t,n,r,i,a,o,s){e.tone({type:`sawtooth`,f0:r,f1:i,at:t,dur:n,vol:a*.5,attack:.01}),e.noise({at:t,dur:n,vol:a*.5,filter:`bandpass`,f0:o,q:6,attack:.01}),e.noise({at:t,dur:n,vol:a*.35,filter:`bandpass`,f0:s,q:8,attack:.01})}var ku={step:e=>e.noise({dur:.04,vol:.25,filter:`bandpass`,f0:1800,f1:900,q:1.2}),jump:e=>e.tone({type:`triangle`,f0:260,f1:640,dur:.15,vol:.5,vib:40,vibRate:28}),land:e=>{e.tone({type:`sine`,f0:140,f1:55,dur:.12,vol:.55}),e.noise({dur:.06,vol:.2,filter:`lowpass`,f0:600})},gulp:e=>{e.tone({type:`square`,f0:620,f1:380,dur:.08,vol:.4,vib:30,vibRate:40}),e.tone({type:`square`,f0:420,f1:190,at:.1,dur:.1,vol:.45,vib:30,vibRate:40}),e.tone({type:`sine`,f0:210,f1:95,at:.1,dur:.1,vol:.4})},scramble:e=>{for(let t=0;t<9;t++)e.noise({at:t*.04,dur:.025,vol:.28,filter:`bandpass`,f0:t%2?2400:1500,q:1.5})},slideWhistle:e=>e.tone({type:`sine`,f0:1900,f1:280,dur:.7,vol:.45,vib:45,vibRate:7,attack:.03}),crack:e=>{e.noise({dur:.12,vol:.55,filter:`bandpass`,f0:3200,f1:1200,q:2.5}),e.noise({at:.05,dur:.08,vol:.4,filter:`highpass`,f0:4500})},plink:e=>{e.tone({type:`sine`,f0:2400,dur:.3,vol:.4}),e.tone({type:`sine`,f0:2400*2.76,dur:.18,vol:.2})},chirp:e=>{e.tone({type:`sine`,f0:2600,f1:3600,dur:.07,vol:.35}),e.tone({type:`sine`,f0:3200,f1:2400,at:.09,dur:.08,vol:.35})},flap:e=>{for(let t=0;t<4;t++)e.noise({at:t*.07,dur:.06,vol:.3,filter:`lowpass`,f0:900,f1:300,q:.7})},whistleRaise:e=>e.tone({type:`sine`,f0:700,f1:1500,dur:.14,vol:.3,attack:.04}),whistle:e=>{e.tone({type:`sine`,f0:2500,dur:.5,vol:.4,vib:300,vibRate:45}),e.noise({dur:.5,vol:.12,filter:`bandpass`,f0:2500,q:10})},signRaise:e=>{for(let t=0;t<5;t++)e.noise({at:t*.045,dur:.05,vol:.22+t%2*.1,filter:`highpass`,f0:3e3+t*400})},rattle:e=>{for(let t=0;t<8;t++)e.tone({type:`square`,f0:90+t%2*30,dur:.03,at:t*.05,vol:.28}),e.noise({at:t*.05,dur:.03,vol:.2,filter:`bandpass`,f0:2e3,q:3})},smash:e=>{e.noise({dur:.35,vol:.6,filter:`lowpass`,f0:5e3,f1:400,q:.8}),e.tone({type:`sine`,f0:120,f1:40,dur:.25,vol:.7})},splat:e=>{e.noise({dur:.25,vol:.55,filter:`bandpass`,f0:700,f1:250,q:1.5}),e.tone({type:`sine`,f0:100,f1:45,at:.04,dur:.2,vol:.7})},splash:e=>{e.noise({dur:.45,vol:.45,filter:`bandpass`,f0:600,f1:3e3,q:.9,attack:.05}),e.tone({type:`sine`,f0:500,f1:900,at:.05,dur:.1,vol:.2})},reel:e=>{let t=[523.25,659.25,783.99,1046.5];for(let n=0;n<4;n++)e.tone({type:`triangle`,f0:t[n],at:n*.06,dur:.12,vol:.35})},checkpoint:e=>{e.tone({type:`sine`,f0:880,dur:.18,vol:.4}),e.tone({type:`sine`,f0:1318.5,at:.12,dur:.3,vol:.4})},exit:e=>{let t=[523.25,659.25,783.99,1046.5,1318.5];for(let n=0;n<5;n++){let r=n===4;e.tone({type:`square`,f0:t[n],at:n*.11,dur:r?.5:.14,vol:.28}),e.tone({type:`triangle`,f0:t[n]/2,at:n*.11,dur:r?.5:.14,vol:.3})}},bark:e=>{Ou(e,0,.09,260,170,.8,600,1100),Ou(e,.14,.1,240,150,.9,600,1100),e.noise({dur:.04,vol:.3,filter:`highpass`,f0:2500}),e.noise({at:.14,dur:.04,vol:.3,filter:`highpass`,f0:2500})},skid:e=>e.noise({dur:.2,vol:.4,filter:`bandpass`,f0:2800,f1:1400,q:4,attack:.02}),respawn:e=>{e.tone({type:`sine`,f0:300,f1:900,dur:.08,vol:.45}),e.noise({at:.06,dur:.05,vol:.3,filter:`highpass`,f0:3500})},skree:e=>{e.tone({type:`sawtooth`,f0:2100,f1:1300,dur:.32,vol:.32,vib:160,vibRate:34}),e.noise({dur:.3,vol:.22,filter:`bandpass`,f0:2600,f1:1600,q:3})},toss:e=>e.noise({dur:.16,vol:.32,filter:`bandpass`,f0:700,f1:2400,q:1.4,attack:.02})};Object.keys(ku);var Au={[b.NONE]:null,[b.STEP]:`step`,[b.JUMP]:`jump`,[b.LAND]:`land`,[b.UNAWARE_START]:null,[b.NOTICE]:`gulp`,[b.SCRAMBLE_SAVE]:`scramble`,[b.FALL_START]:`slideWhistle`,[b.REGROUND]:null,[b.DEATH]:`splat`,[b.RESPAWN]:`respawn`,[b.REEL]:`reel`,[b.CHECKPOINT]:`checkpoint`,[b.EXIT]:`exit`,[b.PEBBLE_DROP]:`crack`,[b.PLINK]:`plink`,[b.BIRD_TAKEOFF]:`chirp`,[b.BIRD_LAND]:`flap`,[b.BIRD_MISS]:null,[b.BARK]:`bark`,[b.DOG_SKID]:`skid`,[b.WHISTLE_RAISE]:`whistleRaise`,[b.WHISTLE]:`whistle`,[b.SIGN_RAISE]:`signRaise`,[b.SIGN_SHOW]:null,[b.SMASH]:`smash`,[b.SPLASH]:`splash`,[b.LADDER]:null,[b.BUMP]:null,[b.WAKE]:`bark`,[b.DARK]:`rattle`,[b.SEESAW_FLIP]:`land`,[b.SEESAW_LAUNCH]:`jump`,[b.INSPECTOR_GULP]:`gulp`,[b.INSPECTOR_FALL]:`slideWhistle`,[b.BIRD_PERCH]:`flap`,[b.GHOST_CLIMB]:`step`,[b.BONE_THROW]:`toss`,[b.BONE_LAND]:`land`,[b.FETCH]:`bark`,[b.ROD_GRAB]:`reel`,[b.DIP]:`plink`,[b.VULTURE_WAKE]:`skree`,[b.VULTURE_GRAB]:`flap`,[b.VULTURE_DROP]:`flap`,[b.BONE_PICKUP]:`reel`,[b.ROD_PLANT]:`land`};function ju(e){return Au[e]??null}var Mu=.7;function Nu(e){let t=null,n=null,r=null,i=!1,a=!1,o=[],s=()=>i||a;function c(){n&&t&&n.gain.setTargetAtTime(s()?0:Mu,t.currentTime,.01)}function l(){if(e)return e();let t=typeof AudioContext<`u`?AudioContext:globalThis.webkitAudioContext;return t?new t:null}function u(){if(!t){try{t=l()}catch{t=null}if(!t)return;n=t.createGain();let e=t.createDynamicsCompressor();n.connect(e),e.connect(t.destination);let i=Math.floor(t.sampleRate);r=t.createBuffer(1,i,t.sampleRate);let a=r.getChannelData(0),o=2654435769;for(let e=0;e<i;e++){o=o+1831565813|0;let t=Math.imul(o^o>>>15,1|o);t=t+Math.imul(t^t>>>7,61|t)^t,a[e]=((t^t>>>14)>>>0)/4294967296*2-1}c()}t.state===`suspended`&&t.resume()}function d(e,i={}){if(!t||!n||!r||s())return;let a=ku[e];if(!a)return;let c=t,l=[],u=c.currentTime+.005,d=i.rate??1,f=c.createGain();f.gain.value=i.volume??1;let p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,i.pan??0)),f.connect(p),p.connect(n);let m=u;a({rate:d,tone(e){let t=u+(e.at??0),n=t+e.dur,r=c.createOscillator();r.type=e.type??`sine`,r.frequency.setValueAtTime(e.f0*d,t),e.f1!==void 0&&r.frequency.exponentialRampToValueAtTime(Math.max(1,e.f1*d),n);let i=c.createGain(),a=e.attack??.005;if(i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(e.vol,t+a),i.gain.exponentialRampToValueAtTime(1e-4,n),r.connect(i),i.connect(f),e.vib){let i=c.createOscillator();i.frequency.value=e.vibRate??6;let a=c.createGain();a.gain.value=e.vib*d,i.connect(a),a.connect(r.frequency),i.start(t),i.stop(n+.02),l.push(i)}r.start(t),r.stop(n+.02),l.push(r),m=Math.max(m,n+.02)},noise(e){let t=u+(e.at??0),n=t+e.dur,i=c.createBufferSource();i.buffer=r,i.loop=!0;let a=c.createBiquadFilter();a.type=e.filter,a.Q.value=e.q??1,a.frequency.setValueAtTime(e.f0*d,t),e.f1!==void 0&&a.frequency.exponentialRampToValueAtTime(Math.max(1,e.f1*d),n);let o=c.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e.vol,t+(e.attack??.003)),o.gain.exponentialRampToValueAtTime(1e-4,n),i.connect(a),a.connect(o),o.connect(f),i.start(t,Math.random()*.5),i.stop(n+.02),l.push(i),m=Math.max(m,n+.02)}});let h={end:m,stop(){for(let e of l)try{e.stop()}catch{}f.disconnect()}},g=c.currentTime;for(o=o.filter(e=>e.end>g),o.push(h);o.length>24;)o.shift()?.stop()}return{unlock:u,play:d,setMuted(e){i=e,c()},setHostMuted(e){a=e,c()},isMuted:s}}function Pu(){let e=[];for(let t=0;t<256;t++)e.push({seq:-1,tick:-1,type:b.NONE,actor:-1,x:.5,y:.5,cause:0,telegraphTick:-1,a:.5,b:.5});return e}function Fu(e,t,n){let r=e.nextSeq,i=e.events[r&255];return i.seq=r,i.tick=e.tick,i.type=t,i.actor=n,i.x=0,i.y=0,i.cause=0,i.telegraphTick=-1,i.a=0,i.b=0,e.nextSeq=r+1,i}function Iu(e,t,n,r,i,a,o,s,c){let l=Fu(e,t,n);l.x=r,l.y=i,l.cause=a,l.telegraphTick=o,l.a=s,l.b=c}function Lu(e,t){let n=e.level,r=e.carve,i=A.dx>0?1:-1,a=Math.floor((t.y+D)*10)|0,o=Math.ceil((t.y+t.h-D)*10)|0,s=Math.max(0,Math.floor(a/10))|0,c=Math.min(n.rows-1,Math.floor((o-1)/10))|0;for(let e=A.tx;e>=0&&e<n.cols;e+=i){let t=!1;for(let i=s;i<=c;i++){let s=n.plasterSlot[i*n.cols+e];if(s<0)continue;t=!0;let c=i*10,l=Math.max(0,a-c)|0,u=Math.min(10,o-c)|0,d=s*100;r.fill(1,d+l*10,d+u*10)}if(!t)break}e.carveVersion++}function Ru(e,t){let n=e.level,r=e.params,i=A.dx,o=t.x,c=Math.abs(t.vx),l=t.kind===s.PLAYER&&c>0&&c>=r.smashFrac*t.maxSpeed;if(t.smashTicks=l?Math.min(t.smashTicks+1,r.smashSustainTicks+1):0,!ie(n,t,e.carve))return!1;let u=A.tile===a.PLASTER&&l&&t.smashTicks>=r.smashSustainTicks;if(t.smashTicks=0,!u)return!0;Lu(e,t);let d=i-(t.x-o),f=1-r.smashSpeedCost;t.vx*=f;let p=Fu(e,b.SMASH,t.id),m=i>0?1:-1;return p.x=t.x+m*t.w*.5,p.y=t.y,p.a=t.pose,p.b=Math.abs(t.vx),A.dx=d*f,ie(n,t,e.carve)}function zu(e,t){let n=e.birds;for(let e=0;e<n.length;e++){let r=n[e];if(r.mode===p.LANDED&&r.targetId===t.id)return!0}return!1}function Bu(e,t){let n=e.params.gulpBeatTicks;return zu(e,t)?n*2:n}var Vu=.25,Hu=60;function Uu(e){e.vx=0,e.vy=0,e.grounded=!1,e.doubtTicks=0,e.releaseTicks=0,e.gulpTicks=0,e.coyoteTicks=0,e.jumpBufferTicks=0,e.upBufferTicks=0,e.jumpCutArmed=!1,e.smashTicks=0,e.pendingCause=u.NONE,e.mountId=-1,ff(e)}function Wu(e,t){if(t.carriedBy===-1)return!1;let n=e.vultures[t.carriedBy];return t.x=n.x,t.y=n.y-Vu-t.h,t.vx=(t.x-t.px)*Hu,t.vy=(t.y-t.py)*Hu,t.vx>0?t.facing=1:t.vx<0&&(t.facing=-1),!0}function Gu(e,t,n){t.mode!==l.DEAD&&t.mode!==l.GONE&&(t.carriedBy=n,Uu(t),sf(e,t,l.AIR))}function Ku(e,t,n,r){t.mode!==l.DEAD&&t.mode!==l.GONE&&(t.carriedBy=-1,t.x=n,t.y=r,t.beliefY=r,t.leftGroundTick=e.tick,t.leftByJump=!0,Uu(t),sf(e,t,l.AIR))}function qu(e){return e.darkTicks>0}function Ju(e,t){return e.darkTicks>0&&t.mode===l.UNAWARE}function Yu(e,t,n){let r=e.cords[t];r.pulledTick=e.tick,e.darkTicks=240;let i=Fu(e,b.DARK,n);i.x=r.x,i.y=r.y,i.a=1,i.b=t}function Xu(e){if(e.darkTicks<=0||(e.darkTicks--,e.darkTicks!==0))return;let t=e.cords,n=-1,r=-1;for(let e=0;e<t.length;e++)t[e].pulledTick>r&&(r=t[e].pulledTick,n=e);let i=Fu(e,b.DARK,-1);n!==-1&&(i.x=t[n].x,i.y=t[n].y),i.a=0,i.b=n}var Zu=.1;function Qu(e,t){return t.kind===s.DOG&&t.aiState===f.SLEEP&&e.level.dogs[t.id-1].walk}function $u(e,t){if(!e.level.dogs[t.id-1].walk||(t.maxSpeed=e.params.dogPatrolSpeed,t.patrolMaxX-t.patrolMinX<2*Zu))return 0;let n=t.aiDir;return t.x>=t.patrolMaxX?n=-1:t.x<=t.patrolMinX&&(n=1),t.aiDir=n,sd(n)}function ed(e,t){return Qu(e,t)}var td=.15,nd=.05,rd=.1,id=4,ad={x:.5,y:.5,w:.02,h:.5};function od(e,t,n){t.aiState!==n&&(t.aiState=n,t.aiStateTick=e.tick)}function sd(e){return e>0?2:+(e<0)}function cd(e,t,n,r){return ld(e,t,n,r)}function ld(e,t,n,r){if(qu(e))return!1;let i=n.x-t.x;if(i>t.sight||-i>t.sight||r&&i*t.facing<=0)return!1;let a=n.y-t.y,o=e.params.dogSightHeight;return a>o||-a>o?!1:xe(e.level,t,n,e.carve)}function ud(e,t,n){let r=e.level;return ad.x=t.x+n*(t.w*.5+td),ad.y=t.y,ad.h=t.h,!fe(r,ad,e.carve)&&(A.yMin=t.y,A.yMax=t.y,de(r,ad,e.carve))}function dd(e,t,n){if(t.mode!==l.GROUND||t.vx===0)return;let r=t.vx>0?1:-1;n!==r&&!ud(e,t,r)&&(t.vx=0)}function fd(e,t){if(t.maxSpeed=e.params.dogPatrolSpeed,t.mode!==l.GROUND)return 0;let n=t.aiDir;if(t.patrolMaxX-t.patrolMinX<2*rd){let e=t.homeX-t.x;if(e>rd)n=1;else if(e<-.1)n=-1;else return t.aiDir=t.homeFacing,t.facing=t.homeFacing,0}else t.x>=t.patrolMaxX?n=-1:t.x<=t.patrolMinX&&(n=1);if(!ud(e,t,n)){if(t.x>=t.patrolMinX-rd&&t.x<=t.patrolMaxX+rd&&ud(e,t,-n))n=-n;else return t.aiDir=n,t.facing=n,0}return t.aiDir=n,sd(n)}function pd(e){switch(e.type){case b.STEP:return e.a===0;case b.LAND:return e.b===0;case b.NOTICE:case b.PLINK:case b.WHISTLE:case b.BARK:case b.BUMP:return!0;default:return!1}}function md(e,t){let n=e.nextSeq,r=t.hearSeq;if(t.hearSeq=n,r===-1||r>n)return!1;r<n-256&&(r=n-256);let i=e.level.dogs[t.id-1].hear,a=i*i,o=t.x,s=t.y+t.h*.5;for(;r<n;r++){let n=e.events[r&255];if(n.actor===t.id||!pd(n))continue;let i=n.x-o,c=n.y-s;if(i*i+c*c>a)continue;let l=n.x,u=n.y,d=n.type,f=Fu(e,b.WAKE,t.id);return f.x=l,f.y=u,f.b=d,t.hearSeq=-1,!0}return!1}function hd(e,t){let n=t.mode;if(n===l.DEAD||n===l.GONE||t.aiState===f.NONE)return;if(t.prevIntent=t.intent,n===l.GULP||n===l.FALL){t.intent=0;return}if(t.aiState===f.SLEEP){if(t.intent=0,!md(e,t)){t.intent=$u(e,t);return}od(e,t,f.PATROL),t.aiDir=t.facing,t.aiTimer=-18,t.targetId=-1;return}if(kd(e,t))return;let r=e.params,i=e.creatures[0],a=i.mode!==l.DEAD&&i.mode!==l.GONE;if(t.aiState===f.PATROL){let n=!1;if(t.aiTimer<0){if(t.aiTimer++,t.aiTimer<0){t.maxSpeed=r.dogPatrolSpeed,t.intent=0;return}n=!0}if(!a||!cd(e,t,i,!n)){t.intent=fd(e,t);return}od(e,t,f.CHASE),t.targetId=0,t.aiTimer=0;let o=Fu(e,b.BARK,t.id);o.x=t.x,o.y=t.y,o.a=0}let o=a&&cd(e,t,i,!1);if(o)t.aiTimer=0;else if(t.aiTimer++,t.aiTimer>=r.dogGiveUpTicks){od(e,t,f.PATROL),t.targetId=-1,t.intent=fd(e,t);return}let s=i.x-t.x,c=s>nd?1:s<-.05?-1:0,u=i.vx<0?-i.vx:i.vx;if(o&&u>=r.dogStopSpeed){od(e,t,f.CHASE),t.maxSpeed=r.dogMax,t.intent=sd(c),dd(e,t,c);return}let d=n===l.GROUND;if(t.aiState===f.CHASE){od(e,t,f.SKID);let n=t.vx<0?-t.vx:t.vx;if(d&&n>id){let r=Fu(e,b.DOG_SKID,t.id);r.x=t.x,r.y=t.y,r.a=n}}else t.aiState===f.CREEP?o&&d||od(e,t,f.SKID):o&&d&&e.tick-t.aiStateTick>=r.dogCreepDelayTicks&&od(e,t,f.CREEP);t.aiState===f.CREEP?(t.maxSpeed=r.dogPatrolSpeed,t.intent=sd(c)):(t.intent=0,dd(e,t,0))}var gd=.6,_d=.25,vd=.6,yd=.1,bd=.5,xd={x:.5,y:.5,w:gd,h:_d};function Sd(e){return e.mode!==l.DEAD&&e.mode!==l.GONE}function Cd(e,t){od(e,t,f.PATROL),t.fixIndex=-1,t.targetId=-1,t.aiTimer=0,t.aiDir=t.facing}function wd(e,t,n,r,i){od(e,t,n),t.fixIndex=r,t.targetId=-1,t.aiTimer=0;let a=Fu(e,b.FETCH,t.id);a.x=xd.x,a.y=xd.y,a.a=r,a.b=i}function Td(e,t){let n=xd.x-t.x;if(xd.y+.25<t.y-1e-6){let e=t.w*.5;return t.intent=t.mode===l.UNAWARE?sd(t.facing)|8:sd(n>e?1:n<-e?-1:t.facing),!1}let r=n<0?-n:n,i=t.vx<0?-t.vx:t.vx;return r<=(i>bd?i*i/(2*e.params.groundDecel)+yd:vd)?(t.intent=0,!0):(t.intent=sd(n>0?1:-1),!1)}function Ed(e,t){let n=e.bones[t.fixIndex];if(n.mode===_.REST)return!1;let r=e.params;t.maxSpeed=r.dogMax,xd.x=n.x,xd.y=n.y;let i=Td(e,t);return t.mode!==l.GROUND||n.mode===_.FLYING?(t.aiTimer=0,!0):i?(t.aiTimer++,t.aiTimer<45):(t.aiTimer=0,e.tick-t.aiStateTick<r.dogGiveUpTicks)}function Dd(e,t){let n=e.rods[t];xd.x=n.boneX,xd.y=n.boneY}function Od(e,t){let n=e.rods[t.fixIndex];if(n.mode!==v.HELD||n.holderId===-1||!Sd(e.creatures[n.holderId]))return!1;if(Dd(e,t.fixIndex),ld(e,t,xd,!1))t.aiTimer=0;else if(++t.aiTimer>=e.params.dogGiveUpTicks)return!1;return t.maxSpeed=5,Td(e,t),!0}function kd(e,t){let n=e.bones,r=e.rods;if(n.length===0&&r.length===0)return!1;let i=t.aiState;if(i===f.FETCH)return Ed(e,t)?!0:(Cd(e,t),!1);if(i===f.FOLLOW)return Od(e,t)?!0:(Cd(e,t),!1);if(i===f.PATROL&&t.aiTimer<0)return!1;for(let r=0;r<n.length;r++){let i=n[r];if(i.mode===_.FLYING&&(xd.x=i.x,xd.y=i.y,ld(e,t,xd,!0)))return wd(e,t,f.FETCH,r,0),Ed(e,t),!0}for(let n=0;n<r.length;n++){let i=r[n];if(i.mode===v.HELD&&i.holderId!==-1&&i.holderId!==t.id&&Sd(e.creatures[i.holderId])&&(Dd(e,n),ld(e,t,xd,!0)))return wd(e,t,f.FOLLOW,n,1),Od(e,t),!0}return!1}function Ad(e,t){return t.fixIndex===-1||t.kind!==s.DOG?!1:t.aiState===f.FETCH?e.bones[t.fixIndex].y+_d>=t.y-D:t.aiState===f.FOLLOW&&e.rods[t.fixIndex].boneY+_d>=t.y-D}function jd(e,t,n){let r=Fu(e,b.GHOST_CLIMB,t.id);r.x=t.x,r.y=t.y,r.a=+!!n,r.b=n?0:t.leapDir}function Md(e,t){return t.vy<=0||!(t.intent&32)?!1:(t.ghostClimb=!0,t.ghostX=(Math.floor(t.x)|0)+.5,t.ghostBaseY=Math.floor(t.y+D)|0,t.ghostTopY=t.y,t.beliefY=t.y,t.grounded=!0,t.vx=0,t.doubtTicks=0,t.releaseTicks=0,t.coyoteTicks=0,t.jumpBufferTicks=0,t.jumpCutArmed=!1,sf(e,t,l.UNAWARE),jd(e,t,!0),!0)}function Nd(e,t){if(!t.ghostClimb)return!1;let r=e.params,i=t.intent,a=i&~t.prevIntent;t.jumpBufferTicks=0,t.upBufferTicks=0,Ju(e,t)||t.doubtTicks++;let o=!!(a&1),s=!!(a&2);if(a&4)return Pd(e,t,o===s?t.facing:s?1:-1),!0;if(o||s||i&8)return Tf(e,t,u.LOOK_DOWN),!0;let c=!!(i&32);if(c)t.releaseTicks=0;else{if(t.vy=0,t.y-t.ghostBaseY<=r.stepTolerance)return Fd(e,t),!0;if(t.releaseTicks++,t.releaseTicks>r.releaseGraceTicks)return Tf(e,t,u.LOOK_DOWN),!0}return t.doubtTicks>=mf(r,t)?(Tf(e,t,u.DOUBT),!0):!c||(t.vx=0,t.vy=r.ladderSpeed,A.dy=r.ladderSpeed*n,le(e.level,t,e.carve)?(Tf(e,t,u.BUMP_SOLID),!0):(t.beliefY=t.y,t.ghostTopY=t.y,!0))}function Pd(e,t,n){t.ghostClimb=!1,t.leapDir=n,t.facing=n,t.beliefY=t.y,t.releaseTicks=0,t.vx=n*e.params.runMax,yf(e,t,!0),jd(e,t,!1),Pf(e,t,n)}function Fd(e,t){t.y=t.ghostBaseY,j.tx=Math.floor(t.ghostX)|0,j.ty=(Math.floor(t.ghostBaseY)|0)-1,j.kind=o.WOOD,bf(e,t)}var Id=1.5,Ld=.6,Rd=1.5,zd=.45,Bd=1.6,Vd=.35,Hd=11,Ud={x:.5,y:.5,w:.5,h:.5};function Wd(e,t){let n=e.bones;for(let e=0;e<n.length;e++)if(n[e].mode===_.CARRIED&&n[e].holderId===t.id)return!0;return!1}function Gd(e,t,n){let r=e.rods[n];if(t.rod!==-1||r.mode!==v.STUCK||Wd(e,t))return!1;r.mode=v.HELD,r.holderId=t.id,r.dipped=!1,t.rod=n;let i=Fu(e,b.ROD_GRAB,t.id);return i.x=r.homeX,i.y=r.homeY,i.a=n,!0}function Kd(e,t){let n=e.rods[t];n.boneX=n.homeX+zd,n.boneY=n.homeY+Bd-Vd-_d,n.pboneX=n.boneX,n.pboneY=n.boneY}function qd(e,t){if(t.rod===-1||t.mode!==l.GROUND||t.mountId!==-1||t.carriedBy!==-1)return!1;let n=t.rod,r=e.rods[n];if(r.mode!==v.HELD)return!1;r.mode=v.STUCK,r.holderId=-1,r.homeX=Math.floor(t.x)+.5,r.homeY=Math.floor(t.y+D),r.settling=!0,r.dipped=!1,t.rod=-1,Kd(e,n);let i=Fu(e,b.ROD_PLANT,t.id);return i.x=r.homeX,i.y=r.homeY,i.a=n,!0}function Jd(e,t,n){if(t.mountId=-1,e.rods.length===0)return n;let r=e.creatures,i=e.level.dogs.length,a=t.w*.5,s=t.x-a,c=t.x+a,u=A.yMin-D,d=A.yMax+D,p=-1,m=0;for(let a=1;a<=i;a++){let i=r[a];if(i===t||i.aiState!==f.FOLLOW||i.mode!==l.GROUND&&i.mode!==l.UNAWARE)continue;let o=i.w*.5;if(c<=i.x-o+1e-6||s>=i.x+o-1e-6)continue;let h=i.y+i.h;h<u||h>d||n&&h<=A.top||p!==-1&&h<=m||h>t.y+1e-6&&(Ud.x=t.x,Ud.y=h,Ud.w=t.w,Ud.h=t.h,fe(e.level,Ud,e.carve))||(p=a,m=h)}return p===-1?n:(A.top=m,j.tx=Math.floor(t.x)|0,j.ty=(Math.floor(m+D)|0)-1,j.kind=o.WOOD,t.mountId=p,!0)}function Yd(e,t){if(t.mountId===-1||t.mode!==l.GROUND||!t.grounded)return;let n=e.creatures[t.mountId];A.dx=n.x-n.px,A.stepUp=0,A.dx!==0&&ie(e.level,t,e.carve),A.dy=n.y-n.py,A.dy!==0&&le(e.level,t,e.carve)}function Xd(e,t){let n=t.mountId!==-1&&t.mode===l.GROUND,r=!1;if(n){t.vx=0;let e=t.intent,n=!!(e&1),i=!!(e&2);n!==i&&(t.facing=i?1:-1),r=!!(e&8),t.intent=e&~Hd,t.prevIntent&=~Hd}if(t.rod===-1)return;let i=e.rods[t.rod];if(!n&&!t.grounded&&i.dipped&&(r=!!(t.intent&8)),r&&!i.dipped){let n=Fu(e,b.DIP,t.id);n.x=t.x+t.facing*Id,n.y=t.y-Rd,n.a=t.rod}i.dipped=r}var Zd={x:.5,y:.5,w:.5,h:.5};function Qd(e,t,n){return n<=t.y+1e-6||(Zd.x=t.x,Zd.y=n,Zd.w=t.w,Zd.h=t.h,!fe(e.level,Zd,e.carve))}function $d(e){let t=e.mode;return t===l.AIR||t===l.FALL||t===l.GULP||t===l.UNAWARE&&!e.grounded}function ef(e,t,n){let r=e.seesaws;if(r.length===0)return n;let i=t.w*.5,a=t.x-i+D,s=t.x+i-D,c=A.yMin-D,l=A.yMax+D,u=n,d=-1,f=!1;for(let n=0;n<r.length;n++){let i=r[n];if(s<=i.x0||a>=i.x1)continue;let o=a<i.pivotX,p=s>i.pivotX,m=i.low<0,h=i.lowY+1;(m?p:o)&&h>=c&&h<=l&&(!u||h>A.top)&&Qd(e,t,h)&&(u=!0,A.top=h,d=n,f=!0);let g=i.lowY;(m?o:p)&&g>=c&&g<=l&&(!u||g>A.top)&&Qd(e,t,g)&&(u=!0,A.top=g,d=n,f=!1)}if(d===-1)return u;if(j.tx=Math.floor(t.x)|0,j.ty=(Math.floor(A.top+D)|0)-1,j.kind=o.WOOD,f&&$d(t)){let e=r[d];e.landedId===-1&&(e.landedId=t.id)}return!0}var tf=3,nf=3,rf=36;function af(e,t){return{id:e,kind:t,x:.5,y:.5,px:.5,py:.5,vx:.5,vy:.5,w:.5,h:.5,facing:1,pose:c.RUN,mode:l.GROUND,modeTick:0,grounded:!0,maxSpeed:.5,supportTx:0,supportTy:0,supportKind:o.NONE,leftGroundTick:-1,leftByJump:!1,intent:0,prevIntent:0,beliefY:.5,doubtTicks:0,releaseTicks:0,gulpTicks:.5,coyoteTicks:.5,jumpBufferTicks:.5,upBufferTicks:.5,jumpCutArmed:!1,noticeCause:u.NONE,noticeTick:-1,hearSeq:-1,telegraphTick:-1,pendingCause:u.NONE,pendingTelegraphTick:-1,pendingX:.5,pendingY:.5,deathCause:d.NONE,smashTicks:0,stride:.5,homeX:.5,homeY:.5,homeFacing:1,aiState:f.NONE,aiStateTick:0,aiTimer:0,aiDir:1,targetId:-1,patrolMinX:.5,patrolMaxX:.5,sight:.5,ghostClimb:!1,ghostX:.5,ghostBaseY:.5,ghostTopY:.5,leapDir:0,rod:-1,mountId:-1,carriedBy:-1,fixIndex:-1}}function of(e,t,n){t.pose=n,t.kind===s.DOG?(t.w=e.dogW,t.h=e.dogH):n===c.TUCK?(t.w=e.playerW,t.h=e.tuckH):n===c.SPREAD?(t.w=e.spreadW,t.h=e.spreadH):(t.w=e.playerW,t.h=e.playerH)}function sf(e,t,n){t.mode!==n&&(t.mode=n,t.modeTick=e.tick)}function cf(e,t,n,r,i){let a=e.params;t.x=n,t.y=r,t.px=n,t.py=r,t.vx=0,t.vy=0,t.facing=i,of(a,t,c.RUN),t.mode=l.GROUND,t.modeTick=e.tick,t.grounded=!0,t.maxSpeed=t.kind===s.DOG?a.dogPatrolSpeed:a.runMax,t.leftGroundTick=-1,t.leftByJump=!1,t.intent=0,t.prevIntent=0,t.beliefY=r,t.doubtTicks=0,t.releaseTicks=0,t.gulpTicks=0,t.coyoteTicks=0,t.jumpBufferTicks=0,t.upBufferTicks=0,t.jumpCutArmed=!1,t.noticeCause=u.NONE,t.noticeTick=-1,t.hearSeq=-1,t.telegraphTick=-1,t.pendingCause=u.NONE,t.pendingTelegraphTick=-1,t.pendingX=n,t.pendingY=r,t.deathCause=d.NONE,t.smashTicks=0,t.stride=0,t.aiState=t.kind===s.DOG?f.PATROL:f.NONE,t.aiStateTick=e.tick,t.aiTimer=0,t.aiDir=i,t.targetId=-1,t.ghostClimb=!1,t.ghostX=n,t.ghostBaseY=r,t.ghostTopY=r,t.leapDir=0,t.rod=-1,t.mountId=-1,t.carriedBy=-1,t.fixIndex=-1,A.yMin=r,A.yMax=r,de(e.level,t,e.carve)?(t.supportTx=j.tx,t.supportTy=j.ty,t.supportKind=j.kind):(t.supportTx=Math.floor(n)|0,t.supportTy=(Math.floor(r)|0)-1,t.supportKind=o.NONE)}function lf(e,t,n){let r=Fu(e,t,n.id);return r.x=n.x,r.y=n.y,r}function uf(e,t,n,r){if(t.mode===l.DEAD||t.mode===l.GONE)return;let i=lf(e,b.DEATH,t);i.cause=n,i.telegraphTick=t.telegraphTick,i.a=t.noticeCause,i.b=r,t.deathCause=n,t.vx=0,t.vy=0,t.grounded=!1,t.pendingCause=u.NONE,t.id===0?(sf(e,t,l.DEAD),e.deaths++,e.deathsByCause[n]++,e.respawnTimer=e.params.respawnTicks<1?1:e.params.respawnTicks):sf(e,t,l.GONE)}function df(e,t,n){if(t.mode===l.DEAD||t.mode===l.GONE)return;let r=e.params;Sf(e,t,c.SPREAD),t.vx=0,t.vy=Math.sqrt(2*r.gravityUp*(n>0?n:0)),t.grounded=!1,t.leftGroundTick=e.tick,t.leftByJump=!0,t.beliefY=t.y,t.doubtTicks=0,t.releaseTicks=0,t.gulpTicks=0,t.coyoteTicks=0,t.jumpBufferTicks=0,t.upBufferTicks=0,t.jumpCutArmed=!1,t.smashTicks=0,t.mountId=-1,ff(t),t.noticeCause=u.NONE,t.noticeTick=-1,t.telegraphTick=-1,t.pendingCause=u.NONE,sf(e,t,l.AIR)}function ff(e){e.ghostClimb=!1,e.ghostTopY=e.ghostBaseY,e.leapDir=0}function pf(e){let t=!!(e&1),n=!!(e&2);return t===n?0:n?1:-1}function mf(e,t){let n=t.kind===s.DOG?e.dogDoubtSeconds:e.doubtSeconds;return Math.round(n*60)}function hf(e,t){if(t.px=t.x,t.py=t.y,t.mode===l.DEAD||t.mode===l.GONE||Wu(e,t))return;let n=e.params;t.kind!==s.DOG&&(t.maxSpeed=n.runMax),Yd(e,t),Xd(e,t);let r=t.mode,i=t.intent&~t.prevIntent;switch((i&rf)!==0&&(t.jumpBufferTicks=n.jumpBufferTicks+1),i&32&&(t.upBufferTicks=n.jumpBufferTicks+1),r){case l.GROUND:Af(e,t);break;case l.UNAWARE:Nf(e,t);break;case l.GULP:If(e,t);break;case l.LADDER:Rf(e,t);break;default:jf(e,t)}t.jumpBufferTicks>0&&t.jumpBufferTicks--,t.upBufferTicks>0&&t.upBufferTicks--}function gf(e,t,r,i){let a=e.airAccel;i&&(a=r!==0&&t.vx*r>=0?e.groundAccel:e.groundDecel);let o=r*t.maxSpeed,s=a*n,c=t.vx;c<o?(c+=s,c>o&&(c=o)):(c-=s,c<o&&(c=o)),t.vx=c}function _f(e,t,r){gf(e,t,r,!1),t.jumpCutArmed&&(t.vy<=0?t.jumpCutArmed=!1:(t.intent&rf)===0&&(t.vy*=e.jumpCut,t.jumpCutArmed=!1));let i=t.vy,a=i-(i>0?e.gravityUp:e.gravityDown)*n;a<-e.terminalVel&&(a=-e.terminalVel),t.vy=a,A.dx=t.vx*n,A.stepUp=0,A.dy=(i+a)*.5*n}var vf={gravityUp:.5,jumpHeight:.5,speed:.5};function yf(e,t,n){let r=e.params;Sf(e,t,c.SPREAD),(vf.gravityUp!==r.gravityUp||vf.jumpHeight!==r.jumpHeight)&&(vf.gravityUp=r.gravityUp,vf.jumpHeight=r.jumpHeight,vf.speed=Math.sqrt(2*r.gravityUp*r.jumpHeight)),t.vy=vf.speed,t.jumpBufferTicks=0,t.upBufferTicks=0,t.coyoteTicks=0,t.jumpCutArmed=!0,t.grounded=!1,t.mountId=-1,lf(e,b.JUMP,t).a=+!!n}function bf(e,t){t.vy=0,t.grounded=!0,t.coyoteTicks=0,t.jumpCutArmed=!1,t.doubtTicks=0,t.releaseTicks=0,t.gulpTicks=0,t.supportTx=j.tx,t.supportTy=j.ty,t.supportKind=j.kind,t.noticeCause=u.NONE,t.noticeTick=-1,t.telegraphTick=-1,ff(t),sf(e,t,l.GROUND),t.kind!==s.DOG&&t.intent&8?Sf(e,t,c.TUCK):Cf(e,t)}function xf(e,t,n){if(t.mountId!==-1)return;let r=t.x-t.px;t.stride+=r<0?-r:r,t.stride>=e.params.stepStride&&(t.stride-=e.params.stepStride,lf(e,b.STEP,t).a=+!!n)}function Sf(e,t,n){if(t.pose===n)return;let r=t.pose;of(e.params,t,n),fe(e.level,t,e.carve)&&of(e.params,t,r)}function Cf(e,t){Sf(e,t,c.RUN)}function wf(e,t,n){t.noticeCause=n,t.noticeTick=e.tick,t.telegraphTick=t.pendingTelegraphTick,t.pendingCause=u.NONE,t.gulpTicks=Bu(e,t),t.smashTicks=0,t.vx=0,t.vy=0,t.grounded=!1,t.jumpCutArmed=!1,t.jumpBufferTicks=0,ff(t),sf(e,t,l.GULP),t.id===0&&(e.gulps++,e.gulpsByCause[n]++);let r=lf(e,b.NOTICE,t);r.cause=n,r.telegraphTick=t.telegraphTick,r.a=t.pendingX,r.b=t.pendingY}function Tf(e,t,n){t.pendingTelegraphTick=-1,t.pendingX=t.x,t.pendingY=t.y,wf(e,t,n)}function Ef(e,t,n){t.mode===l.UNAWARE&&(t.pendingTelegraphTick=-1,t.pendingX=n.x,t.pendingY=n.y,wf(e,t,u.BUMP_CREATURE))}function Df(e,t){lf(e,b.REGROUND,t).a=t.doubtTicks,bf(e,t)}function Of(e,t,n){return Jd(e,t,ef(e,t,n))}function kf(e,t,n){return A.yMin=t.y,A.top=t.y,Of(e,t,n)?(t.y=A.top,!0):!1}function Af(e,t){let r=e.params,i=e.level,a=t.intent,o=pf(a);if(t.kind!==s.DOG){if(Lf(e,t,!0))return;if(a&8?Sf(e,t,c.TUCK):Cf(e,t),t.jumpBufferTicks>0){t.leftGroundTick=e.tick,t.leftByJump=!0,Cf(e,t),yf(e,t,!1),sf(e,t,l.AIR),Mf(e,t);return}}if(o!==0&&(t.facing=o),gf(r,t,o,!0),A.dx=t.vx*n,A.stepUp=r.stepTolerance,Ru(e,t)){let n=t.vx<0?-t.vx:t.vx;n>tf&&(lf(e,b.BUMP,t).a=n),t.vx=0}if(A.yMin=t.y,A.yMax=t.y+r.stepTolerance,Of(e,t,de(i,t,e.carve)))t.y=A.top,t.supportTx=j.tx,t.supportTy=j.ty,t.supportKind=j.kind,xf(e,t,!1);else if(t.grounded=!1,t.leftGroundTick=e.tick,t.leftByJump=!1,t.vy=0,Cf(e,t),o!==0&&t.vx*o>0){t.beliefY=t.y,t.doubtTicks=0,t.releaseTicks=0,t.grounded=!0,sf(e,t,l.UNAWARE);let n=lf(e,b.UNAWARE_START,t);n.a=t.supportTx,n.b=t.supportTy,a&8&&Tf(e,t,u.LOOK_DOWN)}else t.coyoteTicks=r.coyoteTicks,sf(e,t,l.AIR)}function jf(e,t){if(t.kind!==s.DOG){if(Lf(e,t,!1))return;t.coyoteTicks>0&&(t.jumpBufferTicks>0?yf(e,t,!1):t.coyoteTicks--)}Mf(e,t)}function Mf(e,t){let n=e.level,r=pf(t.intent);if(r!==0&&(t.facing=r),_f(e.params,t,r),Ru(e,t)){let n=t.vx<0?-t.vx:t.vx;n>tf&&(lf(e,b.BUMP,t).a=n),t.vx=0}A.yMax=t.y;let i=le(n,t,e.carve);if(A.dy<0?kf(e,t,i):i){if(A.dy>0){if(t.vy>tf){let n=lf(e,b.BUMP,t);n.a=t.vy,n.b=1}t.vy=0}else lf(e,b.LAND,t).a=-t.vy,bf(e,t)}}function Nf(e,t){if(Nd(e,t))return;let r=e.params,i=e.level,a=t.intent,o=pf(a);o===0&&t.leapDir!==0&&!t.grounded&&(a&nf)===0&&(o=t.leapDir);let c=ed(e,t);if(c||Ju(e,t)||Ad(e,t)||t.doubtTicks++,c)o!==0&&(t.facing=o,t.releaseTicks=0);else{if((a&nf)===nf||o!==0&&o!==t.facing){Tf(e,t,u.OPPOSITE);return}if(a&8){Tf(e,t,u.LOOK_DOWN);return}if(o===0){if(t.releaseTicks++,t.releaseTicks>r.releaseGraceTicks){Tf(e,t,u.RELEASE);return}}else t.releaseTicks=0;if(t.doubtTicks>=mf(r,t)){Tf(e,t,u.DOUBT);return}}if(!t.grounded){Pf(e,t,o);return}if(t.jumpBufferTicks>0&&t.kind!==s.DOG){yf(e,t,!0),Pf(e,t,o);return}gf(r,t,o,!0),A.dx=t.vx*n,A.stepUp=r.stepTolerance;let l=e.carveVersion,d=Ru(e,t);!d&&e.carveVersion!==l&&!fe(i,t,e.carve)?xf(e,t,!0):(A.yMin=t.beliefY-r.stepTolerance,A.yMax=t.beliefY+r.stepTolerance,Of(e,t,de(i,t,e.carve))?(t.y=A.top,d&&(t.vx=0),Df(e,t)):d?Tf(e,t,u.BUMP_SOLID):xf(e,t,!0))}function Pf(e,t,n){let r=e.params,i=e.level;if(_f(r,t,n),Ru(e,t)){Tf(e,t,u.BUMP_SOLID);return}if(A.dy>0){le(i,t,e.carve)&&Tf(e,t,u.BUMP_SOLID);return}let a=!1;t.y+A.dy<=t.beliefY&&(A.dy=t.beliefY-t.y,a=!0);let o=-t.vy;if(A.yMax=t.y,kf(e,t,le(i,t,e.carve))){lf(e,b.LAND,t).a=o,Df(e,t);return}if(!a)return;if(t.y=t.beliefY,A.yMin=t.beliefY-r.stepTolerance,A.yMax=t.beliefY+r.stepTolerance,Of(e,t,de(i,t,e.carve))){t.y=A.top,lf(e,b.LAND,t).a=o,Df(e,t);return}t.vy=0,t.grounded=!0,t.jumpCutArmed=!1,t.leapDir=0,Cf(e,t);let s=lf(e,b.LAND,t);s.a=o,s.b=1}function Ff(e,t){let n=t.y;return t.y=A.top,t.y<=n||!fe(e.level,t,e.carve)||t.kind!==s.DOG&&(Sf(e,t,c.TUCK),!fe(e.level,t,e.carve))||(t.y=n,!1)}function If(e,t){let r=e.params,i=e.level,a=pf(t.intent);if(t.vy=0,a!==0&&r.scrambleEnabled!==0?(t.facing=a,t.vx=a*r.scrambleSpeed,A.dx=t.vx*n,A.stepUp=r.stepTolerance,ie(i,t,e.carve)&&(t.vx=0)):t.vx=0,A.yMin=t.y-r.stepTolerance,A.yMax=t.y+r.stepTolerance,Of(e,t,de(i,t,e.carve))&&Ff(e,t)){let n=lf(e,b.SCRAMBLE_SAVE,t);n.cause=t.noticeCause,n.telegraphTick=t.telegraphTick,n.a=t.gulpTicks,t.id===0&&e.scrambleSaves++,bf(e,t)}else if(t.gulpTicks--,t.gulpTicks<=0){t.gulpTicks=0,sf(e,t,l.FALL);let n=lf(e,b.FALL_START,t);n.cause=t.noticeCause,n.telegraphTick=t.telegraphTick}}function Lf(e,t,n){let r=e.level,i=-1;if(t.upBufferTicks>0&&me(r,t))i=A.tx;else if(n&&t.intent&8){let e=Math.floor(t.x)|0;M(r,e,(Math.round(t.y)|0)-1)===a.LADDER&&(i=e)}if(i<0)return!1;let o=t.x,s=t.pose;return t.x=i+.5,of(e.params,t,c.RUN),fe(r,t,e.carve)?(t.x=o,of(e.params,t,s),!1):(t.vx=0,t.vy=0,t.grounded=!1,t.coyoteTicks=0,t.jumpBufferTicks=0,t.upBufferTicks=0,t.jumpCutArmed=!1,t.smashTicks=0,sf(e,t,l.LADDER),lf(e,b.LADDER,t),!0)}function Rf(e,t){let r=e.params,i=e.level,s=t.intent,c=s&~t.prevIntent;if(t.jumpBufferTicks=0,t.upBufferTicks=0,c&4){t.leftGroundTick=e.tick,t.leftByJump=!0,yf(e,t,!1),sf(e,t,l.AIR),Mf(e,t);return}let u=pf(s);if(u!==0&&c&(u>0?2:1)){t.vy=0,sf(e,t,l.AIR),Mf(e,t);return}let d=!!(s&32),f=!!(s&8);if(t.vx=0,t.vy=d===f?0:d?r.ladderSpeed:-r.ladderSpeed,t.vy!==0){A.dy=t.vy*n,A.ladderTops=!1;let r=le(i,t,e.carve);if(A.ladderTops=!0,r&&t.vy<0){bf(e,t);return}}let p=Math.floor(t.x)|0,m=Math.floor(t.y+D)|0;if(M(i,p,m)!==a.LADDER){if(M(i,p,m-1)===a.LADDER){if(Md(e,t))return;t.y=m,j.tx=p,j.ty=m-1,j.kind=o.WOOD,bf(e,t)}else me(i,t)||(t.vy=0,sf(e,t,l.AIR))}}var zf=2166136261,Bf=16777619,J=1024,Vf=1889533952,Hf=new Int32Array(2048),Uf=Hf.length-64,Wf=new Int32Array(1);function Gf(e){let t=Wf[0];for(let n=0;n<e;n++){let e=Hf[n];t=Math.imul(t^e&255,Bf),t=Math.imul(t^e>>>8&255,Bf),t=Math.imul(t^e>>>16&255,Bf),t=Math.imul(t^e>>>24,Bf)}return Wf[0]=t,0}function Kf(e){Wf[0]=zf;let t=Hf,n=0;t[n++]=e.tick,t[n++]=e.status,t[n++]=e.rng,t[n++]=e.input,t[n++]=e.checkpoint,t[n++]=e.respawnX*J,t[n++]=e.respawnY*J,t[n++]=e.respawnTimer,t[n++]=e.deaths,t[n++]=e.gulps,t[n++]=e.scrambleSaves,t[n++]=e.reelsCollected,t[n++]=e.completeTick;let r=e.creatures;for(let e=0;e<r.length;e++){let i=r[e];t[n++]=i.x*J,t[n++]=i.y*J,t[n++]=i.vx*J,t[n++]=i.vy*J,t[n++]=i.w*J,t[n++]=i.h*J,t[n++]=i.facing,t[n++]=i.pose,t[n++]=i.mode,t[n++]=+!!i.grounded,t[n++]=i.maxSpeed*J,t[n++]=i.supportTx,t[n++]=i.supportTy,t[n++]=i.leftGroundTick,t[n++]=i.intent,t[n++]=i.beliefY*J,t[n++]=i.doubtTicks,t[n++]=i.releaseTicks,t[n++]=i.gulpTicks,t[n++]=i.coyoteTicks,t[n++]=i.jumpBufferTicks,t[n++]=+!!i.jumpCutArmed,t[n++]=i.noticeCause,t[n++]=i.telegraphTick,t[n++]=i.deathCause,t[n++]=i.smashTicks,t[n++]=i.stride*J,t[n++]=i.aiState,t[n++]=i.aiStateTick,t[n++]=i.aiTimer,t[n++]=i.aiDir,t[n++]=i.targetId,n>Uf&&(n=Gf(n))}for(let r=0;r<e.birds.length;r++){let i=e.birds[r];t[n++]=i.mode,t[n++]=i.x*J,t[n++]=i.y*J,t[n++]=i.vx*J,t[n++]=i.vy*J,t[n++]=i.facing,t[n++]=i.targetId,t[n++]=i.takeoffTick,t[n++]=i.flightTicks,t[n++]=i.endX*J,t[n++]=i.endY*J,n>Uf&&(n=Gf(n))}for(let r=0;r<e.pebbles.length;r++){let i=e.pebbles[r];t[n++]=i.mode,t[n++]=i.x*J,t[n++]=i.y*J,t[n++]=i.vy*J,t[n++]=i.dropTick,t[n++]=i.landTick,t[n++]=i.plinkTick,t[n++]=i.surface,n>Uf&&(n=Gf(n))}for(let r=0;r<e.inspectors.length;r++){let i=e.inspectors[r];t[n++]=i.mode,t[n++]=i.x*J,t[n++]=i.y*J,t[n++]=i.vx*J,t[n++]=i.facing,t[n++]=i.timer,t[n++]=i.seenTicks,t[n++]=i.targetId,t[n++]=i.raiseTick,n>Uf&&(n=Gf(n))}let i=e.sign;t[n++]=i.mode,t[n++]=i.x*J,t[n++]=i.y*J,t[n++]=i.facing,t[n++]=i.timer,t[n++]=i.raiseTick;for(let r=0;r<e.reels.length;r++)t[n++]=+!!e.reels[r].collected,n>Uf&&(n=Gf(n));for(let r=0;r<e.checkpoints.length;r++)t[n++]=+!!e.checkpoints[r].active,n>Uf&&(n=Gf(n));n=qf(e,n),Gf(n);let a=e.carve,o=Wf[0];for(let e=0;e<a.length;e++)o=Math.imul(o^a[e],Bf);Wf[0]=o}function qf(e,t){let n=Hf,r=t;e.darkTicks!==0&&(n[r++]=Vf,n[r++]=e.darkTicks);for(let t=0;t<e.birds.length;t++){let i=e.birds[t];i.inspectorId!==-1&&(n[r++]=1889533953,n[r++]=t,n[r++]=i.inspectorId,r>Uf&&(r=Gf(r)))}for(let t=0;t<e.inspectors.length;t++){let i=e.inspectors[t];(i.vy!==0||i.blindTicks!==0||i.float)&&(n[r++]=1889533954,n[r++]=t,n[r++]=i.vy*J,n[r++]=i.blindTicks,n[r++]=+!!i.float,r>Uf&&(r=Gf(r)))}for(let t=0;t<e.cords.length;t++){let i=e.cords[t];n[r++]=+!!i.touching,n[r++]=i.pulledTick,r>Uf&&(r=Gf(r))}for(let t=0;t<e.seesaws.length;t++){let i=e.seesaws[t];n[r++]=i.low,n[r++]=i.flipTick,n[r++]=i.landedId,r>Uf&&(r=Gf(r))}let i=e.creatures;for(let e=0;e<i.length;e++){let t=i[e];(t.ghostClimb||t.ghostTopY!==t.ghostBaseY||t.rod!==-1||t.mountId!==-1||t.carriedBy!==-1||t.fixIndex!==-1||t.leapDir!==0||t.upBufferTicks!==0)&&(n[r++]=1889533955,n[r++]=e,n[r++]=+!!t.ghostClimb,n[r++]=t.ghostX*J,n[r++]=t.ghostBaseY*J,n[r++]=t.ghostTopY*J,n[r++]=t.rod,n[r++]=t.mountId,n[r++]=t.carriedBy,n[r++]=t.fixIndex,n[r++]=t.leapDir,n[r++]=t.upBufferTicks,r>Uf&&(r=Gf(r)))}for(let t=0;t<e.bones.length;t++){let i=e.bones[t];n[r++]=i.mode,n[r++]=i.x*J,n[r++]=i.y*J,n[r++]=i.vx*J,n[r++]=i.vy*J,n[r++]=i.kickTick,n[r++]=i.kickerId,n[r++]=i.holderId,n[r++]=i.pickTick,r>Uf&&(r=Gf(r))}for(let t=0;t<e.rods.length;t++){let i=e.rods[t];n[r++]=i.mode,n[r++]=i.holderId,n[r++]=i.boneX*J,n[r++]=i.boneY*J;let a=i.homeX!==i.spawnX||i.homeY!==i.spawnY;n[r++]=+!!i.dipped|(i.settling?2:0)|(a?4:0),a&&(n[r++]=i.homeX*J,n[r++]=i.homeY*J),r>Uf&&(r=Gf(r))}for(let t=0;t<e.vultures.length;t++){let i=e.vultures[t];n[r++]=i.mode,n[r++]=i.x*J,n[r++]=i.y*J,n[r++]=i.targetId,n[r++]=i.wakeTick,n[r++]=i.flightTicks,n[r++]=i.nestIndex,n[r++]=i.fromX*J,n[r++]=i.fromY*J,n[r++]=i.ctrlX*J,n[r++]=i.ctrlY*J,n[r++]=i.toX*J,n[r++]=i.toY*J,r>Uf&&(r=Gf(r))}return r}function Jf(e){Kf(e),e.lastHash=Wf[0]>>>0,e.lastHashTick=e.tick}function Yf(e,t,n,r=e.seed){let i=[af(0,s.PLAYER)];for(let t=0;t<e.dogs.length;t++)i.push(af(1+t,s.DOG));for(let t=0;t<e.monkeys.length;t++)i.push(af(Qf(e)+t,s.MONKEY));let a=e.birds.map((e,t)=>({index:t,mode:p.PERCHED,x:e.x,y:e.y+.5,px:e.x,py:e.y+.5,vx:0,vy:0,facing:-1,homeX:e.x,homeY:e.y+.5,radius:0,targetId:-1,takeoffTick:-1,flightTicks:0,startX:0,startY:0,ctrlX:0,ctrlY:0,endX:0,endY:0,inspectorId:-1})),c=e.cracked.map((e,t)=>({index:t,mode:m.ARMED,tx:e.tx,ty:e.ty,x:e.tx+.5,y:e.ty+1,px:e.tx+.5,py:e.ty+1,vy:0,dropTick:-1,landTick:-1,plinkTick:-1,surface:o.NONE,byId:-1})),l=e.inspectors.map((e,t)=>({index:t,mode:h.PATROL,x:e.x,y:e.y,px:e.x,py:e.y,vx:0,facing:e.facing,homeX:e.x,homeY:e.y,homeFacing:e.facing,minX:0,maxX:0,range:0,timer:0,seenTicks:0,targetId:-1,raiseTick:-1,vy:.5,float:e.float,blindTicks:0})),u=e.cords.map((e,t)=>({index:t,x:e.x,y:e.y,touching:!1,pulledTick:-1})),d=e.seesaws.map((e,t)=>({index:t,x0:e.tx,x1:e.tx+e.w,pivotX:e.tx+e.w*.5,lowY:e.ty+1,low:e.low,homeLow:e.low,launch:e.launch,flipTick:-1,landedId:-1})),f=e.bones.map((e,t)=>({index:t,mode:_.REST,x:e.x,y:e.y+.5,px:e.x,py:e.y+.5,vx:.5,vy:.5,homeX:e.x,homeY:e.y,kickTick:-1,kickerId:-1,holderId:-1,pickTick:-1})),b=e.rods.map((e,t)=>({index:t,mode:v.STUCK,holderId:-1,homeX:e.x,homeY:e.y,spawnX:e.x,spawnY:e.y,settling:!1,boneX:e.x,boneY:e.y+.5,pboneX:e.x,pboneY:e.y+.5,dipped:!1})),S=e.vultures.map((e,t)=>({index:t,mode:y.PERCHED,modeTick:0,x:e.x,y:e.y+.5,px:e.x,py:e.y+.5,homeX:e.x,homeY:e.y+.5,targetId:-1,wakeTick:-1,fromX:.5,fromY:.5,ctrlX:.5,ctrlY:.5,toX:.5,toY:.5,flightTicks:0,nestIndex:-1})),C=e.reels.map((e,t)=>({index:t,x:e.x,y:e.y,collected:!1,collectedTick:-1})),w=e.checkpoints.map((e,t)=>({index:t,x:e.x,y:e.y,active:!1,activatedTick:-1})),T=e.exits.map((e,t)=>({index:t,x:e.x,y:e.y,reachedTick:-1})),E={tick:0,status:x.PLAYING,level:e,params:t,seed:r>>>0,rng:r>>>0,systems:n,input:0,prevInput:0,creatures:i,birds:a,pebbles:c,inspectors:l,sign:{mode:g.IDLE,holderId:0,x:.5,y:.5,facing:1,timer:0,raiseTick:-1},cords:u,seesaws:d,bones:f,rods:b,vultures:S,reels:C,checkpoints:w,exits:T,events:Pu(),nextSeq:0,checkpoint:-1,respawnX:e.start.x,respawnY:e.start.y,respawnTimer:.5,deaths:0,deathsByCause:new Int32Array(4),gulps:0,gulpsByCause:new Int32Array(11),scrambleSaves:0,reelsCollected:0,cuesRejected:0,completeTick:-1,lastHash:.5,lastHashTick:0,carve:new Uint8Array(e.plasterCount*100),carveVersion:0,darkTicks:0};for(let e=0;e<n.length;e++)n[e].init(E);return ep(E),E}function Xf(e,t){let n=e.level,r=e.params,i=t===`restart`;if(i){e.tick=0,e.status=x.PLAYING,e.rng=e.seed,e.input=0,e.prevInput=0,e.checkpoint=-1,e.respawnX=n.start.x,e.respawnY=n.start.y,e.deaths=0,e.deathsByCause.fill(0),e.gulps=0,e.gulpsByCause.fill(0),e.scrambleSaves=0,e.reelsCollected=0,e.cuesRejected=0,e.completeTick=-1,e.lastHash=0,e.lastHashTick=0,e.carve.fill(0),e.carveVersion++;for(let t=0;t<e.reels.length;t++)e.reels[t].collected=!1,e.reels[t].collectedTick=-1;for(let t=0;t<e.checkpoints.length;t++)e.checkpoints[t].active=!1,e.checkpoints[t].activatedTick=-1;for(let t=0;t<e.exits.length;t++)e.exits[t].reachedTick=-1}e.respawnTimer=0,e.darkTicks=0;let a=e.creatures[0];cf(e,a,e.respawnX,e.respawnY,1),i||(a.intent=e.input,a.prevIntent=e.prevInput);let s=e.checkpoint>=0?e.checkpoints[e.checkpoint].activatedTick:-1;for(let t=0;t<n.dogs.length;t++){let a=e.creatures[1+t],o=n.dogs[t];!i&&a.mode===l.GONE&&a.modeTick<=s||(a.homeX=o.x,a.homeY=o.y,a.homeFacing=o.facing,a.patrolMinX=o.patrol<0?0:o.x-o.patrol,a.patrolMaxX=o.patrol<0?n.cols:o.x+o.patrol,a.sight=o.sight<0?r.dogSight:o.sight,cf(e,a,o.x,o.y,o.facing),o.sleep&&(a.aiState=f.SLEEP),o.walk&&(A.yMin=o.y,A.yMax=o.y,de(n,a,e.carve)||(a.mode=l.UNAWARE)))}let c=Qf(n);for(let t=0;t<n.monkeys.length;t++){let r=e.creatures[c+t],a=n.monkeys[t];r.homeX=a.x,r.homeY=a.y,r.homeFacing=a.facing,cf(e,r,a.x,a.y,a.facing),i||(r.intent=$f(e.input),r.prevIntent=$f(e.prevInput))}for(let t=0;t<e.birds.length;t++){let i=e.birds[t],a=n.birds[t];i.mode=p.PERCHED,i.x=i.homeX,i.y=i.homeY,i.px=i.homeX,i.py=i.homeY,i.vx=0,i.vy=0,i.facing=-1,i.radius=a.radius<0?r.birdRadius:a.radius,i.targetId=-1,i.takeoffTick=-1,i.flightTicks=0,i.startX=i.homeX,i.startY=i.homeY,i.ctrlX=i.homeX,i.ctrlY=i.homeY,i.endX=i.homeX,i.endY=i.homeY,i.inspectorId=-1}for(let t=0;t<e.pebbles.length;t++){let n=e.pebbles[t];n.mode=m.ARMED,n.x=n.tx+.5,n.y=n.ty+1,n.px=n.x,n.py=n.y,n.vy=0,n.dropTick=-1,n.landTick=-1,n.plinkTick=-1,n.surface=o.NONE,n.byId=-1}for(let t=0;t<e.inspectors.length;t++){let i=e.inspectors[t],a=n.inspectors[t];i.mode=h.PATROL,i.x=i.homeX,i.y=i.homeY,i.px=i.homeX,i.py=i.homeY,i.vx=0,i.facing=i.homeFacing,i.minX=a.patrol<0?0:a.x-a.patrol,i.maxX=a.patrol<0?n.cols:a.x+a.patrol,i.range=a.range<0?r.sightRange:a.range,i.timer=0,i.seenTicks=0,i.targetId=-1,i.raiseTick=-1,i.vy=0,i.float=a.float,i.blindTicks=0}Zf(e);let u=e.sign;u.mode=g.IDLE,u.holderId=0,u.x=e.respawnX,u.y=e.respawnY,u.facing=1,u.timer=0,u.raiseTick=-1;let d=e.systems;for(let n=0;n<d.length;n++)d[n].reset(e,t)}function Zf(e){for(let t=0;t<e.cords.length;t++){let n=e.cords[t];n.touching=!1,n.pulledTick=-1}for(let t=0;t<e.seesaws.length;t++){let n=e.seesaws[t];n.low=n.homeLow,n.flipTick=-1,n.landedId=-1}for(let t=0;t<e.bones.length;t++){let n=e.bones[t];n.mode=_.REST,n.x=n.homeX,n.y=n.homeY,n.px=n.homeX,n.py=n.homeY,n.vx=0,n.vy=0,n.kickTick=-1,n.kickerId=-1,n.holderId=-1,n.pickTick=-1}for(let t=0;t<e.rods.length;t++){let n=e.rods[t];n.mode=v.STUCK,n.holderId=-1,n.homeX=n.spawnX,n.homeY=n.spawnY,n.settling=!1,n.boneX=n.homeX,n.boneY=n.homeY,n.pboneX=n.homeX,n.pboneY=n.homeY,n.dipped=!1}for(let t=0;t<e.vultures.length;t++){let n=e.vultures[t];n.mode=y.PERCHED,n.modeTick=e.tick,n.x=n.homeX,n.y=n.homeY,n.px=n.homeX,n.py=n.homeY,n.targetId=-1,n.wakeTick=-1,n.fromX=n.homeX,n.fromY=n.homeY,n.ctrlX=n.homeX,n.ctrlY=n.homeY,n.toX=n.homeX,n.toY=n.homeY,n.flightTicks=0,n.nestIndex=-1}}function Qf(e){return 1+e.dogs.length}function $f(e){return e&44|(e&1?2:0)|(e&2?1:0)}function ep(e){Xf(e,`restart`)}function tp(e,t){if(e.status!==x.PLAYING)return;e.tick++;let n=t&127,r=e.tick===1;e.prevInput=r?n:e.input,e.input=n;let i=e.creatures,a=i[0];a.prevIntent=r?n:a.intent,a.intent=n;let o=Qf(e.level),s=$f(n);for(let e=o;e<i.length;e++){let t=i[e];t.prevIntent=r?s:t.intent,t.intent=s}let c=e.systems;for(let t=0;t<c.length;t++){let n=c[t];n.preTick!==void 0&&n.preTick(e)}for(let t=1;t<o;t++)hd(e,i[t]);for(let t=0;t<i.length;t++)hf(e,i[t]);i.length>1&&ap(e);for(let t=0;t<c.length;t++)c[t].tick(e);for(let t=0;t<i.length;t++){let n=i[t];n.pendingCause!==u.NONE&&(n.mode===l.UNAWARE&&wf(e,n,n.pendingCause),n.pendingCause=u.NONE)}e.respawnTimer>0&&a.modeTick!==e.tick?(e.respawnTimer--,e.respawnTimer===0&&np(e,0)):e.input&~e.prevInput&64&&rp(a)&&e.status===x.PLAYING&&np(e,1);for(let t=0;t<i.length;t++)op(e,i[t]);i.length>1&&sp(e),e.tick%60==0&&Jf(e)}function np(e,t){Xf(e,`respawn`);let n=e.creatures[0],r=Fu(e,b.RESPAWN,0);r.x=n.x,r.y=n.y,r.a=e.checkpoint,r.b=t}function rp(e){return e.mode!==l.DEAD&&e.mode!==l.GONE}function ip(e,t){let n=(e.w+t.w)*.5,r=e.x-t.x;return r<n&&-r<n&&e.y<t.y+t.h&&t.y<e.y+e.h}function ap(e){let t=e.creatures;for(let n=0;n<t.length;n++){let r=t[n];if(rp(r))for(let i=n+1;i<t.length;i++){let n=t[i];if(!rp(n)||!ip(r,n))continue;let a=r.mode===l.UNAWARE,o=n.mode===l.UNAWARE;a&&Ef(e,r,n),o&&Ef(e,n,r)}}}function op(e,t){if(!rp(t)||t.carriedBy!==-1)return;let n=e.level;if(t.y<-1)uf(e,t,d.PIT,-1);else if(pe(n,t)){let n=Fu(e,b.SPLASH,t.id);n.x=t.x,n.y=t.y,uf(e,t,d.WATER,-1)}}function sp(e){let t=e.creatures,n=t[0];if(rp(n)&&n.carriedBy===-1)for(let r=1;r<t.length;r++){let i=t[r];if(i.kind===s.DOG&&rp(i)&&i.mode!==l.UNAWARE&&i.mode!==l.GULP&&i.mode!==l.FALL&&i.aiState!==f.FOLLOW&&ip(n,i)){uf(e,n,d.DOG,i.id);return}}}Object.freeze([]);function cp(e,t){return t<0||e.tick-t<18?(e.cuesRejected++,!1):!0}function lp(e,t,n,r,i){return e.mode!==l.UNAWARE||e.pendingCause!==u.NONE?!1:(e.pendingCause=t,e.pendingTelegraphTick=n,e.pendingX=r,e.pendingY=i,!0)}function up(e,t,n,r,i,a){if(!cp(e,a))return 0;let o=0,s=e.creatures;for(let e=0;e<s.length;e++){let c=s[e];bp(c,n,r,i)&&lp(c,t,a,n,r)&&o++}return o}function dp(e,t,n,r,i,a){return cp(e,a)?lp(e.creatures[n],t,a,r,i):!1}function fp(e,t,n,r,i,a,o){if(!cp(e,a))return 0;let s=0,c=e.creatures;for(let u=0;u<c.length;u++){let d=c[u];d.id!==o&&d.mode===l.UNAWARE&&((n-d.x)*d.facing<=0||bp(d,n,r,i)&&be(e.level,d.x,d.y+d.h*.75,n,r,e.carve)&&lp(d,t,a,n,r)&&s++)}return s}function pp(e,t,n){let r=e.reels[t];return!r.collected&&(r.collected=!0,r.collectedTick=e.tick,e.reelsCollected++,Iu(e,b.REEL,n,r.x,r.y,0,-1,t,e.reelsCollected),!0)}function mp(e,t,n){let r=e.checkpoints[t];return!r||r.active||t<=e.checkpoint?!1:(r.active=!0,r.activatedTick=e.tick,e.checkpoint=t,e.respawnX=r.x,e.respawnY=r.y,Iu(e,b.CHECKPOINT,n,r.x,r.y,0,-1,t,0),!0)}function hp(e,t,n){if(e.status===x.COMPLETE)return;let r=e.exits[t];r.reachedTick=e.tick,e.status=x.COMPLETE,e.completeTick=e.tick,Iu(e,b.EXIT,n,r.x,r.y,0,-1,e.tick,e.reelsCollected)}function gp(e,t,n){return M(e.level,t,n)}function _p(e,t,n,r){let i=ge(e.level,t,n,e.carve);return r.kind=j.kind,i?(r.y=A.top,r.tx=j.tx,r.ty=j.ty,!0):(r.y=-1,r.tx=Math.floor(t),r.ty=-1,!1)}function vp(e,t){let n=e.params;switch(t){case o.STONE:case o.POST:return n.plinkRadius;case o.WOOD:return n.plinkRadiusWood;case o.PLASTER:return n.plinkRadiusPlaster;case o.WATER:return n.plinkRadiusWater;default:return 0}}function yp(e,t,n,r,i){let a=e.w/2;return e.x-a<r&&e.x+a>t&&e.y<i&&e.y+e.h>n}function bp(e,t,n,r){let i=e.x-t,a=e.y+e.h/2-n;return i*i+a*a<=r*r}function xp(e){return e.mode!==l.DEAD&&e.mode!==l.GONE}var Sp=n,Cp=1.35,wp=30,Tp={x:.5,y:.5,w:.6,h:1.4},Ep={x:.5,y:.5,w:0,h:0},Dp={x:.5,y:.5,w:0,h:0},Op={deg:-1,cos:.5};function kp(e){return e.mode===h.PATROL||e.mode===h.RAISING||e.mode===h.BLOWING||e.mode===h.COOLDOWN||e.mode===h.LOOKING}function Ap(e){if(Op.deg===e.inspectorCone)return;Op.deg=e.inspectorCone;let t=e.inspectorCone*Math.PI/360,n=t*t;Op.cos=1-n/2*(1-n/12*(1-n/30*(1-n/56*(1-n/90*(1-n/132*(1-n/182*(1-n/240)))))))}function jp(e,t,n){if(n.mode!==l.UNAWARE||qu(e))return!1;let r=e.params;Ep.x=t.x,Ep.y=t.y+Cp;let i=(n.x-Ep.x)*t.facing,a=n.y+n.h*.5-Ep.y,o=i*i+a*a;if(o>t.range*t.range)return!1;if(o!==0&&r.inspectorCone<360){Ap(r);let e=Op.cos;if(e>=0){if(i<0||i*i<e*e*o)return!1}else if(i<0&&i*i>e*e*o)return!1}return xe(e.level,Ep,n,e.carve)}function Mp(e,t){let n=e.sign;if(n.mode!==g.SHOWN||qu(e))return!1;Ep.x=t.x,Ep.y=t.y+Cp;let r=n.x-Ep.x;if(r*t.facing<=0)return!1;let i=n.y-Ep.y,a=e.params.signRange;return r*r+i*i>a*a?!1:(Dp.x=n.x,Dp.y=n.y,xe(e.level,Ep,Dp,e.carve))}function Np(e,t){return Tp.x<t.minX||Tp.x>t.maxX||fe(e.level,Tp,e.carve)?!1:t.float?!0:(A.yMin=Tp.y,A.yMax=Tp.y,A.ladderTops=!0,de(e.level,Tp,e.carve))}function Pp(e,t){Tp.x=t.x,Tp.y=t.y,Tp.w=e.params.playerW,Tp.h=e.params.playerH}function Fp(e,t){let n=e.params.inspectorSpeed;if(n===0||t.minX===t.maxX)return;let r=n*Sp;Pp(e,t),Tp.x=t.x+t.facing*r,!Np(e,t)&&(t.facing=-t.facing,Tp.x=t.x+t.facing*r,!Np(e,t))||(t.x=Tp.x,t.vx=t.facing*n)}function Ip(e){e.mode=h.PATROL,e.timer=0,e.seenTicks=0,e.targetId=-1,e.raiseTick=-1}function Lp(e,t,n,r){r<0||e.tick-r<18||(t.mode=h.GULP,t.timer=e.params.gulpBeatTicks,t.seenTicks=0,t.targetId=-1,t.raiseTick=-1,t.vy=0,Iu(e,b.INSPECTOR_GULP,-1,t.x,t.y,n,r,t.index,0))}function Rp(e,t,n){let r=e.inspectors,i=t.raiseTick;for(let a=0;a<r.length;a++){let o=r[a];if(!o.float||!kp(o))continue;let s=o.x-t.x,c=o.y+e.params.playerH*.5-(t.y+Cp);s*s+c*c>n*n||Lp(e,o,u.WHISTLE,i)}}var zp={from:.5,top:.5};function Bp(e){let t=Tp.x-Tp.w*.5+D,n=Tp.x+Tp.w*.5-D,r=Tp.y-D,i=zp.from+D,a=!1,o=e.seesaws;for(let e=0;e<o.length;e++){let s=o[e];if(n<=s.x0||t>=s.x1)continue;let c=t<s.pivotX,l=n>s.pivotX,u=s.low<0?c:l,d=s.low<0?l:c,f=s.lowY+1;d&&f>=r&&f<=i&&(!a||f>zp.top)&&(zp.top=f,a=!0);let p=s.lowY;u&&p>=r&&p<=i&&(!a||p>zp.top)&&(zp.top=p,a=!0)}return a}function Vp(e,t){let n=e.params;t.vy-=n.gravityDown*Sp,t.vy<-n.terminalVel&&(t.vy=-n.terminalVel),Pp(e,t),zp.from=t.y,A.dy=t.vy*Sp;let r=le(e.level,Tp,e.carve);Bp(e)&&(!r||zp.top>Tp.y)&&(Tp.y=zp.top,r=!0),t.y=Tp.y,r?(t.vy=0,t.mode=h.DOWN):pe(e.level,Tp)?(t.vy=0,t.mode=h.GONE,Iu(e,b.SPLASH,-1,t.x,t.y,0,-1,t.index,0)):t.y<-1&&(t.vy=0,t.mode=h.GONE)}function Hp(e,t){Pp(e,t),A.yMin=t.y-D,A.yMax=t.y+D,A.ladderTops=!0,de(e.level,Tp,e.carve)||(Tp.y=t.y-D,zp.from=t.y+1+D,Bp(e)?t.y=zp.top:(t.mode=h.FALLING,t.vy=0))}function Up(e,t){if(t.mode===h.GULP){if(--t.timer>0)return;t.mode=h.FALLING,t.timer=0,t.vy=0,Iu(e,b.INSPECTOR_FALL,-1,t.x,t.y,0,-1,t.index,0)}t.mode===h.FALLING?Vp(e,t):t.mode===h.DOWN&&e.seesaws.length>0&&Hp(e,t)}function Wp(e,t){if(kp(t)){if(t.mode===h.BLOWING||t.mode===h.LOOKING)--t.timer<=0&&Ip(t),t.blindTicks>0&&t.blindTicks--;else if(t.blindTicks>0)t.blindTicks--,t.mode!==h.PATROL&&Ip(t);else if(Mp(e,t)){if(t.float){Lp(e,t,u.SIGN,e.sign.raiseTick);return}t.mode=h.LOOKING,t.timer=120,t.seenTicks=0,t.targetId=-1,t.raiseTick=-1}else if(t.mode===h.RAISING){if(!jp(e,t,e.creatures[t.targetId])){Ip(t);return}if(t.seenTicks++,--t.timer>0)return;t.mode=h.BLOWING,t.timer=wp;let n=t.y+Cp,r=e.level.inspectors[t.index].whistle??e.params.whistleRadius,i=up(e,u.WHISTLE,t.x,n,r,t.raiseTick);Iu(e,b.WHISTLE,-1,t.x,t.y,0,t.raiseTick,t.index,i),Rp(e,t,r)}else{for(let n=0;n<e.creatures.length;n++)if(jp(e,t,e.creatures[n])){t.mode=h.RAISING,t.timer=Math.max(18,e.params.whistleRaiseTicks),t.seenTicks=1,t.targetId=n,t.raiseTick=e.tick,Iu(e,b.WHISTLE_RAISE,-1,t.x,t.y,0,e.tick,t.index,n);return}Fp(e,t)}}}var Gp={name:`inspector`,init(){},reset(){},tick(e){let t=e.inspectors;for(let n=0;n<t.length;n++){let r=t[n];r.px=r.x,r.py=r.y,r.vx=0,Up(e,r)}for(let n=0;n<t.length;n++)Wp(e,t[n])}},Kp=n,qp=.25,Jp=.18,Yp=18;function Xp(e,t){let n=qp+t.w*.5,r=e.x-t.x;return r>=n||-r>=n?!1:e.y-.18<t.y+t.h&&e.y+.18>t.y}function Zp(e){return e.mode!==l.DEAD&&e.mode!==l.GONE}function Qp(e,t,n){let r=e.params.birdFlightTicks;t.mode=p.FLYING,t.targetId=n.id,t.takeoffTick=e.tick,t.flightTicks=0,t.startX=t.x,t.startY=t.y,t.endX=n.x+n.vx*r*Kp,t.endY=n.beliefY+n.h,t.ctrlX=(t.startX+t.endX)*.5,t.ctrlY=t.endY,t.facing=t.endX>=t.startX?1:-1,Iu(e,b.BIRD_TAKEOFF,n.id,t.x,t.y,0,t.takeoffTick,t.index,n.id)}function $p(e){e.mode=p.LEAVING,e.flightTicks=0,e.vx=e.facing*7,e.vy=5}function em(e,t){if(qu(e)){nm(t);return}let n=e.creatures,r=t.radius*t.radius;for(let i=0;i<n.length;i++){let a=n[i];if(a.mode!==l.UNAWARE)continue;let o=a.x-t.x,s=a.y+a.h*.5-t.y;if(o*o+s*s<=r){Qp(e,t,a);return}}if(t.targetId!==-1){let r=n[t.targetId];tm(e,t,r)?e.tick-t.takeoffTick>=Yp&&rm(t,r):nm(t)}else for(let r=0;r<n.length;r++){let i=n[r];if(tm(e,t,i)){t.targetId=i.id,t.takeoffTick=e.tick,Iu(e,b.BIRD_TAKEOFF,i.id,t.x,t.y,0,t.takeoffTick,t.index,i.id);return}}}function tm(e,t,n){if(n.mode!==l.GROUND||!n.grounded)return!1;let r=e.level.birds[t.index].reach??n.w*.5+.25,i=n.x-t.x;if(i>=r||-i>=r)return!1;let a=t.y-.5,o=n.y+n.h;if(o>a+1e-6||a-o>2)return!1;let s=Math.floor(t.x)|0,c=Math.floor(a-D)|0;for(let t=Math.floor(o+D)|0;t<=c;t++)if(N(M(e.level,s,t)))return!1;return!0}function nm(e){e.targetId=-1,e.takeoffTick=-1}function rm(e,t){e.mode=p.FLYING,e.flightTicks=0,e.startX=e.x,e.startY=e.y,e.endX=t.x,e.endY=t.y+t.h,e.ctrlX=(e.startX+e.endX)*.5,e.ctrlY=e.endY}function im(e,t){let n=e.params.birdFlightTicks;t.flightTicks++;let r=t.flightTicks/(n<1?1:n);r>1&&(r=1);let i=1-r,a=i*i,o=2*i*r,s=r*r;t.x=a*t.startX+o*t.ctrlX+s*t.endX,t.y=a*t.startY+o*t.ctrlY+s*t.endY,t.vx=(2*i*(t.ctrlX-t.startX)+2*r*(t.endX-t.ctrlX))/(n*Kp),t.vy=(2*i*(t.ctrlY-t.startY)+2*r*(t.endY-t.ctrlY))/(n*Kp),t.vx>0?t.facing=1:t.vx<0&&(t.facing=-1);let c=e.tick-t.takeoffTick>=18,d=e.creatures;for(let n=0;n<d.length;n++){let r=d[n];if(Zp(r)&&Xp(t,r)){if(r.mode===l.UNAWARE){if(!c)continue;dp(e,u.BIRD,r.id,t.x,t.y,t.takeoffTick),$p(t);return}if(r.mode===l.GROUND){t.mode=p.LANDED,t.targetId=r.id,t.flightTicks=0,t.vx=0,t.vy=0,t.x=r.x,t.y=r.y+r.h+Jp,Iu(e,b.BIRD_LAND,r.id,t.x,t.y,0,t.takeoffTick,t.index,0);return}}}if(t.flightTicks>=n){if(am(e,t))return;Iu(e,b.BIRD_MISS,t.targetId,t.x,t.y,0,t.takeoffTick,t.index,0),$p(t)}}function am(e,t){let n=e.inspectors,r=e.params.playerH,a=i*i;for(let i=0;i<n.length;i++){let o=n[i];if(!kp(o)||o.blindTicks>0)continue;let s=t.x-o.x,c=t.y-(o.y+r);if(!(s*s+c*c>a))return t.mode=p.BLINDING,t.inspectorId=i,t.targetId=-1,t.vx=0,t.vy=0,om(t,o),o.blindTicks=180,Iu(e,b.BIRD_PERCH,-1,t.x,t.y,0,t.takeoffTick,i,t.index),!0}return!1}function om(e,t){e.x=t.x,e.y=t.y+Cp}function sm(e,t){let n=e.creatures[t.targetId];if(n.mode===l.GULP){t.flightTicks++,cm(t,n);return}let r=t.flightTicks>0,i=n.mode===l.GROUND||n.mode===l.UNAWARE&&n.grounded;r||!i?(t.facing=n.facing,$p(t)):cm(t,n)}function cm(e,t){e.x=t.x,e.y=t.y+t.h+Jp,e.facing=t.facing}function lm(e,t){let n=e.inspectors[t.inspectorId];!kp(n)||n.blindTicks<=0?(n.blindTicks=0,t.inspectorId=-1,t.facing=n.facing,$p(t)):(om(t,n),t.facing=n.facing)}function um(e,t){t.flightTicks++,t.x+=t.vx*Kp,t.y+=t.vy*Kp;let n=e.level;(t.x<-3||t.x>n.cols+3||t.y>n.rows+3||t.flightTicks>=240)&&(t.mode=p.GONE,t.targetId=-1)}var dm={name:`bird`,init(){},reset(e,t){if(t!==`restart`)return;let n=e.birds,r=e.level.birds,i=e.creatures[0];for(let e=0;e<n.length;e++){if(!r[e].head)continue;let t=n[e];t.mode=p.LANDED,t.targetId=i.id,t.flightTicks=0,cm(t,i),t.px=t.x,t.py=t.y}},tick(e){let t=e.birds;for(let n=0;n<t.length;n++){let r=t[n];switch(r.px=r.x,r.py=r.y,r.mode){case p.PERCHED:em(e,r);break;case p.FLYING:im(e,r);break;case p.LANDED:sm(e,r);break;case p.LEAVING:um(e,r);break;case p.BLINDING:lm(e,r)}}}},fm=16/(60*n*(60*n)),pm=9/(60*n),mm=fm*60*n*.5,hm=.6,gm={x:.5,y:.5,w:gd,h:_d};function _m(e){return e.mode!==l.DEAD&&e.mode!==l.GONE}function vm(e){let t=e.bones;if(t.length===0)return;let n=e.creatures[0],r=_m(n)&&n.carriedBy===-1,i=!!(e.input&16)&&!(e.prevInput&16),a=n.rod!==-1;for(let e=0;e<t.length;e++)t[e].mode===_.CARRIED&&t[e].holderId===0&&(a=!0);for(let o=0;o<t.length;o++){let s=t[o];if(s.px=s.x,s.py=s.y,s.mode===_.REST)r&&!a&&xm(n,s)&&(s.mode=_.CARRIED,s.holderId=0,s.pickTick=e.tick,a=!0,Iu(e,b.BONE_PICKUP,0,s.x,s.y,0,e.tick,o,0),ym(s,n));else if(s.mode===_.CARRIED){let t=e.creatures[s.holderId];if(!_m(t))continue;ym(s,t),i&&s.pickTick!==e.tick&&(s.mode=_.FLYING,s.vx=t.facing*pm,s.vy=mm,s.kickTick=e.tick,s.kickerId=s.holderId,s.holderId=-1,Iu(e,b.BONE_THROW,s.kickerId,s.x,s.y,0,e.tick,o,t.facing))}else s.mode===_.FLYING&&s.kickTick!==e.tick&&Sm(e,o)}}function ym(e,t){e.x=t.x,e.y=t.y+(t.h-.25<.6?t.h-_d:hm),e.vx=0,e.vy=0}function bm(e){let t=e.bones;for(let n=0;n<t.length;n++)if(t[n].mode===_.FLYING&&t[n].kickTick===e.tick)return!0;return!1}function xm(e,t){let n=e.w/2;return e.x-n<t.x+.3&&e.x+n>t.x-.3&&e.y<t.y+.25&&e.y+e.h>t.y}function Sm(e,t){let r=e.bones[t],i=e.level;gm.x=r.x,gm.y=r.y,A.dx=r.vx*n,A.stepUp=0,A.dx!==0&&ie(i,gm,e.carve)&&(r.vx=0);let a=r.vy,o=a-fm*n;o<-22&&(o=-22),r.vy=o,A.dy=(a+o)*.5*n;let s=le(i,gm,e.carve);if(r.x=gm.x,r.y=gm.y,s){if(A.dy>0){r.vy=0;return}r.mode=_.LANDED,r.vx=0,r.vy=0,Iu(e,b.BONE_LAND,r.kickerId,r.x,r.y,0,r.kickTick,t,0)}else(r.y<-1||pe(i,gm))&&(r.mode=_.SUNK,r.vx=0,r.vy=0,Iu(e,b.BONE_LAND,r.kickerId,r.x,r.y,0,r.kickTick,t,1))}var Cm={name:`bone`,init(){},reset(){},tick:vm};function wm(e){Xu(e);let t=e.creatures[0],n=xp(t),r=e.cords;for(let i=0;i<r.length;i++){let a=r[i],o=n&&yp(t,a.x-.5,a.y,a.x+.5,a.y+1);o&&!a.touching&&Yu(e,i,0),a.touching=o}}var Tm={name:`cord`,init(){},reset(){},tick:wm},Em=.15,Dm={y:.5,kind:o.NONE,tx:0,ty:0};function Om(e,t){let r=e.params.pebbleGravity,i=Dm.y,a=t.y,o=t.vy,s=0;for(;a>i&&s<1e5;){let e=o-r*n;a+=(o+e)*.5*n,o=e,s++}return s<1?1:s}function km(e,t,n){t.surface=n?Dm.kind:o.NONE,t.landTick=n?e.tick+Om(e,t):-1,t.plinkTick=n&&t.surface!==o.WATER?Math.max(t.landTick,t.dropTick+18):-1}function Am(e,t){let n=e.pebbles;for(let r=0;r<n.length;r++){let i=n[r];if(i.mode===m.ARMED&&i.tx===t.supportTx&&i.ty===t.supportTy){i.x=t.x>=i.tx+.5?i.tx+1+Em:i.tx-Em,i.y=i.ty+1,i.px=i.x,i.py=i.y,i.vy=0,i.mode=m.FALLING,i.dropTick=e.tick,i.byId=t.id,km(e,i,_p(e,i.x,i.y,Dm)),Iu(e,b.PEBBLE_DROP,t.id,i.x,i.y,0,i.dropTick,r,i.surface);return}}}function jm(e,t){let r=t.vy,i=r-e.params.pebbleGravity*n;if(t.vy=i,t.y+=(r+i)*.5*n,t.landTick===-1){t.y<-1&&(t.mode=m.SPENT);return}if(e.tick<t.landTick)return;let a=_p(e,t.x,t.py,Dm);!a||t.y>Dm.y+1e-6?km(e,t,a):(t.y=Dm.y,t.vy=0,t.surface=Dm.kind,t.landTick=e.tick,t.plinkTick=t.surface===o.WATER?-1:Math.max(t.landTick,t.dropTick+18),t.surface===o.WATER?(t.mode=m.SPENT,Iu(e,b.SPLASH,-1,t.x,t.y,0,t.dropTick,t.index,0)):t.mode=m.WAITING)}function Mm(e,t){if(t.surface===o.PLASTER){let n=_p(e,t.x,t.y,Dm);if(!n||t.y>Dm.y+1e-6){t.mode=m.FALLING,km(e,t,n);return}}e.tick>=t.plinkTick&&Nm(e,t)}function Nm(e,t){t.mode=m.SPENT,Iu(e,b.PLINK,t.byId,t.x,t.y,0,t.dropTick,t.index,t.surface);let n=vp(e,t.surface);n>0&&up(e,u.PLINK,t.x,t.y,n,t.dropTick)}var Pm={name:`pebble`,init(){},reset(){},tick(e){let t=e.pebbles;if(t.length===0)return;let n=e.creatures;for(let t=0;t<n.length;t++){let r=n[t];r.leftGroundTick!==e.tick||r.leftByJump||gp(e,r.supportTx,r.supportTy)===a.CRACKED&&Am(e,r)}for(let n=0;n<t.length;n++){let r=t[n];r.px=r.x,r.py=r.y,r.mode===m.FALLING&&r.dropTick!==e.tick&&jm(e,r),r.mode===m.WAITING&&Mm(e,r)}}};function Fm(e,t,n){let r=e.creatures[0];return xp(r)&&yp(r,t-.5,n,t+.5,n+1)}var Im={name:`reel`,init(){},reset(){},tick(e){let t=e.reels;for(let n=0;n<t.length;n++){let r=t[n];!r.collected&&Fm(e,r.x,r.y)&&pp(e,n,0)}}},Lm={name:`checkpoint`,init(){},reset(){},tick(e){let t=e.checkpoints;for(let n=e.checkpoint+1;n<t.length;n++){let r=t[n];!r.active&&Fm(e,r.x,r.y)&&mp(e,n,0)}}},Rm={name:`exit`,init(){},reset(){},tick(e){let t=e.exits;for(let n=0;n<t.length;n++){let r=t[n];if(Fm(e,r.x,r.y)){hp(e,n,0);return}}}};function zm(e,t){let n=e.w/2;return e.x-n<t.homeX+.5&&e.x+n>t.homeX-.5&&e.y<t.homeY+1.5&&e.y+e.h>t.homeY}function Bm(e,t){let n=e.rods[t],r=e.creatures[n.holderId],i=e.level,a=r.facing,o=r.y+r.h*Ld,s=r.x+a*Id,c=Math.floor(o+_d*.5)|0,l=Math.floor(r.x)|0,u=Math.floor(s+a*gd*.5)|0;for(let e=l;a>0?e<=u:e>=u;e+=a){if(!Vm(M(i,e,c)))continue;let t=(a>0?e:e+1)-a*gd*.5;(t-r.x)*a<(s-r.x)*a&&(s=t);break}let d=o;if(n.dipped){d=r.y-Rd;let e=Math.floor(s)|0;for(let t=0;t<4&&d<o&&Vm(M(i,e,Math.floor(d)|0));t++)d=Math.floor(d)+1}n.boneX=s,n.boneY=d}function Vm(e){return e===a.SOLID||e===a.CRACKED||e===a.PLASTER}function Hm(e){let t=e.rods,n=e.creatures[0];for(let r=0;r<t.length;r++){let i=t[r];if(i.pboneX=i.boneX,i.pboneY=i.boneY,i.mode===v.STUCK&&(i.settling?xp(n)&&zm(n,i)||(i.settling=!1):xp(n)&&n.rod===-1&&zm(n,i)&&Gd(e,n,r)),i.mode!==v.HELD||i.holderId===-1)continue;let a=e.creatures[i.holderId];a.mode!==l.DEAD&&a.mode!==l.GONE&&Bm(e,r)}}var Um={name:`rod`,init(){},reset(e){let t=e.rods;for(let n=0;n<t.length;n++)Kd(e,n)},tick:Hm},Wm=1e-4;function Gm(e,t){if(!xp(t)||!t.grounded||t.mode!==l.GROUND&&t.mode!==l.UNAWARE)return!1;let n=t.y-e.lowY;if(n>Wm||-n>Wm)return!1;let r=t.w*.5,i=e.low<0?e.x0:e.pivotX,a=e.low<0?e.pivotX:e.x1;return t.x+r>i+Wm&&t.x-r<a-Wm}function Km(e,t){let n=e.creatures;for(let r=0;r<n.length;r++){let i=n[r];i.id!==t.landedId&&Gm(t,i)&&(df(e,i,t.launch),Iu(e,b.SEESAW_LAUNCH,i.id,i.x,i.y,0,-1,t.index,t.launch))}t.low=-t.low,Iu(e,b.SEESAW_FLIP,t.landedId,t.pivotX,t.lowY,0,-1,t.index,t.low)}var qm={name:`seesaw`,init(){},reset(){},tick(e){let t=e.seesaws;for(let n=0;n<t.length;n++){let r=t[n];r.landedId!==-1&&(r.flipTick=e.tick,Km(e,r),r.landedId=-1)}}},Jm=12;function Ym(e){e.mode=g.IDLE,e.timer=0,e.raiseTick=-1}var Xm={name:`sign`,init(){},reset(){},tick(e){let t=e.sign,n=e.creatures[0];if(!xp(n)){t.mode!==g.IDLE&&Ym(t);return}let r=!!(e.input&16)&&!(e.prevInput&16),i=!1;if(r&&n.rod!==-1&&(i=!0,bm(e)||qd(e,n)),(t.mode===g.RAISING||t.mode===g.SHOWN)&&(t.x=n.x,t.y=n.y+n.h*.5,t.facing=n.facing),t.mode===g.RAISING){if(--t.timer>0)return;t.mode=g.SHOWN,t.timer=e.params.signCooldownTicks;let n=qu(e)?0:fp(e,u.SIGN,t.x,t.y,e.params.signRange,t.raiseTick,0);Iu(e,b.SIGN_SHOW,0,t.x,t.y,0,t.raiseTick,0,n)}else{if(t.mode===g.SHOWN||t.mode===g.COOLDOWN){if(--t.timer<=0)Ym(t);else{t.timer<=e.params.signCooldownTicks-Jm&&(t.mode=g.COOLDOWN);return}}r&&!i&&e.level.signEnabled&&(bm(e)||(t.mode=g.RAISING,t.timer=Math.max(18,e.params.signRaiseTicks),t.raiseTick=e.tick,t.x=n.x,t.y=n.y+n.h*.5,t.facing=n.facing,Iu(e,b.SIGN_RAISE,0,t.x,t.y,0,e.tick,0,0)))}}},Zm=n,Qm=.25,$m=.35,eh=8*Zm,th=3*Zm;function nh(e){return e.mode!==l.DEAD&&e.mode!==l.GONE}function rh(e,t,n){t.mode=n,t.modeTick=e.tick}function ih(e,t){let n=e.w*.5;return e.x-n<t.x+.5&&e.x+n>t.x-.5&&e.y<t.y+.7&&e.y+e.h>t.y-.45}function ah(e,t){let n=e.creatures[0];nh(n)&&n.carriedBy===-1&&e.level.nests.length!==0&&ih(n,t)&&(t.wakeTick=e.tick,Iu(e,b.VULTURE_WAKE,n.id,t.x,t.y,n.noticeCause,n.telegraphTick,t.index,n.id),t.x=n.x,t.y=n.y+n.h+Vu,oh(e,t,n))}function oh(e,t,n){let r=e.level.nests,i=0,a=1/0;for(let e=0;e<r.length;e++){let n=r[e].x-t.x,o=r[e].y-t.y,s=n*n+o*o;s<a&&(a=s,i=e)}let o=r[i];Gu(e,n,t.index),Iu(e,b.VULTURE_GRAB,n.id,n.x,n.y,n.noticeCause,n.telegraphTick,t.index,0),rh(e,t,y.CARRY),t.targetId=n.id,t.nestIndex=i,t.flightTicks=0,t.fromX=t.x,t.fromY=t.y,t.toX=o.x,t.toY=o.y+Qm+n.h+Vu,t.ctrlX=(t.fromX+t.toX)*.5,t.ctrlY=(t.fromY>t.toY?t.fromY:t.toY)+2}function sh(e,t){let n=e.creatures[t.targetId];if(!nh(n)||n.carriedBy!==t.index){t.targetId=-1,rh(e,t,y.SWOOP);return}if(t.flightTicks>=60){let r=e.level.nests[t.nestIndex];Ku(e,n,r.x,r.y+Qm),Iu(e,b.VULTURE_DROP,n.id,n.x,n.y,0,n.telegraphTick,t.index,t.nestIndex),rh(e,t,y.DONE),t.targetId=-1;return}t.flightTicks++;let r=t.flightTicks/60,i=1-r,a=i*i,o=2*i*r,s=r*r;t.x=a*t.fromX+o*t.ctrlX+s*t.toX,t.y=a*t.fromY+o*t.ctrlY+s*t.toY}function ch(e,t){let n=e.level.nests[t.nestIndex],r=n.y+$m;t.x=n.x,t.y>r&&(t.y-=th,t.y<r&&(t.y=r))}function lh(e,t){let n=t.homeX-t.x,r=t.homeY-t.y,i=Math.sqrt(n*n+r*r);if(i<=eh){t.x=t.homeX,t.y=t.homeY,t.flightTicks=0,t.wakeTick=-1,rh(e,t,y.PERCHED);return}let a=eh/i;t.x+=n*a,t.y+=r*a}var uh=[qm,Tm,Um,Cm,{name:`vulture`,init(){},reset(){},preTick(e){let t=e.vultures;for(let n=0;n<t.length;n++){let r=t[n];switch(r.px=r.x,r.py=r.y,r.mode){case y.SWOOP:lh(e,r);break;case y.CARRY:sh(e,r);break;case y.DONE:ch(e,r)}}},tick(e){let t=e.vultures;for(let n=0;n<t.length;n++)t[n].mode===y.PERCHED&&ah(e,t[n])}},Pm,dm,Gp,Xm,Im,Lm,Rm],dh={background:13621468,ground:9080724,cracked:10262672,post:13685976,oneWay:11901558,ladder:10390128,plaster:15259056,water:4033533,inspector:2042458,cone:16769357,bird:16765952,reel:2017504,exit:3066993,checkpointOn:15483002,eye:1710618,beliefLine:2503224},fh=.45,ph=.16,mh=42e5;function hh(e,t,n){let r=Math.min(n>0?n:1,2),i=Math.max(1,e)*Math.max(1,t);return i*r*r>42e5&&(r=Math.sqrt(mh/i)),r}var gh=class{renderer;scene=new Vr;hemi;sun;cssWidth=0;cssHeight=0;pixelRatio=1;lastDpr=0;onResize;constructor(e,t){this.onResize=t,this.renderer=new Du({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.scene.background=new zr(dh.background),this.hemi=new Ro(16777215,8952224,1.6),this.scene.add(this.hemi),this.sun=new $o(16777215,1.5),this.sun.position.set(-3,8,6),this.scene.add(this.sun),this.scene.add(this.sun.target),this.syncSize()}syncSize(){let e=window.innerWidth,t=window.innerHeight,n=window.devicePixelRatio||1;return e===this.cssWidth&&t===this.cssHeight&&n===this.lastDpr?!1:(this.cssWidth=e,this.cssHeight=t,this.lastDpr=n,this.pixelRatio=hh(e,t,n),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(e,t,!1),this.onResize(e,t),!0)}render(e){this.syncSize(),this.renderer.render(this.scene,e)}},_h={viewTiles:13,followKX:7,followKY:5,followKYDown:11,lookAheadTiles:3.5,lookK:2.2,lookIdleFrac:.35,lookRefSpeed:9,feetAboveCenter:1.25,airRiseSlack:3.5,glanceTiles:2.6,tiltDeg:4,shakeMax:.3,shakeDecay:2.6},vh=50,yh=16,bh=2.5,xh=class{camera;tuning;centerX=0;centerY=0;trauma=0;look=0;lookOverride=NaN;glance=0;glanceTarget=0;anchorY=0;aspect=16/9;minX=-1e6;minY=-1e6;maxX=1e6;maxY=1e6;time=0;cosT=1;sinT=0;followY=0;feetY=0;framingTarget=0;framing=0;zoomOut=1;zoomOutTarget=1;constructor(e={}){this.tuning={..._h,...e},this.camera=new Zo(-1,1,1,-1,1,vh*2.5),this.applyTilt()}applyTilt(){let e=this.tuning.tiltDeg*(1-this.framing)*Math.PI/180;this.cosT=Math.cos(e),this.sinT=Math.sin(e),this.camera.rotation.set(-e,0,0),this.updateProjection()}setRunFraming(e){this.framingTarget=e}get runFraming(){return this.framingTarget}setViewport(e,t){this.aspect=Math.max(1,e)/Math.max(1,t),this.updateProjection(),this.clampCenter(),this.place()}setBounds(e,t,n,r){this.minX=e,this.minY=t,this.maxX=n,this.maxY=r,this.clampCenter(),this.place()}setGlance(e){this.glanceTarget=+!!e}get glanceAmount(){return this.glance}setLookOverride(e){this.lookOverride=e}setZoomOut(e){this.zoomOutTarget=Math.max(1,e)}get halfHeight(){return this.baseHalfHeight*this.zoomOut}get baseHalfWidth(){return this.baseHalfHeight*this.aspect}get baseHalfHeight(){let e=1+.7*this.framing;return this.tuning.viewTiles*.5/e}get halfWidth(){return this.halfHeight*this.aspect}snap(e,t,n,r=1){let i=this.tuning;this.zoomOut=this.zoomOutTarget=Math.max(1,r),this.updateProjection(),this.updateFraming(this.framingTarget),this.look=n*i.lookAheadTiles*i.lookIdleFrac,this.glance=this.glanceTarget=0,this.anchorY=t,this.feetY=t,this.centerX=this.clampX(e+this.look),this.followY=t-i.feetAboveCenter,this.centerY=this.framedY(),this.trauma=0,this.place()}update(e,t,n,r,i,a,o=!1,s=!1){let c=this.tuning;this.time+=e,this.feetY=n;let l=this.framingTarget,u=o&&l===1,d=Math.min(Math.abs(r)/c.lookRefSpeed,1);if(this.framing!==l){let t=l-this.framing,n=Math.abs(t)<2e-4?l:this.framing+t*(1-Math.exp(-16*e)),r=u?1:l*d;this.updateFraming(Math.max(r,n))}if(this.glance!==this.glanceTarget){let t=this.glanceTarget-this.glance;this.glance=Math.abs(t)<.001?this.glanceTarget:this.glance+t*(1-Math.exp(-12*e))}if(this.zoomOut!==this.zoomOutTarget){let t=this.zoomOutTarget-this.zoomOut,n=l===1?yh:4;this.zoomOut=l===1&&this.framing===1||Math.abs(t)<5e-4?this.zoomOutTarget:this.zoomOut+t*(1-Math.exp(-n*e)),this.updateProjection()}let f=this.lookOverride===this.lookOverride?this.lookOverride:i*c.lookAheadTiles*(c.lookIdleFrac+(1-c.lookIdleFrac)*d);this.look+=(f-this.look)*(1-Math.exp(-c.lookK*e)),a===a?this.anchorY=a:n<this.anchorY?this.anchorY=n:n>this.anchorY+c.airRiseSlack&&(this.anchorY=n-c.airRiseSlack);let p=s?bh:1,m=this.clampX(t+this.look);if(this.centerX+=(m-this.centerX)*(1-Math.exp(-c.followKX*p*e)),l===1){let e=this.halfWidth*.8;this.centerX=Math.min(t+e,Math.max(t-e,this.centerX))}let h=this.anchorY-c.feetAboveCenter,g=(h<this.followY?c.followKYDown:c.followKY)*p;this.followY+=(h-this.followY)*(1-Math.exp(-g*e)),this.centerY=this.framedY(),this.trauma=Math.max(0,this.trauma-c.shakeDecay*e),this.place()}addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}updateFraming(e){this.framing!==e&&(this.framing=e,this.applyTilt())}place(){let e=this.trauma*this.trauma*this.tuning.shakeMax,t=0,n=0;if(e>0){let r=this.time;t=e*(.6*Math.sin(r*41.3)+.4*Math.sin(r*67.9+1.7)),n=e*(.6*Math.sin(r*47.1+.5)+.4*Math.sin(r*59.3+2.9))}let r=this.centerX+t,i=this.centerY+n*(1-this.framing),a=this.cosT*vh;this.camera.position.set(r,i+this.sinT*vh,a),this.camera.updateMatrixWorld()}updateProjection(){let e=this.halfHeight*this.cosT,t=this.halfWidth;this.camera.left=-t,this.camera.right=t,this.camera.top=e,this.camera.bottom=-e,this.camera.updateProjectionMatrix()}clampX(e){let t=this.halfWidth;return this.maxX-this.minX<=t*2?(this.minX+this.maxX)*.5:Math.min(Math.max(e,this.minX+t),this.maxX-t)}framedY(){let e=this.halfHeight,t=this.maxY-this.minY<=e*2?(this.minY+this.maxY)*.5:Math.min(Math.max(this.followY,this.minY+e),this.maxY-e),n=this.feetY+e,r=n+(this.anchorY+e-this.tuning.glanceTiles-n)*this.glance,i=t+(r-t)*this.framing;return this.framingTarget===1?Math.min(r,i):i}clampCenter(){this.centerX=this.clampX(this.centerX),this.centerY=this.framedY()}},Sh=`"Arial Black", "Arial Rounded MT Bold", "Helvetica Neue", Helvetica, system-ui, sans-serif`,Ch=768,wh=128,Th=Ch/wh,Eh={fill:`#ffffff`,heightTiles:1.3,life:.9,rise:.8,pop:!0,tilt:-.08,screen:!1},Dh={fill:`#fdfdfd`,heightTiles:.9,life:1/0,rise:0,pop:!1,tilt:0,screen:!1},Oh={fill:`#ffffff`,heightTiles:2.2,life:2,rise:0,pop:!0,tilt:0,screen:!0},kh=.2,Ah=.25,jh=class{slots=[];next=0;constructor(e,t=12){for(let n=0;n<t;n++){let t=document.createElement(`canvas`);t.width=Ch,t.height=wh;let n=t.getContext(`2d`);if(!n)throw Error(`2D canvas unavailable`);let r=new Ga(t);r.minFilter=He,r.generateMipmaps=!1;let i=new Ki({map:r,transparent:!0,depthTest:!1,depthWrite:!1}),a=new oa(i);a.visible=!1,a.renderOrder=20,e.add(a),this.slots.push({sprite:a,material:i,canvas:t,ctx:n,texture:r,text:``,fill:``,style:Eh,active:!1,age:0,x:0,y:0,used:0})}}show(e,t,n,r,i=!1){if(i)for(let e=0;e<this.slots.length;e++)this.slots[e].active&&this.slots[e].style===r&&this.hide(e);let a=-1;for(let e=0;e<this.slots.length;e++){let t=(this.next+e)%this.slots.length;if(!this.slots[t].active){a=t;break}}for(let e=0;a<0&&e<this.slots.length;e++){let t=(this.next+e)%this.slots.length;this.slots[t].style.life!==1/0&&(a=t)}a<0&&(a=this.next),this.next=(a+1)%this.slots.length;let o=this.slots[a];return(o.text!==e||o.fill!==r.fill)&&this.draw(o,e,r.fill),o.style=r,o.active=!0,o.age=0,o.x=t,o.y=n,o.material.rotation=r.tilt,o.material.opacity=1,o.sprite.visible=!0,a}move(e,t,n){let r=this.slots[e];r&&(r.x=t,r.y=n)}owns(e,t){let n=this.slots[e];return!!(n&&n.active&&n.style===t)}widthTiles(e){let t=this.slots[e];return t?t.used*Th*t.style.heightTiles:0}hide(e){let t=this.slots[e];t&&(t.active=!1,t.sprite.visible=!1)}hideAll(){for(let e=0;e<this.slots.length;e++)this.hide(e)}update(e,t,n,r=1){for(let i=0;i<this.slots.length;i++){let a=this.slots[i];if(!a.active)continue;a.age+=e;let o=a.style;if(a.age>=o.life){this.hide(i);continue}let s=1;if(o.pop&&a.age<kh){let e=a.age/kh-1;s=1+2.7*e*e*e+1.7*e*e}let c=o.screen?r:1,l=o.heightTiles*s*c;a.sprite.scale.set(l*Th,l,1);let u=o.screen?t:0,d=o.screen?n:0;a.sprite.position.set(u+a.x*c,d+(a.y+o.rise*a.age)*c,1.5);let f=o.life-a.age;a.material.opacity=f<Ah?f/Ah:1}}draw(e,t,n){let r=e.ctx;r.clearRect(0,0,Ch,wh);let i=92;r.font=`900 ${i}px ${Sh}`;let a=r.measureText(t).width;a>728&&(i=Math.floor(i*728/a),r.font=`900 ${i}px ${Sh}`),r.textAlign=`center`,r.textBaseline=`middle`,r.lineJoin=`round`,r.lineWidth=Math.max(6,i*.2),r.strokeStyle=`#111111`,r.fillStyle=n;let o=Ch/2,s=wh/2+i*.04;r.strokeText(t,o,s),r.fillText(t,o,s),e.text=t,e.fill=n,e.used=Math.min(a,728)/Ch,e.texture.needsUpdate=!0}dispose(){for(let e of this.slots)e.texture.dispose(),e.material.dispose(),e.sprite.removeFromParent()}},Mh=6,Nh=.07,Ph=.5,Fh=.55,Ih=null;function Lh(){if(!Ih){let e=document.createElement(`canvas`);e.width=16,e.height=1;let t=e.getContext(`2d`);t&&(t.fillStyle=`#fff`,t.fillRect(0,0,10,1)),Ih=new Ga(e),Ih.wrapS=Ie,Ih.magFilter=ze,Ih.repeat.set(Mh/Ph,1)}return Ih}var Rh=class{mesh;material;constructor(){let e=Lh().clone();e.needsUpdate=!0,this.material=new pa({color:dh.beliefLine,map:e,transparent:!0,opacity:Fh,depthWrite:!1}),this.mesh=new Ta(new eo(Mh,Nh),this.material),this.mesh.renderOrder=5,this.mesh.visible=!1}show(e,t,n,r){let i=e+(n<0?-1:1)*3*.5;this.mesh.position.set(i,t,.35);let a=this.material.map;a&&(a.offset.x=(i-Mh*.5)/Ph);let o=Math.min(Math.max(r,0),1);this.material.opacity=Fh*(1-o)*(1-o*.3),this.mesh.visible=this.material.opacity>.01}hide(){this.mesh.visible=!1}dispose(){this.material.map?.dispose(),this.material.dispose(),this.mesh.geometry.dispose()}};function zh(){return{sleepwalk:!1,sleepwalker:!1,lookX:NaN,lookY:NaN,preyX:NaN,preyY:NaN,tongue:!1,wag:!1,saddle:!1,seated:!1,seatX:0,holdRod:!1,carried:!1,holdBone:!1,grounded:!0,vx:0,vy:0,stepFrac:0,stepLen:.9,worry:0}}function Bh(e){e.sleepwalk=!1,e.sleepwalker=!1,e.lookX=NaN,e.lookY=NaN,e.preyX=NaN,e.preyY=NaN,e.tongue=!1,e.wag=!1,e.saddle=!1,e.seated=!1,e.seatX=0,e.holdRod=!1,e.carried=!1,e.holdBone=!1,e.grounded=!0,e.vx=0,e.vy=0,e.stepFrac=0,e.stepLen=.9,e.worry=0}var Y=`#30231b`,Vh=`#fff0d1`;function Hh(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r.lineCap=`round`,r.lineJoin=`round`,r}function Uh(e,t,n){let r=new Ga(e.canvas);r.colorSpace=an,r.generateMipmaps=!1,r.minFilter=He;let i=new pa({map:r,transparent:!0,depthWrite:!1});return new Ta(new eo(t,n),i)}var Wh=new Map;function X(e,t,n,r=Y,i=2){let a=Wh.get(t);a||(a=new Path2D(t),Wh.set(t,a)),n&&(e.fillStyle=n,e.fill(a)),r&&(e.lineWidth=i,e.strokeStyle=r,e.stroke(a))}function Gh(e,t,n,r,i,a,o=0,s=``,c=2){e.beginPath(),e.ellipse(t,n,r,i,o,0,Math.PI*2),e.fillStyle=a,e.fill(),s&&(e.lineWidth=c,e.strokeStyle=s,e.stroke())}function Kh(e,t,n,r,i,a,o,s,c){e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(r,i,a,o),e.lineWidth=c,e.strokeStyle=s,e.stroke()}var qh=160;function Jh(e,t,n,r=qh){let i=Hh(Math.round(e*r),Math.round(t*r));i.save(),i.translate(i.canvas.width/2,i.canvas.height/2),i.scale(r/100,r/100),n(i),i.restore();let a=new Ga(i.canvas);return a.colorSpace=an,a.generateMipmaps=!1,a.minFilter=He,{texture:a,w:e,h:t}}function Yh(e,t=1){let n=new pa({map:e.texture,transparent:!0,opacity:t,depthWrite:!1,side:2}),r=new Ta(new eo(e.w,e.h),n);return r.renderOrder=6,r}var Xh=.78,Zh=.34;function Qh(e){X(e,`M-22 -5 Q-25 -14 -32 -12 Q-40 -9 -35 -2 Q-41 5 -33 10 Q-26 12 -22 4 L22 4 Q26 12 33 10 Q41 5 35 -2 Q40 -9 32 -12 Q25 -14 22 -5Z`,`#f4e7c6`,Y,2.6),X(e,`M-20 2 L20 2 M30 7 Q35 6 36 2 M-30 7 Q-35 6 -36 2`,``,`#cdb88e`,1.6),X(e,`M-31 -9 Q-35 -7 -34 -4`,``,`#fffbe9`,1.6)}function $h(e){X(e,`M-97 -4 L-62 -5 L96 -1.6 L96 1.6 L-62 5 L-97 4Z`,`#a47641`,Y,1.6),X(e,`M-97 -5 L-70 -6 L-70 6 L-97 5Z`,`#d4ae74`,Y,1.5),X(e,`M-92 -5 L-92 5 M-84 -6 L-84 6 M-76 -6 L-76 6`,``,`#9c7a4a`,1),Gh(e,-58,4,6,6,`#eda733`,0,Y,1.5),Gh(e,-58,4,2,2,Y);for(let t=0;t<4;t++)Gh(e,-20+t*32,-3.2+t*.5,1.5,1.5,Vh,0,Y,.8)}var eg=1.6,tg=.8;function ng(e){X(e,`M44 -6 L48 -30 M52 -6 L52 -31 M44 -30 Q48 -36 52 -31 L56 -30 M48 -30 L48 -38 M52 -31 L52 -38 M56 -30 L56 -38`,``,Y,3.6),X(e,`M44 -6 L48 -30 M52 -6 L52 -31 M44 -30 Q48 -36 52 -31 L56 -30 M48 -30 L48 -38 M52 -31 L52 -38 M56 -30 L56 -38`,``,`#d9d2c2`,1.6),X(e,`M-68 -10 Q-70 22 -40 34 Q0 42 40 34 Q70 22 68 -10 Q50 4 0 5 Q-50 4 -68 -10Z`,`#8a6440`,Y,2.6),X(e,`M-66 -10 Q-40 -20 0 -20 Q40 -20 66 -10 Q50 2 0 3 Q-50 2 -66 -10Z`,`#4e3624`,Y,2);let t=`M-62 4 L-20 26 M-50 -6 L10 30 M-30 -4 L40 24 M0 -2 L60 10 M-64 12 L30 -4 M-40 28 L50 -6 M-10 34 L66 0 M-58 20 L-8 -4`;X(e,t,``,`#5d4128`,2.2),X(e,t,``,`#b88a58`,1),X(e,`M-72 -12 L-60 -4 M70 -14 L58 -4 M-30 36 L-38 44 M24 38 L34 44`,``,Y,2.4),X(e,`M-72 -12 L-60 -4 M70 -14 L58 -4 M-30 36 L-38 44 M24 38 L34 44`,``,`#b88a58`,1)}var rg=1.8,ig=.8;function ag(e){X(e,`M-86 4 Q-40 -2 0 0 Q40 -2 82 -6 Q88 -2 84 4 Q40 8 0 10 Q-40 12 -84 14 Q-90 9 -86 4Z`,`#7a5a3a`,Y,2.4),X(e,`M-60 6 Q-30 4 -10 6 M20 4 Q40 2 60 0`,``,`#a17a50`,1.4),X(e,`M40 -2 Q52 -18 66 -22`,``,Y,4.4),X(e,`M40 -2 Q52 -18 66 -22`,``,`#7a5a3a`,2.2),X(e,`M66 -22 Q76 -30 84 -22 Q76 -16 66 -22Z`,`#9aa36a`,Y,1.4),X(e,`M-50 12 Q-56 22 -52 28`,``,Y,3.4),X(e,`M-50 12 Q-56 22 -52 28`,``,`#7a5a3a`,1.6);for(let t=0;t<2;t++)e.save(),e.translate(-62+t*20,-5+t),e.rotate(t===0?.12:-.3),e.scale(.42,.42),Qh(e),e.restore();X(e,`M14 2 L44 0 Q46 20 40 34 Q30 26 22 34 Q14 20 14 2Z`,`#fffaf0`,Y,1.8),X(e,`M16 10 L44 8 M17 20 L44 18 M22 2 L22 30 M32 1 L32 28 M41 0 L40 30`,``,`#c9574a`,1.4)}var og=.84,sg=1/3;function cg(e,t){let n=e=>Math.sin(t*12.9898+e*78.233)*1.6;e.lineCap=`round`,e.strokeStyle=`rgba(64,58,52,0.85)`;for(let t=0;t<2;t++){e.lineWidth=t===0?2.1:1.1;for(let r of[-32,32])e.beginPath(),e.moveTo(r+n(r+t),-18+t),e.lineTo(r+n(r+t+3)*.7,18-t*2),e.stroke();e.beginPath(),e.moveTo(-36+n(t+7),n(t+9)*.6),e.quadraticCurveTo(0,1.5+n(t+11),36+n(t+13),n(t+15)*.6),e.stroke()}e.lineWidth=.9,e.strokeStyle=`rgba(64,58,52,0.45)`;for(let t=0;t<4;t++){let r=-22+t*14+n(t+20);e.beginPath(),e.moveTo(r,6),e.lineTo(r+6,2),e.stroke()}}var lg=2.8,ug=2.5,dg=-.065,fg=.66;function pg(e){X(e,`M -9 -3 Q -6 -8 -1 -6 Q 4 -9 9 -5 Q 13 -2 10 4 Q 8 7 7 6 Q 8 0 5 -1 Q 3 -2 3 0 Q 3 5 0 7 Q -2 8 -2 6 Q -1 0 -4 0 Q -7 -1 -9 2 Q -11 2 -9 -3 Z`,yg,Y,1.9)}var mg=`#895941`,hg=`#795267`,gg=`#443744`,_g=`#efa39b`,vg=`#f8e5bc`,yg=`#eeb94d`;function bg(e,t){e.save(),e.translate(-10,-18),e.rotate(t),X(e,`M 9 1 C 17 23 -5 49 -38 60 Q -41 61 -38 54 Q -52 62 -49 55 L -41 45 Q -55 52 -52 45 Q -45 15 -19 0 Z`,hg,Y,2.9),X(e,`M -37 53 Q -20 40 -13 28 M -44 45 Q -29 33 -25 23`,``,`#443842`,2),X(e,`M 8 3 C -2 -14 -27 -8 -34 11 Q -39 18 -36 22 Q -38 28 -41 34 Q -31 34 -25 27 Q -28 36 -24 38 Q -14 33 -8 25 Q -9 30 -5 31 Q 14 18 8 3 Z`,mg,Y,2.7),X(e,`M -28 3 Q -18 -7 -8 0 M -30 14 Q -26 16 -22 10 M -19 17 Q -16 19 -12 13`,``,`#c28c65`,2.2),e.restore()}function xg(e,t,n,r){e.save(),e.translate(t?2:-13,-14),e.scale(t?-.81:1,t?.83:1),e.rotate(n),e.translate(-36,-9),e.rotate(r),X(e,`M 7 -11 C -10 -18 -34 -24 -57 -34 Q -66 -38 -64 -30 Q -63 -24 -49 -15 Q -71 -23 -72 -16 Q -72 -10 -48 -1 Q -67 -6 -66 1 Q -63 8 -41 11 Q -54 12 -51 17 Q -47 23 -25 19 Q -12 23 2 13 L 14 1 Z`,t?`#5a4650`:hg,Y,2.9),X(e,`M -49 -15 Q -37 -7 -26 -5 M -48 -1 Q -34 6 -23 5 M -41 11 Q -32 13 -24 12`,``,t?gg:`#8d6473`,2.1),e.rotate(-r),e.translate(36,9),X(e,`M 6 6 C 9 -14 -11 -22 -33 -24 Q -43 -24 -52 -30 Q -57 -26 -46 -16 Q -55 -19 -55 -13 Q -52 -7 -40 -4 Q -47 -3 -44 1 Q -36 8 -22 7 Q -25 14 -16 15 Q -1 16 6 6 Z`,t?`#795543`:mg,Y,2.7),X(e,`M -37 -20 Q -24 -21 -14 -15 M -33 -10 Q -26 -5 -21 -8`,``,t?`#a27b5d`:`#c28c65`,2),e.restore()}function Sg(e,t,n,r){e.save(),e.translate(t,n?r?76:fg*100:48),e.scale(r?-.83:1,1),X(e,n?`M -5 -48 Q -7 -31 -4 -23 Q -7 -11 -7 -4 L -3 2 L 1 -3 Q -1 -15 2 -23 Q 5 -37 5 -49 Z`:`M -5 -25 Q -6 -13 -4 -8 L -7 -2 L -2 2 L 3 -3 Q 0 -10 5 -23 Z`,r?`#cb9447`:yg,Y,2.3),X(e,n?`M -6 -5 Q -14 -5 -13 0 Q -12 4 -9 5 Q -10 0 -6 0 Q -2 1 -1 6 Q 3 5 3 0 Q 6 0 9 5 Q 12 -2 4 -5 Z`:`M -5 -6 Q -12 -6 -13 -1 Q -13 3 -10 3 Q -9 -1 -6 -1 Q -2 -3 -1 5 Q 2 6 3 3 L 3 -1 Q 7 -2 9 4 Q 14 3 11 -2 Q 8 -7 1 -6 Z`,r?`#d49b48`:yg,Y,2.2),Kh(e,-3,-12,-1,-10,1,-11,`#a27145`,1.5),e.restore()}function Cg(e,t,n,r,i,a,o){function s(){e.beginPath(),e.moveTo(6,-15),e.bezierCurveTo(-15,-37,4,n+24,t-7,n+15),e.bezierCurveTo(t-2,n+9,t-1,n+7,t,n+5)}for(let[t,n]of[[Y,18],[_g,13]])s(),e.strokeStyle=t,e.lineWidth=n,e.stroke();if(Kh(e,0,-30,2,-30,5,-32,`#af706e`,1.4),e.save(),e.translate(t,n),e.rotate(r?.31:i>0?-.12*i:a*.24+o),X(e,`M -11 -9 Q -24 -32 -31 -25 Q -27 -34 -18 -22 L -9 -10 M -8 -12 Q -15 -31 -21 -32 Q -13 -34 -7 -15 M -13 -7 Q -30 -22 -34 -14 Q -34 -25 -15 -12`,``,Y,2.2),X(e,`M -20 2 C -21 -13 -9 -21 3 -19 C 18 -17 24 -6 19 5 Q 18 15 6 18 Q -6 24 -15 15 Q -10 14 -9 12 Q -21 12 -20 2 Z`,_g,Y,2.8),X(e,`M -16 -4 Q -14 -14 -5 -15 M -14 6 Q -11 6 -9 4`,``,`#f4b9ad`,2.1),r)Kh(e,8,-8,13,-3,17,-9,Y,2.4),Kh(e,-6,-4,0,2,7,-6,Y,2.8),Kh(e,-8,-10,-4,-13,1,-12,Y,2.1);else{let t=i>0;Gh(e,13,-7,6.4,t?10.5:7.7,Vh,-.13,Y,1.9),Gh(e,t?14:14.8,t?-3:-3.9,2.2,3.9,Y),Gh(e,-.8,-4.6,8.7,t?13:9.7,Vh,.13,Y,2.2),Gh(e,t?1:2.7,t?-.6:-1.5+2*a,3.2,t?5.1:4.1,Y),Gh(e,t?.8:2.3,t?-2.7:-3+a,1.1,1.45,`#fff6df`),t?(Kh(e,-10,-20,-6,-28,1,-24,Y,3.2),Kh(e,9,-21,13,-27,19,-21,Y,2.5)):(X(e,`M -10 -6 Q -10 -19 0 -16 Q 5 -14 8 -7 Q 3 -2 -9 -2 Z`,_g,Y,2.1),Kh(e,9,-14,14,-15,19,-10,Y,2.5))}e.save(),e.translate(11,6),e.rotate(i*.62),X(e,`M -3 0 Q 12 2 31 8 C 22 18 1 16 -3 6 Z`,`#c88c45`,Y,2),i>0&&X(e,`M 0 3 Q 15 6 28 8 Q 11 15 0 7 Z`,`#773e3e`,Y,1.5),e.restore(),X(e,`M 8 1 Q 17 -5 27 -1 C 46 2 48 18 41 30 Q 39 32 39 25 Q 37 11 21 12 Q 8 13 7 8 Q 6 5 8 1 Z`,yg,Y,2.7),X(e,`M 16 1 Q 32 -3 38 9`,``,`#ffe39a`,2.2),Gh(e,18,3,2.7,1.5,Y,-.25),e.restore()}function wg(e,t){let n=t<4,r=t>=4&&t<7,i=t>=7&&t<19,a=t>=19,o=r?[.5,1,.72][t-4]:0,s=(t-7)*Math.PI/6,c=i?Math.sin(s):0,l=n?t/3:0,u=a?[0,.15,.65,1,.35][t-19]:0,d=i||r,f=r?[.04,.93,.62][t-4]:.13+c*.8;d&&xg(e,!0,f*.76+.32,i?-.18*Math.cos(s-.4):0),Sg(e,-15,d,!0),X(e,`M -16 2 Q -32 14 -52 36 Q -55 43 -48 42 L -34 37 Q -45 49 -37 48 Q -20 43 -7 29 Z`,gg,Y,2.7),Sg(e,d?dg*100:10,d,!1),e.save(),e.translate(0,d?-3*c:-2*l),X(e,`M -37 -2 C -38 -22 -23 -35 -5 -29 Q 12 -29 26 -15 C 38 -1 33 26 22 36 Q 16 42 7 37 L 3 41 Q -4 39 -9 33 Q -29 33 -36 15 Z`,mg,Y,3.1),X(e,`M 5 -18 Q 21 -21 29 -10 Q 39 11 22 35 Q 15 40 8 33 Q 2 38 -3 33 Q -12 17 -4 1 Z`,vg,Y,2.3),X(e,`M 8 29 Q 14 33 18 29 M 20 22 Q 24 21 25 17`,``,`#c3a787`,1.8),Cg(e,n?22:r?24-o*6:a?23+5*u:32,n?-51+2*l:r?-56-22*o:a?-70+17*u:-70+3*c,n,o,u,i?c*.065:0),X(e,`M -17 -17 Q -24 -27 -14 -32 Q -18 -38 -10 -39 Q -5 -40 -2 -34 Q 1 -29 6 -28 Q 13 -25 16 -30 Q 21 -35 25 -30 Q 28 -26 26 -22 Q 34 -24 34 -17 Q 35 -9 27 -6 Q 28 -12 25 -13 Q 22 -2 15 -3 Q 12 -4 11 -10 Q 3 -4 -2 -9 Q -6 -13 -6 -17 Q -12 -12 -17 -17 Z`,Vh,Y,2.5),X(e,`M -7 -29 Q -5 -23 -2 -23 M 17 -23 Q 19 -17 23 -17`,``,`#c7ac90`,1.7),e.save(),e.translate(22,-12),e.rotate(a?-u*1.51:i?.13+.11*c:.08),X(e,`M -2 -1 Q 4 0 5 5 Q 5 13 14 27 Q 7 29 -5 35 Q -10 22 -8 13 Q -6 6 -6 1 Z`,`#fff2ce`,Y,2),X(e,`M -6 29 Q -1 27 8 24 M -2 3 Q -4 12 -2 17`,``,`#b08a74`,1.6),X(e,`M -6 0 Q -10 -7 -4 -8 Q 2 -7 3 -2 Q 3 2 -2 4 Z`,`#f9dfac`,Y,1.8),e.restore(),d?xg(e,!1,f,i?-.24*Math.cos(s):0):bg(e,n?-.05+l*.035:.08),u>.1&&(e.save(),e.translate(16+u*10,-2-u*13),e.rotate(-u*.58),X(e,`M -9 8 Q -7 17 4 12 Q 11 10 20 2 Q 23 -2 19 -2 L 15 0 Q 19 -4 16 -5 Q 12 -7 6 -2 L 0 -1 Z`,mg,Y,2.1),e.restore()),e.restore()}var Tg=48,Eg=3,Dg=.09,Og=.05,kg=.85,Ag=.4,jg=.92,Mg=.3,Ng=1.75,Pg=1.3,Fg=.49*Pg,Ig=.78*Pg,Lg=.18,Rg=.58,zg=.72,Bg={...Eh,heightTiles:.72,life:.9,rise:1,tilt:0},Vg={...Bg,fill:`#ffe08a`},Hg={...Bg,fill:`#7fc4ff`,tilt:.06},Ug={...Bg,fill:`#ffd9b0`,tilt:-.08,life:.45},Wg={...Bg,fill:`#f2b8a8`,heightTiles:.9,tilt:.1},Gg={...Bg,fill:`#e8e2d6`,heightTiles:.6,tilt:-.1},Kg={...Bg,fill:`#e8e2d6`,heightTiles:.8,tilt:.12},qg={...Bg,fill:`#cfe3ff`,heightTiles:.6,life:1.6,rise:.6},Jg=1.5,Yg=98,Xg=12;function Zg(e){return 7+Math.floor(e*12/26)%12}var Qg=[8,13,19,41,48];function $g(e){if(e<10)return 7+Math.min(3,Math.floor(e/2));let t=(e-10)%104;for(let e=0;e<Qg.length;e++)if(t<Qg[e])return 19+e;return 19}var e_=.45,t_=.2,n_=.2,r_=.6,i_=.12,a_=.15,o_=.436;function s_(e,t){let n=new eo(e.w*.5,e.h),r=n.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setX(e,r.getX(e)*.5+t*.5);return n}function c_(e,t,n,r,i,a){let o=r-t,s=i-n;e.position.x=(t+r)*.5,e.position.y=(n+i)*.5,e.scale.set(Math.max(.001,Math.sqrt(o*o+s*s)),a,1),e.rotation.z=Math.atan2(s,o)}var l_=class{texts;rig;rodGrip;group=new Mr;disposables=[];rungs=[];bones=[];boneSpin=[];boneHalves=[];boneBreak=[];rods=[];vultures=[];vultureFrames=[];time=0;constructor(e,t,n,r,i){this.texts=n,this.rig=r,this.rodGrip=i,e.add(this.group);let o=t.level,c=!1;for(let e=0;e<o.tiles.length&&!c;e++)c=o.tiles[e]===a.LADDER;if(c){let e=[];for(let t=0;t<Eg;t++){let n=Jh(og,sg,e=>cg(e,t),192);e.push(n),this.disposables.push(n.texture)}for(let n=0;n<t.creatures.length;n++){if(t.creatures[n].kind===s.DOG)continue;let r={id:n,meshes:[],material:new pa({map:e[0].texture,transparent:!0,opacity:jg,depthWrite:!1}),state:0,shown:0,x:0,base:0,t:0,age:new Float32Array(Tg),dy:new Float32Array(Tg),vy:new Float32Array(Tg),spin:new Float32Array(Tg),kick:-1};this.disposables.push(r.material);let i=[r.material];for(let t=1;t<Eg;t++){let n=r.material.clone();n.map=e[t].texture,i.push(n),this.disposables.push(n)}for(let t=0;t<Tg;t++){let n=Yh(e[0]);n.material.dispose(),n.material=i[t*7%Eg],n.visible=!1,n.renderOrder=5,this.disposables.push(n.geometry),this.group.add(n),r.meshes.push(n)}this.rungs.push(r)}for(let t=0;t<o.cols;t++)for(let n=0;n+1<o.rows;n++){if(o.tiles[n*o.cols+t]!==a.LADDER||o.tiles[(n+1)*o.cols+t]!==a.EMPTY)continue;let r=Yh(e[1],Mg);r.position.set(t+.5,n+1+sg*.5,.02),r.renderOrder=5,this.disposables.push(r.geometry,r.material),this.group.add(r)}}let l=t.bones.length>0||t.rods.length>0?Jh(Xh,Zh,Qh):null;l&&this.disposables.push(l.texture);for(let e=0;e<t.bones.length;e++){let e=Yh(l);e.renderOrder=8,this.disposables.push(e.geometry,e.material),this.group.add(e),this.bones.push(e),this.boneSpin.push(0);let t=Yh(l);t.geometry.dispose(),t.geometry=s_(l,0);let n=new Ta(s_(l,1),t.material);for(let e of[t,n])e.renderOrder=8,e.visible=!1,this.group.add(e);this.disposables.push(t.geometry,n.geometry,t.material),this.boneHalves.push([t,n]),this.boneBreak.push(-1)}if(t.rods.length>0){let e=Jh(2,.2,$h),n=new Ya(1,1,.01);this.disposables.push(e.texture,n);for(let r=0;r<t.rods.length;r++){let t=Yh(e);t.geometry.dispose(),t.geometry=new eo(1,1);let r=new pa({color:Y,transparent:!0,opacity:.85});this.disposables.push(r);let i=new Ta(n,r);i.renderOrder=8;let a=Yh(l);a.renderOrder=8,this.disposables.push(t.geometry,t.material,a.geometry,a.material),this.group.add(i,t,a),this.rods.push({rod:t,line:i,bone:a,fade:1,bx:0,by:0,dipped:!1,easeFrom:0,easeT:1})}}if(o.nests.length>0){let e=Jh(eg,tg,ng);this.disposables.push(e.texture);for(let t of o.nests){let n=Yh(e);n.position.set(t.x,t.y+tg*.5-.04,.05),n.renderOrder=5,this.disposables.push(n.geometry,n.material),this.group.add(n)}}if(t.vultures.length>0){for(let e=0;e<24;e++){let t=Jh(lg,ug,t=>wg(t,e),128);this.vultureFrames.push(t.texture),this.disposables.push(t.texture)}let e={texture:this.vultureFrames[0],w:lg,h:ug},n=Jh(rg,ig,ag),r=Jh(.29,.2,pg,160);this.disposables.push(n.texture,r.texture);for(let i of t.vultures){let t=Yh(e);t.name=`fastidious-diner`,t.renderOrder=6;let a=Yh(n);a.position.set(i.homeX,i.homeY-.48,.66),a.name=`diner-perch`,a.renderOrder=5;let s=Yh(r);s.name=`diner-scarf-grip`,s.visible=!1,s.renderOrder=9,this.disposables.push(t.geometry,t.material,a.geometry,a.material,s.geometry,s.material),this.group.add(a,t,s);let c=o.start.x<i.homeX?-1:1;this.vultures.push({bird:t,branch:a,grip:s,face:c,frame:-1,landingFromY:NaN,zzz:Jg*.4})}}}snap(){for(let e of this.rungs){e.state=0,e.shown=0;for(let t of e.meshes)t.visible=!1}for(let e=0;e<this.boneSpin.length;e++)this.boneSpin[e]=0,this.boneBreak[e]=-1,this.boneHalves[e][0].visible=!1,this.boneHalves[e][1].visible=!1;for(let e of this.rungs)e.kick=-1;for(let e of this.vultures)e.landingFromY=NaN,e.zzz=Jg*.4;for(let e of this.rods)e.fade=1,e.dipped=!1,e.easeFrom=0,e.easeT=1}easeRods(e,t,n){for(let r=0;r<this.rods.length;r++){let i=e.rods[r],a=this.rods[r],o=i.pboneY+(i.boneY-i.pboneY)*t;i.dipped!==a.dipped&&(a.dipped=i.dipped,i.mode===v.HELD&&(o=i.boneY,a.easeFrom=a.by-o,a.easeT=0)),a.easeT=Math.min(1,a.easeT+n/t_);let s=a.easeT;a.bx=i.pboneX+(i.boneX-i.pboneX)*t,a.by=o+a.easeFrom*(1-s*s*(3-2*s)),a.easeT>=1&&(a.easeFrom=0)}}rodBoneX(e){return this.rods[e].bx}rodBoneY(e){return this.rods[e].by}onEvent(e,t){switch(t.type){case b.NOTICE:{let e=this.rungSlot(t.actor);if(e&&e.state===1&&e.shown>0){e.state=2,e.t=0,e.material.opacity=jg;for(let t=0;t<e.shown;t++)e.dy[t]=0,e.vy[t]=0,e.spin[t]=3*Math.sin(t*2.3+1.1);this.texts.show(`CLATTER!`,e.x+1.3,e.base+e.shown/3-.6,Gg)}break}case b.GHOST_CLIMB:{if(t.a!==0)break;let e=this.rungSlot(t.actor);e&&(e.kick=0),this.texts.show(`HUP!`,t.x-.7*(t.b||1),t.y+.4,Kg);break}case b.BONE_PICKUP:{let n=e.creatures[t.actor];n&&this.texts.show(`GOT IT!`,n.x,n.y+n.h+.8,Vg);break}case b.BONE_THROW:{let n=e.creatures[t.actor];n&&this.texts.show(`HUP!`,n.x+.7*t.b,n.y+n.h+.6,Vg);break}case b.BONE_LAND:{let n=e.bones[t.a],r=n?n.x:t.x,i=n?n.y:t.y;t.b===1?this.texts.show(`SPLOOSH!`,r,Math.max(0,i)+.8,Hg):this.texts.show(`CRACK!`,r,i+.7,Vg);break}case b.FETCH:{let n=e.creatures[t.actor];n&&this.texts.show(t.b===1?`BONE!`:`FETCH!`,n.x,n.y+n.h+.6,Ug);break}case b.ROD_GRAB:{let n=e.creatures[t.actor];n&&this.texts.show(`GOT IT!`,n.x,n.y+n.h+.8,Vg);break}case b.DIP:this.texts.show(`DIP!`,t.x,t.y+.5,Vg);break;case b.VULTURE_WAKE:{let n=e.vultures[t.a];n&&this.texts.show(`SKREEE!`,n.homeX+1.4,n.homeY+1.5,Wg),this.rig.addTrauma(.2);break}case b.VULTURE_GRAB:{let n=e.creatures[t.actor];n&&this.texts.show(`DINNER!`,n.x-1.6,n.y+n.h*.4,Wg),this.rig.addTrauma(.25);break}case b.VULTURE_DROP:this.texts.show(`PLOP!`,t.x,t.y+1.2,Wg)}}update(e,t,n){this.time+=n;for(let r=0;r<this.rungs.length;r++)this.updateRungs(e,this.rungs[r],t,n);for(let r=0;r<this.bones.length;r++)this.updateBone(e,r,t,n);for(let t=0;t<this.rods.length;t++)this.updateRod(e,t,n);for(let r=0;r<this.vultures.length;r++)this.updateVulture(e,r,t,n)}rungSlot(e){for(let t=0;t<this.rungs.length;t++)if(this.rungs[t].id===e)return this.rungs[t]}updateRungs(e,t,n,r){let i=e.creatures[t.id];if(i.mode!==l.DEAD&&i.mode!==l.GONE&&i.ghostTopY>i.ghostBaseY+.001){t.state!==1&&(t.state=1,t.shown=0,t.material.opacity=jg),t.x=i.ghostX,t.base=i.ghostBaseY;let e=i.ghostClimb?i.py+(i.y-i.py)*n:i.ghostTopY,a=Math.min(Tg,Math.max(0,Math.floor((e-t.base)*3+.35)));for(let e=t.shown;e<a;e++)t.age[e]=0;for(let e=a;e<t.shown;e++)t.meshes[e].visible=!1;t.shown=a,t.kick>=0&&(t.kick+=r);let o=t.kick>=0&&t.kick<e_?t.shown-1:-1;for(let e=0;e<t.shown;e++){let n=t.meshes[e];t.age[e]+=r;let i=Math.min(1,t.age[e]/Dg);if(n.visible=!0,n.position.set(t.x,t.base+(e+.5)*sg,.02),n.rotation.z=0,n.scale.set(.7+.3*i,i,1),e===o){let e=t.kick/e_;n.position.x-=.5*e,n.position.y-=1.2*e*e,n.rotation.z=2.5*e,n.scale.set(1,1-.4*e,1)}else e===t.shown-1&&t.kick>=e_&&(n.visible=!1)}}else if(t.kick=-1,t.state===1&&(t.state=3,t.t=0),t.state===3){t.t+=r;let e=Math.max(0,1-t.t/Ag);this.setRungOpacity(t,jg*e),e===0&&this.hideRungs(t)}else if(t.state===2){t.t+=r;let e=(t.shown-1)*Og+kg;for(let e=0;e<t.shown;e++){let n=(t.shown-1-e)*Og;if(t.t<n)continue;t.vy[e]-=30*r,t.dy[e]+=t.vy[e]*r;let i=t.meshes[e];i.position.y=t.base+(e+.5)*sg+t.dy[e],i.position.x=t.x+.25*Math.sin(e*1.7)*(t.t-n),i.rotation.z+=t.spin[e]*r}let n=e-.3;this.setRungOpacity(t,t.t<n?jg:jg*Math.max(0,(e-t.t)/.3)),t.t>=e&&this.hideRungs(t)}}setRungOpacity(e,t){for(let n=0;n<Eg&&n<e.meshes.length;n++)e.meshes[n].material.opacity=t}hideRungs(e){e.state=0;for(let t=0;t<e.meshes.length;t++)e.meshes[t].visible=!1;e.shown=0,this.setRungOpacity(e,jg)}updateBone(e,t,n,r){let i=e.bones[t],a=this.bones[t],o=this.boneHalves[t];if(i.mode===_.LANDED){this.updateSnapped(i,t,n,r);return}if(this.boneBreak[t]=-1,o[0].visible=!1,o[1].visible=!1,a.visible=i.mode!==_.SUNK&&i.mode!==_.CARRIED,!a.visible)return;let s=i.px+(i.x-i.px)*n,c=i.py+(i.y-i.py)*n;if(i.mode===_.FLYING)this.boneSpin[t]-=r*15*(i.vx<0?-1:1);else{let e=Math.round(this.boneSpin[t]/Math.PI)*Math.PI;this.boneSpin[t]+=(e-this.boneSpin[t])*Math.min(1,r*18)}a.position.set(s,c+.1+(i.mode===_.FLYING?.07:0),.15),a.rotation.z=this.boneSpin[t]}updateSnapped(e,t,n,r){this.bones[t].visible=!1;let i=this.boneHalves[t],a=this.boneBreak[t]<0?0:this.boneBreak[t]+r;this.boneBreak[t]=a;let o=1-a/r_;if(o<=0){i[0].visible=!1,i[1].visible=!1;return}let s=Math.min(1,a/i_),c=1-(1-s)*(1-s),l=e.px+(e.x-e.px)*n,u=e.py+(e.y-e.py)*n,d=Math.round(this.boneSpin[t]/Math.PI)*Math.PI;this.boneSpin[t]+=(d-this.boneSpin[t])*Math.min(1,r*18);let f=this.boneSpin[t],p=Math.cos(f),m=Math.sin(f),h=p>=0?1:-1;i[0].material.opacity=o;for(let e=0;e<2;e++){let t=e===0?-1:1,n=t*(Xh*.25+a_*c),r=i[e];r.visible=!0,r.position.set(l+n*p,u+.1+n*m,.15),r.rotation.z=f-t*h*o_*c}}updateRod(e,t,n){let r=e.rods[t],i=this.rods[t],a=i.bx,o=i.by,s,c,u,d,f=r.mode===v.HELD&&r.holderId!==-1?e.creatures[r.holderId]:null;if(f&&f.mode!==l.DEAD&&f.mode!==l.GONE){s=this.rodGrip.x,c=this.rodGrip.y;let e=a-s,t=o+1-c,n=Math.max(.2,Math.sqrt(e*e+t*t));u=s+e/n*Ng,d=c+t/n*Ng,s-=e/n*.3,c-=t/n*.3,i.rod.renderOrder=6,i.rod.position.z=.33}else s=r.homeX-.25,c=r.homeY,u=r.homeX+.55,d=r.homeY+1.6,i.rod.renderOrder=8,i.rod.position.z=-.1,a=u,o=d-1;let p=r.mode===v.STUCK&&e.creatures[0].rod!==-1&&r.homeX===r.spawnX&&r.homeY===r.spawnY;if(i.fade=f===null?p?Math.max(0,i.fade-n/n_):Math.min(1,i.fade+n/n_):1,i.rod.visible=(f!==null||r.mode===v.STUCK)&&i.fade>.01,i.line.visible=i.rod.visible,i.bone.visible=i.rod.visible,!i.rod.visible)return;i.rod.material.opacity=i.fade,i.bone.material.opacity=i.fade,i.line.material.opacity=.85*i.fade,c_(i.rod,s,c,u,d,.2);let m=f?.12*Math.sin(this.time*3.3+t):0;c_(i.line,u,d,a+m*.3,o+.16,.025),i.line.position.z=i.rod.position.z-.01,i.bone.position.set(a+m*.3,o+.1,i.rod.position.z+.01),i.bone.rotation.z=m+(r.dipped?.25:0)}updateVulture(e,t,n,r){let i=e.vultures[t],a=this.vultures[t],o=i.px+(i.x-i.px)*n,s=i.py+(i.y-i.py)*n,c=Math.max(0,e.tick-i.modeTick+n),l=0,u=0;switch(a.grip.visible=!1,i.mode){case y.PERCHED:a.face=e.level.start.x<i.homeX?-1:1,l=Math.round(1.5-1.5*Math.cos((c/Yg+t*.5)*Math.PI*2)),s=i.homeY-.5+Fg,a.zzz-=r,a.zzz<=0&&(a.zzz=Jg,this.texts.show(`Zzz`,i.homeX+.55*a.face,i.homeY+1,qg));break;case y.SWOOP:{let e=i.x-i.px,t=i.y-i.py;Math.abs(e)>1e-4&&(a.face=e<0?-1:1),l=Zg(c),u=a.face*Math.max(-.48,Math.min(.48,Math.atan2(t,Math.abs(e)+.001)));break}case y.CARRY:{let r=i.x-i.px;Math.abs(r)>1e-4&&(a.face=r<0?-1:1);let c=Math.max(0,e.tick-i.wakeTick+n);l=c<Xg?4+(c<2?0:c<8?1:2):Zg(c-Xg+3);let u=i.targetId===-1?null:e.creatures[i.targetId];u&&u.carriedBy===t&&(o=u.px+(u.x-u.px)*n-Lg*a.face,s=u.py+(u.y-u.py)*n+u.h*Rg+Ig,a.grip.visible=!0,a.grip.position.set(o+a.face*dg*Pg,s-fg*Pg,.71),a.grip.scale.set(a.face*Pg,Pg,1)),a.landingFromY=s;break}case y.DONE:{let t=i.nestIndex===-1?void 0:e.level.nests[i.nestIndex];if(t){let e=Math.min(1,c/19),n=t.y+zg,r=Number.isFinite(a.landingFromY)?a.landingFromY:i.toY;o=t.x-Lg*a.face*(1-e),s=r+(n-r)*(e*e*(3-2*e))}l=$g(c);break}}l!==a.frame&&(a.frame=l,a.bird.material.map=this.vultureFrames[l]),a.bird.position.set(o,s,.7),a.bird.scale.set(a.face*Pg,Pg,1),a.bird.rotation.z=u}dispose(){for(let e of this.disposables)e.dispose();this.group.removeFromParent()}},u_=320,d_=class{mesh;geometry=new Ya(1,1,1);material=new mo({color:16777215,flatShading:!0});px=new Float32Array(u_);py=new Float32Array(u_);pz=new Float32Array(u_);vx=new Float32Array(u_);vy=new Float32Array(u_);age=new Float32Array(u_);life=new Float32Array(u_);size=new Float32Array(u_);gravity=new Float32Array(u_);spin=new Float32Array(u_);floor=new Float32Array(u_);m=new ir;r=new ir;color=new zr;next=0;live=0;constructor(e){this.mesh=new La(this.geometry,this.material,u_),this.mesh.instanceMatrix.setUsage(dn),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.m.makeScale(0,0,0);for(let e=0;e<u_;e++)this.mesh.setMatrixAt(e,this.m),this.mesh.setColorAt(e,this.color.setHex(16777215));e.add(this.mesh)}burst(e,t,n,r,i,a,o,s,c=30,l=-1/0){this.color.setHex(r);for(let r=0;r<n;r++){let n=this.next;this.next=(n+1)%u_;let r=Math.PI/2+(Math.random()*2-1)*a,u=i*(.5+.5*Math.random());this.px[n]=e+(Math.random()-.5)*.15,this.py[n]=t+(Math.random()-.5)*.1,this.pz[n]=.85+Math.random()*.15,this.vx[n]=Math.cos(r)*u,this.vy[n]=Math.sin(r)*u,this.age[n]=0,this.life[n]=s*(.7+.6*Math.random()),this.size[n]=o*(.6+.8*Math.random()),this.gravity[n]=c,this.spin[n]=(Math.random()*2-1)*12,this.floor[n]=l,this.mesh.setColorAt(n,this.color)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.live=u_}update(e){if(this.live===0)return;let t=0;for(let n=0;n<u_;n++){let r=this.life[n];if(r<=0)continue;let i=this.age[n]+e;if(i>=r){this.life[n]=0,this.m.makeScale(0,0,0),this.mesh.setMatrixAt(n,this.m);continue}t++,this.age[n]=i,this.vy[n]-=this.gravity[n]*e,this.px[n]+=this.vx[n]*e,this.py[n]+=this.vy[n]*e,this.py[n]<this.floor[n]&&(this.py[n]=this.floor[n],this.vy[n]=0,this.vx[n]*=.5,this.spin[n]=0);let a=1-i/r*(i/r),o=this.size[n]*a;this.r.makeRotationZ(this.spin[n]*i),this.m.makeScale(o,o,o).premultiply(this.r),this.m.setPosition(this.px[n],this.py[n],this.pz[n]),this.mesh.setMatrixAt(n,this.m)}this.mesh.instanceMatrix.needsUpdate=!0,this.live=t}clear(){this.m.makeScale(0,0,0);for(let e=0;e<u_;e++)this.life[e]=0,this.mesh.setMatrixAt(e,this.m);this.mesh.instanceMatrix.needsUpdate=!0,this.live=0}dispose(){this.geometry.dispose(),this.material.dispose(),this.mesh.dispose(),this.mesh.removeFromParent()}},f_=8,p_=class{group=new Mr;geometry=new to(.978,1,96);slots=[];next=0;constructor(e){for(let e=0;e<f_;e++){let e=new pa({color:16777215,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,side:2,blending:2}),t=new Ta(this.geometry,e);t.visible=!1,t.renderOrder=8,this.group.add(t),this.slots.push({mesh:t,material:e,active:!1,age:0,grow:.3,hold:.5,radius:1,opacity:1})}e.add(this.group)}show(e,t,n,r,i,a,o=.9){let s=this.slots[this.next];this.next=(this.next+1)%f_,s.active=!0,s.age=0,s.grow=Math.max(i,.01),s.hold=Math.max(a,.01),s.radius=Math.max(n,.05),s.opacity=o,s.material.color.setHex(r),s.mesh.position.set(e,t,.9),s.mesh.scale.setScalar(.01),s.mesh.visible=!0}update(e){for(let t=0;t<f_;t++){let n=this.slots[t];if(n.active){if(n.age+=e,n.age>=n.grow+n.hold)n.active=!1,n.mesh.visible=!1;else if(n.age<n.grow){let e=n.age/n.grow,t=1-(1-e)*(1-e)*(1-e);n.mesh.scale.setScalar(n.radius*t),n.material.opacity=n.opacity}else{let e=(n.age-n.grow)/n.hold;n.mesh.scale.setScalar(n.radius),n.material.opacity=n.opacity*(.55-.55*e)*(e<.08?1.6:1)}}}}clear(){for(let e=0;e<f_;e++)this.slots[e].active=!1,this.slots[e].mesh.visible=!1}dispose(){this.geometry.dispose();for(let e of this.slots)e.material.dispose();this.group.removeFromParent()}},m_=`#ffda50`,h_=`#f3b632`,g_=`#f7a444`,__=`#fff4d7`,v_=.36,y_=function(e){return e[e.PERCH=0]=`PERCH`,e[e.BLINK=1]=`BLINK`,e[e.LISTEN=2]=`LISTEN`,e[e.PEEK=3]=`PEEK`,e[e.LEAN=4]=`LEAN`,e[e.CROUCH=5]=`CROUCH`,e[e.LIFT=6]=`LIFT`,e[e.HIGH=7]=`HIGH`,e[e.OUT=8]=`OUT`,e[e.DOWN=9]=`DOWN`,e[e.FOLD=10]=`FOLD`,e[e.BRAKE=11]=`BRAKE`,e[e.TOUCH=12]=`TOUCH`,e[e.HAT=13]=`HAT`,e[e.HAT_LIFT=14]=`HAT_LIFT`,e[e.HAT_DOWN=15]=`HAT_DOWN`,e[e.COVER=16]=`COVER`,e[e.COVER_BEAT=17]=`COVER_BEAT`,e}({}),b_=[{},{blink:!0,dip:1},{pitch:-.1,tail:.18,gazeX:-.5},{pitch:.22,tail:-.35,gazeY:.74},{pitch:.47,dip:2,tail:-.74,gazeY:1,open:!0,wing:`lift`},{dip:4.2,pitch:.15,tail:-.48,wing:`lift`,gazeY:.75},{dip:-1,pitch:-.1,tail:-.2,wing:`high`,feet:`reach`,open:!0},{pitch:-.13,wing:`high`,feet:`tuck`},{wing:`out`,feet:`tuck`,tail:.22},{dip:2.2,wing:`down`,feet:`tuck`,tail:.32},{wing:`fold`,feet:`tuck`,tail:.12},{dip:-1.6,pitch:-.25,wing:`high`,feet:`reach`,gazeY:.82,open:!0},{dip:3.5,pitch:.08,wing:`out`,feet:`grip`,gazeY:.65},{dip:1.8,tail:-.12,gazeY:.74,pitch:.04},{dip:1,wing:`high`,open:!0,gazeY:1},{dip:2,wing:`down`,gazeY:1},{wing:`out`,feet:`tuck`,front:!0,open:!0,gazeY:.66},{wing:`high`,feet:`tuck`,front:!0,gazeY:.8}],x_={rest:`M-1 -2 C-9 -8 -20 -2 -23 6 Q-25 11 -19 10 Q-20 16 -14 13 Q-14 18 -7 13 Q1 7 0 2Z`,lift:`M0 4 Q-13 3 -21 -11 Q-24 -19 -18 -17 L-12 -11 Q-15 -22 -10 -20 Q-6 -17 -4 -12 Q-4 -18 0 -15 Q6 -8 4 0Z`,high:`M2 5 C-9 4 -23 -13 -25 -29 Q-25 -35 -21 -32 Q-15 -29 -12 -20 Q-13 -31 -9 -27 L-3 -15 Q-3 -23 0 -20 Q8 -9 5 0Z`,out:`M1 6 C-8 9 -25 5 -35 -3 Q-41 -9 -33 -9 L-23 -7 Q-33 -14 -26 -14 L-14 -9 Q-21 -16 -15 -16 Q-4 -13 4 -3Z`,down:`M2 -2 Q1 12 -10 25 Q-16 30 -15 21 Q-22 28 -20 20 L-17 12 Q-26 17 -23 10 Q-14 -1 -3 -4Z`,fold:`M0 -2 Q-8 -5 -20 2 Q-28 7 -24 11 L-17 9 Q-23 15 -17 15 L-9 11 Q-13 16 -6 13 Q1 8 2 3Z`};function S_(e,t,n){!n&&t===`rest`?X(e,`M-1 -5 C-9 -7 -17 -2 -22 5 C-26 12 -23 16 -17 13 L-12 9 Q-20 20 -12 17 Q-4 14 0 6`,m_,Y,2.1):X(e,x_[t],n?`#edac35`:m_,Y,2)}function C_(e,t,n,r,i){e.save(),e.translate(t,n?-1:0);let a=n?`#dc882e`:g_;if(r===`tuck`)X(e,`M-2 11 L-5 18 Q-9 17 -12 20 Q-12 23 -7 23 Q-9 27 -5 26 L2 22 Q4 20 2 17 L3 12Z`,a,Y,1.8);else if(r===`reach`)X(e,`M-2 12 Q-4 20 -3 22 Q0 21 5 19 Q11 17 12 20 Q13 23 7 25 Q14 23 14 27 Q13 30 6 30 Q-1 32 -5 29 Q-8 27 -7 21 L-5 11Z`,a,Y,1.8);else{let t=12+i;Kh(e,4,t,2,20,-3,29,Y,6.1),Kh(e,4,t,2,20,-3,29,a,3.2),X(e,`M-8 31 Q-8 26 -2 25 Q1 24 4 26 Q10 24 13 29 Q16 35 11 35 Q8 36 7 31 Q8 36 4 36 Q0 37 -1 32 Q-7 35 -8 31Z`,a,Y,1.9)}e.restore()}function w_(e,t,n,r,i){e.save(),e.translate(t,n),e.scale(r,r),i.blink?Kh(e,-6,0,1,5,7,-1,Y,2.1):(Gh(e,0,0,7.3,10.5,__,-.12,Y,1.7),Gh(e,(i.gazeX??(i.front?0:.77))*3.2,(i.gazeY??-.38)*4.8,2.9,4.2,Y)),e.restore()}function T_(e,t){let n=t.wing??`rest`,r=t.feet??`grip`,i=t.dip??0,a=+!t.front;C_(e,8,!0,r,i),C_(e,-8,!1,r,i),e.save(),e.translate(i*.48,i),e.rotate(t.pitch??0),e.scale(1+i*.012,1-i*.014),n!==`rest`&&(e.save(),e.translate(10,3),e.scale(-.83,.88),S_(e,n,!0),e.restore()),e.save(),e.translate(-20,7),e.rotate(-(t.tail??0)),X(e,`M1 3 Q-8 5 -17 0 Q-24 -5 -20 -7 Q-18 -9 -11 -6 Q-20 -14 -16 -17 Q-12 -21 -5 -10 Q-8 -19 -4 -18 Q0 -17 2 -8Z`,h_,Y,2),e.restore(),X(e,`M-22 -12 C-17 -29 -4 -32 9 -28 C20 -25 25 -16 24 -4 C26 5 19 16 7 19 C-6 23 -21 18 -24 9 Q-28 0 -22 -12Z`,m_,Y,2.35),X(e,`M-21 -6 Q-26 11 -12 15 Q5 23 20 6 Q14 20 0 20 Q-16 20 -22 12 Q-26 4 -21 -6Z`,`#edb432`,``,0),w_(e,10+6.6*a,-13,.88,t),w_(e,-5+8.8*a,-11.9,1,t),Kh(e,-12+9*a,-22,-8+9*a,-28,-3+9*a,-25,Y,2),Kh(e,7+6*a,-23,11+6*a,-29,15+6*a,-25,Y,1.8),e.save(),e.translate(3+15*a,-3.3),t.open&&(X(e,`M-3 1 Q1 3 10 0 Q7 5 4 10 Q1 13 -1 9 Q-4 6 -3 1Z`,`#773f24`,Y,1.7),Kh(e,-1,6,0,12,3.7,10,g_,1.6)),X(e,`M-4 0 Q-1 -7 6 -6 Q13 -6 17 -3 Q13 -2 8 3 Q1 7 -3 4 Q-5 3 -4 0Z`,g_,Y,1.7),Kh(e,0,-3,4,-5,8,-4.2,`#ffd176`,1.2),e.restore(),e.save(),e.translate(-13,2),S_(e,n,!1),e.restore(),e.restore()}function E_(){return b_.map(e=>Jh(1.25,1.05,t=>T_(t,e),188))}function D_(e,t){let n=document.createElement(`canvas`);n.width=64,n.height=64;let r=n.getContext(`2d`);r&&(r.font=`900 54px ${Sh}`,r.textAlign=`center`,r.textBaseline=`middle`,r.lineJoin=`round`,r.lineWidth=10,r.strokeStyle=`#111111`,r.fillStyle=t,r.strokeText(e,32,35),r.fillText(e,32,35));let i=new Ga(n);return i.generateMipmaps=!1,i}var O_=null,k_=null;function A_(){return O_||=D_(`!`,`#ffe14d`),O_}function j_(){return k_||=D_(`?`,`#ffffff`),k_}var M_=14,N_=.75,P_=4,F_=.12,I_=1.35,L_=.31,R_=[y_.HIGH,y_.OUT,y_.DOWN,y_.DOWN,y_.FOLD],z_=.11;function B_(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,`rgba(255,240,120,1)`),e.addColorStop(.45,`rgba(255,220,40,0.55)`),e.addColorStop(1,`rgba(255,200,0,0)`),t.fillStyle=e,t.fillRect(0,0,64,64)}return new Ga(e)}var V_=class{buttonCrown;group=new Mr;particles;rings;birds=[];birdCels;pebbles=[];ghosts=[];disposables=[];exclaim;question;m=new ir;hit={y:0,kind:o.NONE,tx:0,ty:0};time=0;nextGhost=0;constructor(e,t,n){this.buttonCrown=n,e.add(this.group),this.particles=new d_(this.group),this.rings=new p_(this.group);let r=new Ya(1,1,1),i=new no(.085,8,6),a=new $a(z_,0);this.exclaim=A_(),this.question=j_();let o=B_();this.disposables.push(r,i,a,o),this.birdCels=t.birds.length?E_():[];for(let e of this.birdCels)this.disposables.push(e.texture);for(let e of t.birds){let t=Yh(this.birdCels[y_.PERCH]);t.renderOrder=8,this.disposables.push(t.geometry,t.material);let n=new Ki({map:o,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}),r=new oa(n);r.renderOrder=7,r.visible=!1;let a=new Ki({map:this.exclaim,transparent:!0,depthTest:!1,depthWrite:!1}),s=new oa(a);s.renderOrder=21,s.visible=!1;let c=new pa({color:16752640,transparent:!0,opacity:.75,depthWrite:!1}),l=new La(i,c,M_);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,this.disposables.push(n,a,c,l),t.position.set(e.x,e.y,0),this.group.add(t,r,s,l),this.birds.push({root:t,cel:y_.PERCH,flash:r,flashMat:n,mark:s,markMat:a,markAge:N_,path:l,pathMat:c,pathTick:-1,enteredTick:0,releaseDx:0,releaseDy:0,lastMode:p.PERCHED})}let s=new pa({color:3814962}),c=new pa({color:dh.background}),l=new mo({color:7828332,flatShading:!0});this.disposables.push(s,c,l);for(let e=0;e<t.pebbles.length;e++){let n=t.pebbles[e];for(let e=0;e<3;e++){let t=new Ta(r,s);t.scale.set(.3,.035,.01),t.position.set(n.tx+.22+e*.26,n.ty+.78-e%2*.12,.81),t.rotation.z=e%2==0?-.6:.6,this.group.add(t)}let i=new Ta(r,c);i.scale.set(.26,.2,1.64),i.visible=!1;let o=new Ta(a,l);o.visible=!1,this.group.add(i,o),this.pebbles.push({stone:o,notch:i,spin:0})}for(let e=0;e<P_;e++){let e=new pa({color:16777215,transparent:!0,opacity:0,depthWrite:!1}),t=new Ta(r,e);t.visible=!1,t.renderOrder=7,this.group.add(t),this.ghosts.push({mesh:t,material:e,age:0,active:!1}),this.disposables.push(e)}}snap(){this.particles.clear(),this.rings.clear();for(let e of this.birds)e.markAge=N_,e.mark.visible=!1,e.flash.visible=!1,e.path.visible=!1,e.pathTick=-1,e.lastMode=p.PERCHED,e.enteredTick=0}update(e,t,n){this.time+=n;let r=e.tick+t;for(let i=0;i<this.birds.length;i++)this.updateBird(e,i,t,r,n);for(let r=0;r<this.pebbles.length;r++){let i=e.pebbles[r],a=this.pebbles[r],s=i.mode!==m.ARMED;if(a.notch.visible=s,s){let e=i.x>i.tx+.5;a.notch.position.set(e?i.tx+.88:i.tx+.12,i.ty+.91,0)}let c=i.mode===m.SPENT&&i.surface!==o.NONE,l=i.mode===m.FALLING||i.mode===m.WAITING||c&&i.surface!==o.WATER;if(a.stone.visible=l,!l)continue;let u=i.py+(i.y-i.py)*t;i.mode===m.FALLING&&(a.spin+=n*9),a.stone.position.set(i.x,u+z_,.25),a.stone.rotation.set(a.spin*.7,a.spin*.4,a.spin)}for(let e=0;e<P_;e++){let t=this.ghosts[e];t.active&&(t.age+=n,t.age>=.6?(t.active=!1,t.mesh.visible=!1):(t.mesh.position.y+=2.2*n,t.material.opacity=.55*(1-t.age/.6)))}this.particles.update(n),this.rings.update(n)}updateBird(e,t,n,r,i){let a=e.birds[t],o=this.birds[t],s=a.mode;if(o.root.visible=s!==p.GONE,s===p.GONE){o.flash.visible=!1,o.path.visible=!1,o.mark.visible=!1,o.lastMode=s;return}let c=a.px+(a.x-a.px)*n,u=a.py+(a.y-a.py)*n,d=a.takeoffTick>=0?r-a.takeoffTick:0;s!==o.lastMode&&(o.enteredTick=r);let f,m=0,h=a.facing;if(s===p.PERCHED){if(u+=v_-.5,a.targetId!==-1){let t=e.creatures[a.targetId].x-a.x;Math.abs(t)>.08&&(h=t<0?-1:1),f=d<4?y_.PEEK:d<13?y_.LEAN:y_.CROUCH}else{let e=(r+t*31)%150;f=e<63?y_.PERCH:e<67?y_.BLINK:e<100?y_.LISTEN:e<128?y_.PEEK:y_.PERCH}}else if(s===p.LANDED)a.targetId===0&&this.buttonCrown?(c=this.buttonCrown.x,u=this.buttonCrown.y+v_):u+=v_-.18,f=e.creatures[a.targetId]?.mode===l.GULP?a.flightTicks%8<4?y_.HAT_LIFT:y_.HAT_DOWN:r-o.enteredTick<5?y_.TOUCH:y_.HAT;else if(s===p.BLINDING){let t=e.inspectors[a.inspectorId];if(t){h=t.facing;let e=Math.min(1,(r-o.enteredTick)/5);c=t.px+(t.x-t.px)*n+h*(F_+L_*e),m=-.08*e,u=t.py+(t.y-t.py)*n+I_}f=(r-o.enteredTick)%18<12?y_.COVER:y_.COVER_BEAT}else{let t=a.flightTicks+n;if(s===p.LEAVING){o.lastMode!==s&&(o.releaseDx=o.root.position.x-c,o.releaseDy=o.root.position.y-u);let e=Math.max(0,1-(r-o.enteredTick)/8);c+=o.releaseDx*e,u+=o.releaseDy*e}else u+=(v_-.5)*Math.max(0,1-t/4);f=s===p.FLYING&&d<18?d<6||d>=13?y_.LIFT:y_.HIGH:s===p.FLYING&&t>=e.params.birdFlightTicks-6?y_.BRAKE:R_[Math.floor(t/3)%R_.length],m=Math.max(-.3,Math.min(.3,Math.atan2(a.vy,Math.abs(a.vx)+.001)*.3))}o.cel!==f&&(o.cel=f,o.root.material.map=this.birdCels[f].texture),o.root.position.set(c,u,.86),o.root.scale.x=h,o.root.rotation.z=m*h;let g=s===p.FLYING&&d<18;if(o.flash.visible=g,g){let e=d/18,t=.5+.5*Math.cos(d*.9);o.flash.position.set(c,u,.1),o.flash.scale.setScalar(1.3+1.1*t),o.flashMat.opacity=.95*(1-e*.6)}if(o.markAge<N_){o.markAge+=i;let e=o.markAge<.12?.6+o.markAge/.12*.6:1.2-.2*o.markAge;o.mark.visible=o.markAge<N_,o.mark.position.set(c,u+.75,1.4),o.mark.scale.setScalar(.9*e),o.markMat.opacity=o.markAge>.6?(N_-o.markAge)/.15:1}else o.mark.visible=!1;if(s===p.FLYING){if(o.pathTick!==a.takeoffTick){o.pathTick=a.takeoffTick;for(let e=0;e<M_;e++){let t=(e+1)/M_,n=1-t,r=n*n*a.startX+2*n*t*a.ctrlX+t*t*a.endX,i=n*n*a.startY+2*n*t*a.ctrlY+t*t*a.endY;this.m.makeScale(1,1,1).setPosition(r,i,.15),o.path.setMatrixAt(13-e,this.m)}o.path.instanceMatrix.needsUpdate=!0}let t=e.params.birdFlightTicks,n=Math.floor(d/t*M_);o.path.visible=n<M_,o.path.count=n<M_?M_-n:1,o.pathMat.opacity=.35+.4*(.5+.5*Math.sin(this.time*12))}else o.path.visible=!1;o.lastMode=s}onEvent(e,t){switch(t.type){case b.BIRD_TAKEOFF:{let e=this.birds[t.a];if(!e)break;e.markAge=0,e.markMat.map=this.exclaim,this.particles.burst(t.x,t.y,6,16771174,3,Math.PI,.09,.5,6);break}case b.BIRD_MISS:{let e=this.birds[t.a];if(!e)break;e.markAge=0,e.markMat.map=this.question;break}case b.BIRD_LAND:this.particles.burst(t.x,t.y,5,16771174,2,Math.PI,.08,.4,4);break;case b.PEBBLE_DROP:{let n=_p(e,t.x,t.y,this.hit)?this.hit.y+.04:-1/0;this.particles.burst(t.x,t.y-.05,9,7301730,3.5,1.3,.09,.9,28,n),this.particles.burst(t.x,t.y,4,13222580,1.2,Math.PI,.14,.45,2);break}case b.PLINK:{let n=vp(e,t.b);this.rings.show(t.x,t.y+.1,n,16773800,.32,.65,.95),this.rings.show(t.x,t.y+.1,Math.min(1.2,n),16777215,.12,.15,1),this.particles.burst(t.x,t.y+.1,6,16773800,4,.9,.06,.35,20);break}case b.WHISTLE:{let n=e.level.inspectors[t.a]?.whistle??e.params.whistleRadius;this.rings.show(t.x,t.y+1.35,n,16769638,.32,.45,.85);break}case b.SIGN_SHOW:this.rings.show(t.x,t.y,Math.min(2,e.params.signRange),16769114,.16,.16,.7);break;case b.SMASH:this.particles.burst(t.x,t.y,24,dh.plaster,8,Math.PI,.14,.65,24);break;case b.SPLASH:t.actor===-1?(this.rings.show(t.x,t.y+.04,.65,13103103,.2,.25,.8),this.particles.burst(t.x,t.y,10,8373503,4,.6,.08,.55,26)):this.particles.burst(t.x,t.y,22,8373503,6.5,.7,.12,.7,26);break;case b.DEATH:{let n=e.creatures[t.actor];if(!n||n.kind!==s.PLAYER)break;let r=Math.max(t.y,.2);this.particles.burst(t.x,r+.4,16,16747136,6,Math.PI,.14,.55,14),this.ghost(t.x,r,n.w,n.h);break}case b.STEP:case b.LAND:{if(t.actor!==0||(t.type===b.STEP?t.a!==0:t.b===1)||this.sleeperReach(e,t.x)<0)break;let n=t.type===b.LAND;this.rings.show(t.x,t.y+.08,n?1.1:.7,16773800,.18,.3,n?.7:.5);break}case b.WAKE:{let n=e.level.dogs[t.actor-1]?.hear??5;this.rings.show(t.x,t.y+.1,n,16763024,.28,.5,.8);break}case b.DARK:if(t.a===1){let n=e.cords[t.b];n&&this.particles.burst(n.x,n.y+.3,10,16769162,5,Math.PI,.08,.5,8)}break;case b.SEESAW_FLIP:{let n=e.seesaws[t.a];if(!n)break;this.particles.burst(n.x0+.3,n.lowY,5,14273976,2.5,1.2,.14,.4,5),this.particles.burst(n.x1-.3,n.lowY,5,14273976,2.5,1.2,.14,.4,5);break}case b.SEESAW_LAUNCH:this.particles.burst(t.x,t.y+.1,12,16777215,5,.6,.1,.5,14),this.rings.show(t.x,t.y+.3,1.2,16773800,.16,.22,.8);break;case b.INSPECTOR_GULP:{let n=e.inspectors[t.a];n&&this.particles.burst(n.x,n.y+1.7,6,10147839,4,1.4,.08,.5,18);break}case b.BIRD_PERCH:{let n=e.inspectors[t.a];n&&this.particles.burst(n.x+n.facing*.3,n.y+1.4,8,16771174,3,Math.PI,.08,.45,6);break}case b.DOG_SKID:this.particles.burst(t.x,t.y+.05,9,13220256,2.6,1.3,.16,.5,5,t.y);break;case b.RESPAWN:this.rings.show(t.x,t.y+.7,1.4,16777215,.22,.25,.9),this.particles.burst(t.x,t.y+.2,12,16777215,4.5,1.1,.1,.45,12)}}sleeperReach(e,t){let n=e.creatures;for(let r=1;r<n.length;r++){let i=n[r];if(i.aiState!==f.SLEEP)continue;let a=e.level.dogs[r-1]?.hear??5;if(Math.abs(i.x-t)<=a+3)return a}return-1}ghost(e,t,n,r){let i=this.ghosts[this.nextGhost];this.nextGhost=(this.nextGhost+1)%P_,i.active=!0,i.age=0,i.mesh.visible=!0,i.mesh.scale.set(n,r,.3),i.mesh.position.set(e,t+r*.5,.6),i.material.opacity=.55}dispose(){this.particles.dispose(),this.rings.dispose();for(let e of this.disposables)e.dispose();this.group.removeFromParent()}},H_=.88,U_=14,W_=7,G_=30,K_=14,q_=2.6,J_=12,Y_=new Ya(1,1,1);function X_(e){return new mo({color:e,flatShading:!0})}function Z_(e){let t=Math.min(Math.max(e,0),1)-1;return 1+2.1*t*t*t+1.1*t*t}var Q_=class{group=new Mr;disposables=[];cords=[];seesaws=[];overlay;beacons=new Mr;beaconMats=[];eyes=new Mr;eyeParts=[];dark=0;time=0;constructor(e,t){e.add(this.group);let n=Y_,r=new no(1,14,10),i=new Xa(1,14);this.disposables.push(r,i);let a=X_(15320170),o=X_(15167313),s=X_(5533306);this.disposables.push(a,o,s);for(let e of t.cords){let t=new Mr;t.position.set(e.x,e.y+1,.1);let c=new Ta(n,a);c.scale.set(.05,.74,.05),c.position.y=-.37;let l=new Ta(r,o);l.scale.setScalar(.11),l.position.y=-.8;let u=new Ta(n,a);u.scale.set(.12,.1,.04),u.position.y=-.92,t.add(c,l,u);let d=new Ta(n,s);d.scale.set(.3,.08,.3),d.position.set(e.x,e.y+1.01,.1),this.group.add(t,d);let f=new Mr,p=this.beaconMesh(n,16769162);p.scale.set(.07,.74,.01),p.position.y=-.37;let m=this.beaconMesh(r,16742989);m.scale.setScalar(.14),m.position.y=-.8;let h=this.beaconMesh(i,16765562,.13);h.scale.setScalar(.3),h.position.y=-.8,f.add(p,m,h),t.add(f),this.cords.push({swing:t,beacon:f,angle:0,vel:0,lastPull:99})}let c=X_(12753499),l=X_(6323595),u=X_(3622735),d=new Za(.55,.55,.9,3);d.rotateX(Math.PI/2),this.disposables.push(c,l,u,d);for(let e of t.seesaws){let t=new Ta(n,c);t.scale.set(e.x1-e.x0,.22,1.1);let r=new Ta(n,u);t.add(r),r.scale.set(.16/(e.x1-e.x0),.7,1.04);let i=new Ta(d,l);i.position.set(e.pivotX,e.lowY-.16,0),this.group.add(t,i),this.seesaws.push({plank:t})}let f=new eo(1,1),p=new pa({color:263693,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1});this.disposables.push(f,p),this.overlay=new Ta(f,p);let m=t.level;this.overlay.scale.set(m.cols+120,m.rows+120,1),this.overlay.position.set(m.cols/2,m.rows/2,1.3),this.overlay.renderOrder=12,this.overlay.visible=!1,this.group.add(this.overlay);for(let e of t.exits){let t=this.beaconMesh(n,3066993);t.scale.set(1.12,2.02,.01),t.position.set(e.x,e.y+1,1.3);let r=this.beaconMesh(n,12124112);r.scale.set(.78,1.72,.01),r.position.set(e.x,e.y+.88,1.31);let a=this.beaconMesh(i,8257438,.22);a.scale.setScalar(1.7),a.position.set(e.x,e.y+.95,1.29),this.beacons.add(a,t,r)}this.beacons.visible=!1,this.group.add(this.beacons);for(let e=0;e<2;e++){let e=this.beaconMesh(i,16777215);e.scale.set(.085,.105,1);let t=this.beaconMesh(i,1118481);t.scale.set(.04,.06,1),t.position.z=.01,this.eyes.add(e,t),this.eyeParts.push(e,t)}this.eyes.visible=!1,this.group.add(this.eyes)}beaconMesh(e,t,n=1){let r=new pa({color:t,transparent:!0,opacity:n,depthTest:!1,depthWrite:!1});r.userData.maxOpacity=n;let i=new Ta(e,r);return i.renderOrder=K_,this.beaconMats.push(r),this.disposables.push(r),i}snap(e){this.dark=e.darkTicks>0?H_:0;for(let e of this.cords)e.angle=0,e.vel=0,e.lastPull=99}onEvent(e,t){if(t.type===b.DARK&&t.a===1){let n=this.cords[t.b];if(n){n.lastPull=0;let t=e.creatures[0].facing;n.vel+=3.2*t}}}update(e,t,n){this.time+=n;let r=e.tick+t,i=e.creatures[0];for(let t=0;t<this.cords.length;t++){let r=this.cords[t],a=e.cords[t];r.lastPull+=n;let o=a.touching?26*(i.facing<0?-1:1):0,s=.04*Math.sin(this.time*1.7+t),c=-38*(r.angle-s)-q_*r.vel+o;r.vel+=c*n,r.angle+=r.vel*n,r.swing.rotation.z=r.angle,r.beacon.visible=this.dark>.02}for(let t=0;t<this.seesaws.length;t++)this.updateSeesaw(e,t,r);this.updateDark(e,n,t)}updateSeesaw(e,t,n){let r=e.seesaws[t],i=this.seesaws[t],a=(r.x1-r.x0)/2,o=r.low<0?0:1,s=1;r.flipTick!==-1&&(s=Z_((n-r.flipTick)/J_));let c=r.flipTick===-1?o:1-o+(o-(1-o))*s,l=1-c,u=r.lowY,d=r.x0+a/2,f=r.x1-a/2-d,p=l-c;i.plank.position.set(r.pivotX,u+(c+l)*.5-.11,0),i.plank.rotation.z=Math.atan2(p,f)}updateDark(e,t,n){let r=e.darkTicks<=0,i=r?0:H_;if(!r&&e.darkTicks<G_){let t=Math.floor(e.darkTicks/3)%2==0?.35:1;i*=t}let a=i>this.dark?U_:W_;this.dark+=(i-this.dark)*(1-Math.exp(-a*t)),Math.abs(this.dark-i)<.004&&(this.dark=i);let o=this.dark>.01;this.overlay.visible=o,this.beacons.visible=o,this.overlay.material.opacity=this.dark;let s=Math.min(1,this.dark/H_);for(let e=0;e<this.beaconMats.length;e++){let t=this.beaconMats[e];t.opacity=t.userData.maxOpacity*s}let c=e.creatures[0],u=c.mode!==l.DEAD&&c.mode!==l.GONE;if(this.eyes.visible=o&&u,!this.eyes.visible)return;let d=c.px+(c.x-c.px)*n,f=c.py+(c.y-c.py)*n,p=c.facing<0?-1:1,m=f+c.h/1.4*1.19,h=d+p*.145,g=Math.max(0,1-Math.abs((this.time%3.4-3)/.09));for(let e=0;e<2;e++){let t=e===0?-1:1,n=this.eyeParts[e*2],r=this.eyeParts[e*2+1],i=h+t*.07;n.position.set(i,m,1.35),n.scale.set(.085,.105*(1-.9*g),1),r.position.set(i+p*.025,m,1.36)}}dispose(){for(let e of this.disposables)e.dispose();this.group.removeFromParent()}},$_=138/1.4,ev=12.5,tv=21.5;function nv(){return new Float32Array(58)}function rv(e,t){e.set(t)}function iv(e,t,n,r){for(let i=0;i<58;i++)e[i]=t[i]+(n[i]-t[i])*r}function Z(e){return e<0?0:e>1?1:e}function Q(e,t,n){return e+(t-e)*n}function $(e,t,n){let r=Z((n-e)/(t-e));return r*r*(3-2*r)}function av(e){let t=1-Z(e);return 1-t*t*t}function ov(e,t=1.6){let n=Z(e)-1;return 1+n*n*((t+1)*n+t)}var sv={x:0,y:0};function cv(e,t,n,r,i,a,o){let s=n-e,c=r-t,l=Math.max(.001,Math.sqrt(s*s+c*c)),u=i+a,d=l>u*.985?l/(u*.985):1,f=i*d,p=a*d,m=(f*f-p*p+l*l)/(2*l),h=Math.sqrt(Math.max(0,f*f-m*m));sv.x=e+s*m/l+c*h*o/l,sv.y=t+c*m/l-s*h*o/l}var lv=.5,uv=.56,dv=.28;function fv(e,t,n){let r=n>=0?-10:tv,i=-n;e.x=t+r*(1-Math.cos(i)),e.y=-r*Math.sin(i),e.rot=i}function pv(e){if(e<=0)return uv;if(e<.2)return uv*(1-$(0,.2,e));if(e<.54)return 0;let t=Z((e-.54)/.46);return-.9*t*Math.sqrt(t)}function mv(e,t){return(34-e)/(lv*t)}function hv(e){fv(e,34,uv)}var gv={x:0,y:0,rot:0};function _v(e,t,n,r,i){hv(gv);let a=Z(i),o=.5-.5*Math.cos(Math.PI*a**.85)+.06*Math.sin(Math.PI*$(.6,1,a));e.x=t+(gv.x-t)*o;let s=16*Math.sin(Math.PI*a**.72);e.y=n+(gv.y-n)*a-s;let c=Math.min(1.4,r+.35);e.rot=a<.14?r+(c-r)*$(0,.14,a):a<.55?c+(.25-c)*$(.14,.55,a):.25+(gv.rot-.25)*$(.55,.84,a)}function vv(e){let t=.62,n=e-.2;return n-=Math.floor(n),n<t?-Math.cos(Math.PI*n/t):Math.cos(Math.PI*(n-t)/.38)}var yv=.72,bv=.86,xv=3.5,Sv=class{mode=0;x=0;y=0;rot=0;flip=1;anchor=0;worldX=0;fromX=0;fromY=0;fromRot=0;fromFlip=1;swung=0;span=1;t=0;length=.08;toX=0;toFlip=1;hop=6;plant(e,t,n,r){this.mode=1,this.anchor=n,this.worldX=e+t*n/$_,this.flip=r,this.x=n,this.y=0,this.rot=0}lift(e){this.mode=e,this.fromX=this.x,this.fromY=this.y,this.fromRot=this.rot,this.fromFlip=this.flip,this.swung=0,this.t=0}startSwing(e){this.lift(2),this.span=Math.max(1-e,dv)}startSettle(e,t,n,r){this.lift(3),this.toX=e,this.toFlip=t,this.length=n,this.hop=r}},Cv=class{near=new Sv;far=new Sv;phase=0;stepPhase=0;lead=0;lastPhase=0;wasRunning=!1;step(){this.lead^=1}reset(e,t,n=!1){this.near.plant(e,t,n?wv:-5,n?-1:1),this.far.plant(e,t,n?Tv:7,1),this.lead=0,this.phase=0,this.lastPhase=0,this.stepPhase=0,this.wasRunning=!1}release(){this.near.mode=0,this.far.mode=0,this.wasRunning=!1}adopt(e,t,n,r,i){e.mode===0&&(e.x=t,e.y=n,e.rot=r,e.flip=i)}ground(e,t,n,r,i,a,o,s,c){let l=(this.lead+r)*.5;l-=Math.floor(l);let u=l-this.lastPhase;u-=Math.round(u),this.wasRunning||(u=0),this.lastPhase=l,this.phase=l;let d=l*2;if(d-=Math.floor(d),this.stepPhase=d,this.wasRunning=a,a&&!o){this.run(this.near,t,n,l,u,i);let e=l+.5;e-=Math.floor(e),this.run(this.far,t,n,e,u,i);return}let f=o?Ev:s?wv:-5,p=o?Dv:s?Tv:7,m=c?.058:.085,h=c?5:6.5,g=this.stand(this.far,e,t,n,p,1,m,h,!0,o);this.stand(this.near,e,t,n,f,s&&!o?-1:1,m,h,c||!g,o)}run(e,t,n,r,i,a){let o=!1;if((e.mode===0||e.mode===3)&&(r<.5||e.y>-3?e.plant(t,n,e.x,1):(e.startSwing(r),o=!0)),e.mode===1){e.anchor=n*(e.worldX-t)*$_;let o=mv(e.anchor,a);fv(e,e.anchor,pv(o)),e.flip=1,(o>=1-Math.abs(i)/.5*.5||e.anchor>50||r>=yv&&r<=bv)&&e.startSwing(r);return}o||(e.swung+=Math.abs(i));let s=e.swung/e.span;if(s>=1){let r=(e.swung-e.span)*a;e.plant(t,n,34-r,1),fv(e,e.anchor,pv(mv(e.anchor,a)))}else _v(e,e.fromX,e.fromY,e.fromRot,s),e.flip=Q(e.fromFlip,1,$(0,.5,s))}stand(e,t,n,r,i,a,o,s,c,l){if((e.mode===0||e.mode===2)&&e.startSettle(i,a,o,s),e.mode===1){if(l&&(e.worldX=n+r*e.anchor/$_),e.anchor=r*(e.worldX-n)*$_,(Math.abs(e.anchor-i)>xv||e.flip!==a)&&c)e.startSettle(i,a,o,s);else{let n=l?.42:0,r=-e.rot+(n- -e.rot)*Z(t*30);return fv(e,e.anchor,r),!1}}(e.toX!==i||e.toFlip!==a)&&(e.toX=i,e.toFlip=a),e.t+=t;let u=Z(e.t/e.length),d=$(0,1,u);return e.x=Q(e.fromX,e.toX,d),e.y=Q(e.fromY,0,u)-e.hop*Math.sin(Math.PI*u),e.rot=Q(e.fromRot,0,d),e.flip=Q(e.fromFlip,e.toFlip,d),u>=1?(e.plant(n,r,e.toX,e.toFlip),!1):!0}},wv=-8.5,Tv=8.5,Ev=12,Dv=25,Ov=`#92592e`,kv=`#694128`,Av=`#ffe1a8`,jv=`#d9ac77`;function Mv(e,t,n,r,i,a,o,s,c){let l=r-t,u=i-n,d=Math.max(.01,Math.hypot(l,u)),f=o*Math.sqrt(Math.max(0,a*a-d*d/4)),p=(t+r)/2-1.45*f*u/d,m=(n+i)/2+1.45*f*l/d;Kh(e,t,n,p,m,r,i,Y,s+2.6),Kh(e,t,n,p,m,r,i,c?kv:Ov,s)}function Nv(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.scale(i<0?-1:1,1),e.rotate(r),X(e,`M-10 -4 Q-11 -9 -5 -14 Q-2 -12 1 -13 L3 -14 Q4 -10 8 -10 Q11 -13 14 -10 Q18 -12 20 -8 Q24 -7 22 -3 Q21 0 17 0 Q9 1 5 -1 Q1 -2 -3 0 Q-9 2 -10 -4Z`,a?jv:Av,Y,1.8),X(e,`M9 -8 Q6 -5 8 -2 M15 -8 Q13 -5 15 -2`,``,a?`#9a704e`:`#a77e55`,1.2),o>.05&&(e.save(),e.globalAlpha*=o,e.translate(3,-2),e.scale(1,.35+.65*o),X(e,`M-12 -1 C-12 -5 -8 -6 -5 -5 Q0 -3 4 -8 Q8 -13 15 -10 C21 -7 19 -1 15 2 Q9 6 2 4 Q-1 2 -5 3 Q-11 5 -12 -1Z`,a?`#e2b17b`:`#f2c691`,Y,1.5),Gh(e,9,-3,5,3.2,a?`#c18c65`:`#dfaa76`,-.4),Gh(e,14,-6.9,2.6,1.8,`#f9d8a5`,-.35),e.restore()),e.restore()}function Pv(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(r);let o=a?`#e7be89`:Av;i>.5?X(e,`M-7 4 Q-10 0 -16 -2 Q-19 -5 -16 -7 Q-13 -8 -8 -5 L-12 -14 Q-13 -18 -10 -18 Q-7 -18 -4 -10 L-4 -18 Q-4 -21 -1 -21 Q2 -21 2 -11 L5 -17 Q7 -20 10 -17 Q12 -15 7 -7 Q13 -9 14 -6 Q15 -2 8 1 Q4 9 -3 8Z`,o,Y,1.8):(X(e,`M-8 -3 C-10 -9 -4 -12 0 -11 Q6 -13 8 -9 Q13 -9 13 -4 Q15 0 10 4 Q9 8 3 8 Q-2 10 -5 6 Q-9 7 -11 3 Q-12 -1 -8 -3Z`,o,Y,1.9),X(e,`M-7 2 Q-6 -5 0 -5 Q5 -5 5 -1 Q5 2 2 2 M9 3 Q7 4 6 2`,``,Y,1.25)),e.restore()}function Fv(e,t,n){e.save(),e.translate(-11,2),e.rotate(t*.12-n*.44),e.scale(1.17+n*.12,.95-n*.28),X(e,`M3 -3 C-14 6 -31 1 -32 -15 C-34 -27 -22 -37 -24 -48 C-25 -58 -36 -62 -43 -59 C-52 -57 -57 -48 -56 -40 C-55 -35 -49 -34 -47 -39 C-45 -47 -40 -51 -36 -49 C-28 -47 -33 -37 -36 -31 C-47 -9 -37 7 -22 11 Q-7 15 4 6Z`,Ov,Y,2.3),X(e,`M-52 -49 Q-46 -62 -35 -55 Q-45 -58 -52 -46Z`,`#b98245`,``),e.restore()}function Iv(e){X(e,`M-12 -36 C-6 -41 4 -40 9 -35 Q13 -30 14 -22 C21 -12 18 -1 10 4 Q-3 11 -15 4 Q-19 2 -19 -2 L-17 -1 L-19 -7 Q-15 -17 -16 -24 Q-19 -30 -12 -36Z`,Ov,Y,2.2),X(e,`M5 -31 C11 -28 11 -23 14 -18 Q21 -2 8 3 Q-1 7 -3 1 Q-4 -6 0 -14 Q4 -22 5 -31Z`,Av,``),Kh(e,-14,-16,-15,-6,-11,-1,`#774729`,1.3)}function Lv(e,t,n,r){e.save(),e.translate(t,n),r&&e.scale(-.82,.85),X(e,`M8 -9 C-2 -17 -16 -11 -16 0 C-17 10 -9 17 0 15 C9 15 14 6 11 -3Z`,r?jv:Av,Y,2.2),X(e,`M-10 4 C-11 -4 -4 -8 2 -5 Q5 -4 7 -1 Q1 -4 -2 -2 Q-4 0 -3 3`,``,`#9a663e`,1.6),e.restore()}function Rv(e,t,n,r,i,a,o){let s=i*(1-.3*a),c=Z(r)*(1-i);Lv(e,26-1.5*s,-3,!0),X(e,`M-28 10 C-33 1 -30 -15 -24 -22 L-31 -19 Q-29 -27 -20 -29 Q-23 -36 -16 -40 Q-17 -33 -14 -31 Q-11 -42 -1 -41 Q-4 -35 -4 -33 Q1 -39 8 -38 L3 -32 C16 -33 24 -23 27 -12 Q31 -3 27 9 C25 23 7 30 -7 26 Q-23 25 -28 10Z`,Ov,Y,2.15),X(e,`M-25 -20 Q-20 -30 -10 -29 Q-20 -27 -25 -17Z`,`#b77b3e`,``),e.save(),e.translate(-5.3*s,0),X(e,`M-13 -17 C-4 -29 8 -27 13 -20 Q20 -30 25 -21 Q31 -15 28 -4 C36 -1 37 9 32 16 Q30 24 15 26 Q3 29 -5 22 Q-13 18 -12 8 C-18 4 -19 -8 -13 -17Z`,Av,Y,1.45),X(e,`M-12 7 Q-8 13 -4 14 Q-6 25 12 25 Q0 29 -7 21Z`,`#ebc18a`,``),e.restore(),Lv(e,-23-s*3,6+s*.6,!1);let l=Q(2,-8.5,s),u=Q(18,10.5,s);for(let r=0;r<2;r++){let d=r===0,f=d?u:l,p=d?.82+.14*s:1;e.save(),e.translate(f,-9+(d?-.6:0));let m=Math.max(o,.99*n*(1-c)*(1-i));e.scale(p,p),m>.84?Kh(e,-6.5,0,0,5,6.5,-1.6,Y,2):(e.scale(1,1-.92*m),Gh(e,0,0,7.5,9.6+i,`#fff3d7`,-.18*(1-s),Y,1.6),Gh(e,2.6*(1-s)+1.05*t,-3.2*t-2.2*n+4.2*c+2.6*a,2.8-.4*i,4.4-.6*i,Y,.08)),e.restore(),e.save(),e.translate(f,-21-1.5*i+(d?-2:2.7)*t),e.rotate((d?-.32:.52)*t+(d?-.14:.12)*c),X(e,`M-7 1 Q-2 -6 7 -2 Q1 -3 -6 3Z`,Y,``),e.restore()}let d=Q(19,1.5,s);Gh(e,d,0,4.4,3.2,`#e6a16a`,-.17,Y,1.15),Gh(e,d-1,-1,1.6,.65,`#ffdf9f`);let f=Q(18,0,s);e.save(),e.translate(f,14),i>.45?(Gh(e,1,0,3.2+a*3.7,4.1+a*1.4,`#512c21`,0,Y,1.3),a>.4&&Gh(e,1,2.2,3,1.5,`#d98266`)):(Kh(e,-7,-n,1,1+7*n-7*t,7,-3*n+t,Y,1.8),n>.45&&Kh(e,-8,0,-8,-3,-5,-3,Y,1.2)),e.restore()}var zv=2*Math.PI,Bv=448,Vv=245/320*Bv,Hv=class{root=new Mr;pen=Hh(Bv,Bv);cel=Uh(this.pen,2.95,2.95);feet=new Cv;time=0;phase=0;fresh=!0;facing=1;pose=`run`;vy=0;vx=0;grounded=!0;stepFrac=0;stepLength=0;height=1.4;doubt=0;beat=0;march=0;fear=0;drop=0;air=0;climb=0;impulse=0;constructor(){this.cel.position.set(0,(Vv/Bv-.5)*2.95,.34),this.cel.renderOrder=7,this.root.add(this.cel)}reset(){this.fresh=!0,this.time=this.phase=this.march=this.fear=this.drop=this.air=this.climb=this.impulse=0}set(e,t,n,r,i,a,o,s){!this.fresh&&i===`climb`&&(this.phase+=(t-this.root.position.y)/1.5),this.root.position.set(e,t,0),this.facing=n,this.pose=i,this.doubt=r,this.vy=a,this.height=o,this.beat=s}extras(e){this.grounded=e.grounded,this.vx=e.vx,this.stepFrac=e.stepFrac,this.stepLength=e.stepLen}step(){this.feet.step()}jump(){this.impulse=.08}land(e){this.impulse=-.065-.14*Math.min(1,e)}jolt(e){this.impulse=Math.max(-.16,e*.027)}setMood(){}wake(){}holdSign(){}exhale(){}startle(){}toss(){}flail(){}aware(){return!0}update(e){this.fresh&&=(this.feet.reset(this.root.position.x,this.facing),!1),this.time+=e;let t=this.pose===`gulp`,n=this.pose===`fall`,r=this.pose===`climb`,i=this.grounded&&!t&&!n&&!r,a=i&&Math.abs(this.vx)>.35,o=1-Math.exp(-24*e);this.march+=(+!!a-this.march)*o,this.fear+=((t||n?1:0)-this.fear)*(1-Math.exp(-36*e)),this.drop+=(+!!n-this.drop)*o,this.air+=(+(!i&&!t)-this.air)*o,this.climb+=(+!!r-this.climb)*o,this.impulse*=Math.exp(-14*e),i||t?(this.feet.ground(e,this.root.position.x,this.facing,this.stepFrac,this.stepLength*2*$_,a,a&&this.vx*this.facing<-.5,t,t),this.phase=this.feet.phase):this.feet.release(),this.draw()}draw(){let e=this.pen,t=this.march*(1-this.fear)*(1-this.air),n=Z((1.4-this.height)/.6),r=Math.cos(this.phase*zv),i=Z(Z(this.doubt)*(1-this.fear)*2-.65),a=(1-t)*(1-this.fear)*(1-this.air)*(1-n),o=this.pose===`gulp`?Math.max(0,1-Math.abs(this.beat-.64)/.22):0,s=-42-2.6*vv(this.feet.stepPhase)*t+1.1*Math.sin(this.time*2.5)*a+19*n,c=-.075*t+.04*r*t+.6*n-.13*this.drop;e.clearRect(0,0,Bv,Bv),e.save(),e.translate(Bv/2,Vv);let l=Bv/2.95/$_;e.scale(l*this.facing*(1-this.impulse*.3),l*(1+this.impulse)),e.save(),e.translate(0,s),e.rotate(c),Fv(e,Math.sin(this.phase*zv-.75)*t+Math.sin(this.time*2)*.24,this.fear),e.restore(),this.leg(e,!0,s,n),this.leg(e,!1,s,n),e.translate(0,s),e.rotate(c);let u=1-.32*n;e.scale(1+.04*n,u),this.arm(e,!0,r,t,a,i),Iv(e);let d=3+10*n+2.5*i-4*this.fear,f=-61+1.2*Math.sin(this.time*2.5)*a+2.6*i+4*o;e.save(),e.translate(d,f),e.rotate(.055*a-.16*t+.25*i+.14*this.drop);let p=Math.max(0,1-Math.abs(this.time%3.15-2.53)/.085)*(1-this.fear);Rv(e,a,t,i,this.fear,this.drop,p),e.restore(),this.arm(e,!1,r,t,a,i),e.restore(),this.cel.material.map.needsUpdate=!0}leg(e,t,n,r){let i=t?this.feet.far:this.feet.near,a=t?-1:1,o=i.x+(t?6:-6),s=i.y,c=i.rot;if(i.mode===2){let e=Math.sin(Math.PI*Z(i.swung/i.span))*this.march;o+=7*e,s-=12*e}if(this.air>.001){let e=1-Z(Math.abs(this.vy)/10),n=Math.cos(this.phase*zv)*a,r=a*(17+8*e),i=t?-11-11*e:-26-6*e;r=Q(r,14+6*n,this.climb),i=Q(i,-16+14*n,this.climb),r=Q(r,t?-11:22,this.drop),i=Q(i,t?-15:-27,this.drop),o=Q(o,r,this.air),s=Q(s,i,this.air),c=Q(c,-.42*a,this.air)}let l=i.flip<0&&this.air<.5?-1:1,u=o+l*8*Math.sin(c),d=s-8*Math.cos(c);Mv(e,-a*6,n-1,u,d,19+3*r,-.82,8.4,t);let f=Z(-c*1.8)*Z((o+4)/22)*this.march;Nv(e,o,s,c,l,t,f)}arm(e,t,n,r,i,a){let o=t?-1:1,s=o*(8-29*n*r),c=-19-11*o*n*r;s=Q(s,t?-23:26,i),c=Q(c,t?-4:-31,i),s=Q(s,o*15,a*.6),c=Q(c,-30,a*.6),s=Q(s,o*29,this.air),c=Q(c,-36,this.air);let l=o*Math.cos(this.phase*zv);s=Q(s,21,this.climb),c=Q(c,-40-16*l,this.climb),s=Q(s,o*14,this.fear),c=Q(c,-24,this.fear),s=Q(s,o*45,this.drop),c=Q(c,-39-o*5,this.drop);let u=Math.max(this.drop,this.air*(1-this.climb)*(1-this.fear)*.78),d=t?1:Q(-.72,1,i);Mv(e,t?-7:-3,-31-3*a,s,c,21,d,8.5,t),Pv(e,s,c,.26*o-.58*i+.4*o*this.drop,u,t)}dispose(){this.cel.material.map.dispose(),this.cel.material.dispose(),this.cel.geometry.dispose(),this.root.removeFromParent()}},Uv=`#261910`,Wv=`#fcdaa4`,Gv=`#f3c48e`,Kv=`#3a2a1d`,qv=`#94714b`,Jv=`#fdf3e1`,Yv=`#f8a876`,Xv=`#fdc79d`,Zv=`#c2512a`,Qv=`#8e3519`,$v=`#69643a`,ey=`#4a4628`,ty=`#59552f`,ny=`#87834c`,ry=`#dc9a2f`,iy=`#fdecc9`,ay=`#e6cb9d`,oy=`#3f2d21`,sy=`#665040`,cy=`#fde6b9`,ly=`#e3c896`,uy=`#4a3324`,dy=`#3b281c`,fy=`#a67d58`,py=`#c57f2c`,my=`#a2661f`,hy=`#d99233`,gy=`#e3a440`,_y=`#b3712a`,vy=`#c58530`,yy=`#31595a`,by=`#4a7a76`,xy=`#fcdca4`,Sy=`#4a251c`,Cy=`#de7a5c`,wy=29.5,Ty=26.5,Ey=21,Dy=20.5,Oy=16.5,ky=15.5;function Ay(){return{curlLean:0,curlHook:0,tailA:0,tailB:0,tailBendA:0,tailBendB:0,flutter:0,flutterAmp:0,bagSwing:0,bagLift:0,note:0,time:0}}function jy(){return{sign:0,face:1,bone:0,napkin:0}}function My(e,t,n,r,i,a,o,s,c,l=1.35){e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(r,i,a,o),e.lineWidth=s+l*2,e.strokeStyle=Uv,e.stroke(),e.lineWidth=s,e.strokeStyle=c,e.stroke()}function Ny(e,t,n){e.fillStyle=t,e.fill(),n>0&&(e.lineWidth=n,e.strokeStyle=Uv,e.stroke())}function Py(e,t,n,r,i,a,o,s){e.beginPath(),e.ellipse(t,n,Math.max(.01,r),Math.max(.01,i),a,0,Math.PI*2),Ny(e,o,s)}function Fy(e,t,n){e.lineWidth=n,e.strokeStyle=t,e.stroke()}var Iy=new Map;function Ly(e){let t=Iy.get(e);return t||(t=new Path2D(e),Iy.set(e,t)),t}function Ry(e,t,n,r,i=Uv){let a=Ly(t);n&&(e.fillStyle=n,e.fill(a)),r>0&&(e.lineWidth=r,e.strokeStyle=i,e.stroke(a))}var zy=0,By=0,Vy=1,Hy=0,Uy=0,Wy=0;function Gy(e,t){Uy=zy+e*Vy-t*Hy,Wy=By+e*Hy+t*Vy}function Ky(e,t,n,r,i,a){let o=Z(t[3]),s=t[2],c=42*t[5];zy=t[0],By=-t[1],Vy=Math.cos(s),Hy=Math.sin(s);let l=t[4];Gy(Q(1,-15.5,o),-c+5-5*l);let u=Uy,d=Wy;Gy(Q(3.5,15.5,o),-c+5-5*l);let f=Uy,p=Wy;Gy(Q(-.5,-6.5,o),-3);let m=Uy,h=Wy;Gy(Q(1.5,6.5,o),-3);let g=Uy,_=Wy;Gy(0,-c);let v=Uy,y=Wy;Gy(t[31],-t[32]);let b=Uy,x=Wy;i?.set(b,x),Gy(t[36],-t[37]);let S=Uy,C=Wy,w=v+t[8],T=y-23-t[9]+3*l;if(a){let e=Ty*(1-t[13]);a.set(w+e*Math.sin(t[12]),T-e*Math.cos(t[12]))}let E=o<.5&&t[53]<.5;E&&(r.sign>.04&&kb(e,S,C,r.sign,r.face),fb(e,f,p,S,C,t[40],t[38],t[39],!0)),qy(e,g,_,t[47],t[48],t[49],t[50],t[51],t[52],!0),qy(e,m,h,t[41],t[42],t[43],t[44],t[45],t[46],!1),o>=.5&&rb(e,v,y,s,o,n),e.save(),e.translate(zy,By),e.rotate(s),tb(e,o,c,t[6],t[7]),e.restore(),o<.5&&rb(e,v,y,s,o,n),db(e,o,c,n,t[57]),e.save(),e.translate(v+t[8]*.35,y-t[9]*.3+2*l),e.rotate(s*.6),nb(e,o,t[6],t[7]),r.napkin>.05&&jb(e,r.napkin),e.restore();let D=t[53];D>.02&&(Gy(t[54],-t[55]),Db(e,Uy,Wy,t[56],D)),E||(r.sign>.04&&kb(e,S,C,r.sign,r.face),fb(e,f,p,S,C,t[40],t[38],t[39],!1)),t[9]>5&&My(e,v,y+2,(v+w)/2,(y+T)/2,w,T,9.5,Gv,1.3),i||vb(e,t,n,w,T),r.bone>.04&&Ab(e,b,x,r.bone),fb(e,u,d,b,x,t[35],t[33],t[34],!1),i&&vb(e,t,n,w,T)}function qy(e,t,n,r,i,a,o,s,c,l){let u=s>.5,d=o<0?-1:1,f=u?r:r+d*ev*Math.sin(a),p=u?i-4:i-ev*Math.cos(a);cv(t,n,f,p,Ey,Dy,c);let m=sv.x,h=sv.y;if(My(e,t,n,2*m-(t+f)/2,2*h-(n+p)/2,f,p,7.4,l?sy:oy,1.2),u){Yy(e,r,i,a,l);return}e.save(),e.translate(r,i),e.scale(d*Math.max(.62,Math.abs(o)),1),e.rotate(a),Jy(e,l);let g=Math.atan2(m-f,p-h)*d;e.translate(-.6,-ev+1),e.rotate((g-a)*.45),Ry(e,`M-7 3.4 Q-9 -1.6 -7.4 -6.6 Q-4.4 -9.6 -0.8 -7.8 Q2.6 -10 6.8 -7 Q9 -1.8 7 3.4 Q0 5.8 -7 3.4Z`,l?ly:cy,1.8),Ry(e,`M-5.2 -2.4 Q-1.4 -0.8 2.6 -2.6 M-4 1.4 Q0 2.8 4.2 1.2`,``,1.05,`#c9ab7b`),e.restore()}function Jy(e,t){Ry(e,`M-10 -3 Q-12.4 -9 -9 -12.8 Q-4.6 -15 -0.4 -12.6 Q3.4 -10.4 7 -12.8 C12.4 -19.6 24.6 -17.6 26 -8.6 Q26.8 -4.6 24.8 -3Z`,t?dy:uy,2.2),t||(e.save(),e.translate(17.2,-12.4),e.rotate(-.3),Py(e,0,0,4.2,2,0,fy,0),e.restore()),Ry(e,`M-11 -3.4 L-11.2 -0.4 Q-11.1 0.3 -10.2 0.3 L-2.6 0.3 L-2.2 -1.1 L2.8 -1.1 L3.6 0.3 L22.4 0.3 Q25.8 0.1 25.6 -3.4Z`,t?my:py,1.6)}function Yy(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(r),Py(e,0,-3.4,11.6,16.2,0,i?dy:uy,2.2),Py(e,0,.6,9.8,14.4,0,i?my:py,1.6),Ry(e,`M-7 7 Q0 5 7 7 M-8.4 -1.6 Q0 -3.6 8.4 -1.6`,``,1.3,`#8a5518`),e.restore()}var Xy=9,Zy=[6.5,12.5,15,15.8,15.6,15.6,16.4,18.2,20.6],Qy=[-7.5,-12.5,-14.4,-14.8,-14.4,-14.4,-15.4,-17.4,-20],$y=[11,16.2,18,18,17.4,17,17.6,19.6,22];function eb(e,t,n){if(n<=0)return 0;let r=(e-t)/.17;return n*Math.exp(-r*r)}function tb(e,t,n,r,i){let a=-n,o=n+1.5;e.beginPath();let s=Q(Qy[0],-$y[0],t),c=a;e.moveTo(s,c);for(let n=1;n<Xy;n++){let l=n/8,u=Q(Qy[n],-$y[n],t)-eb(l,r,i)*(.3+.7*t),d=a+o*l;e.quadraticCurveTo(s,c,(s+u)/2,(c+d)/2),s=u,c=d}let l=s,u=c,d=Q(Zy[8],$y[8],t);e.quadraticCurveTo(s,c,s+1.5,c+1.2),e.quadraticCurveTo((l+d)/2,u+6.5,d-1.5,u+1.2),s=d,c=u;for(let n=7;n>=0;n--){let l=n/8,u=Q(Zy[n],$y[n],t)+eb(l,r,i),d=a+o*l;e.quadraticCurveTo(s,c,(s+u)/2,(c+d)/2),s=u,c=d}if(e.quadraticCurveTo(s,c,s-1,c-1),e.quadraticCurveTo(Q(-.5,0,t),a-5.5,Q(Qy[0],-$y[0],t),a),e.closePath(),Ny(e,$v,2.4),i>.2&&r>-.05&&r<1.08){let n=a+o*r,s=Q(Zy[4]-5,0,t),c=i*1.5;Py(e,s,n,c*1.18,c,0,ny,0),e.beginPath(),e.ellipse(s,n,c*1.18,c,0,.05,Math.PI-.05),Fy(e,Uv,1.9),e.beginPath(),e.ellipse(s-c*.3,n-c*.35,c*.42,c*.2,-.4,0,Math.PI*2),e.fillStyle=`#a8a467`,e.fill()}let f=a+o*.72;e.beginPath(),e.moveTo(Q(Qy[6],-$y[6],t)+1.2,f),e.quadraticCurveTo(Q(0,0,t),f+4,Q(Zy[6],$y[6],t)-1.2,f-.4),Fy(e,ey,1.5);let p=Q(9.5,0,t),m=Q(15.5,.5,t);e.beginPath(),e.moveTo(p,a+7),e.quadraticCurveTo(Q(13.5,1.2,t),a+o*.55,m,u+2.5),Fy(e,ey,1.4);let h=e=>eb(e,r,i)*(1-2*t);Py(e,Q(8.6,-4.2,t)+h(.5),a+o*.5,2.5,2.6,0,ry,1.2),Py(e,Q(10.4,-4.6,t)+h(.8),a+o*.8,2.6,2.7,0,ry,1.2)}function nb(e,t,n,r){let i=eb(.02,n,r)*.55,a=Q(14.5,15.5,t)+i,o=Q(8.5,0,t),s=Q(8.5,15.5,t)+i*1.6,c=Q(5.5,9.5,t);e.beginPath(),e.moveTo(o-c,3.5),e.quadraticCurveTo(o-c*.4,5+s*.7,o+.6,4+s),e.quadraticCurveTo(o+c*.6,5+s*.6,o+c,3),e.closePath(),Ny(e,Zv,1.9),e.beginPath(),e.moveTo(-a,-3.2),e.quadraticCurveTo(-a-2.6,2.6,-a+2.4,6.2),e.quadraticCurveTo(0,12.5+i,a-2.4,6.2),e.quadraticCurveTo(a+2.6,2.6,a,-3.2),e.quadraticCurveTo(0,3.6,-a,-3.2),e.closePath(),Ny(e,Zv,2.1),e.beginPath(),e.moveTo(-a*.55,6.4),e.quadraticCurveTo(-a*.1,8.6,a*.4,6.6),Fy(e,Qv,1.2)}function rb(e,t,n,r,i,a){let o=t+Q(-12.5,-15,i)-6*Math.sin(r)*(1-i),s=n+Q(2.6,4.5,i),c=1+.5*Z(a.bagLift);ib(e,o,s+1.6,a.tailB,a.tailBendB,35*c,a.flutter+1.7,a.flutterAmp,!0),ib(e,o,s,a.tailA,a.tailBendA,41*c,a.flutter,a.flutterAmp,!1),Py(e,o+1.5,s+.6,4.3,3.9,0,Zv,1.8)}function ib(e,t,n,r,i,a,o,s,c){let l=a/6,u=t,d=n;for(let e=0;e<=6;e++){let t=e/6,n=Math.PI-r-i*t*t+s*t*Math.sin(o-t*4.6)*.55,a=(3.4+3.4*t)*(c?.88:1),f=-Math.sin(n),p=Math.cos(n);ab[e]=u+f*a,ob[e]=d+p*a,sb[e]=u-f*a,cb[e]=d-p*a,lb[e]=u,ub[e]=d,u+=Math.cos(n)*l,d+=Math.sin(n)*l}e.beginPath(),e.moveTo(ab[0],ob[0]);for(let t=1;t<6;t++)e.quadraticCurveTo(ab[t],ob[t],(ab[t]+ab[t+1])/2,(ob[t]+ob[t+1])/2);e.lineTo(ab[6],ob[6]),e.lineTo(Q(lb[5],lb[6],.3),Q(ub[5],ub[6],.3)),e.lineTo(sb[6],cb[6]);for(let t=5;t>0;t--)e.quadraticCurveTo(sb[t],cb[t],(sb[t]+sb[t-1])/2,(cb[t]+cb[t-1])/2);e.lineTo(sb[0],cb[0]),e.closePath(),Ny(e,c?Qv:Zv,1.9),c||(e.beginPath(),e.moveTo(lb[1],ub[1]),e.quadraticCurveTo(lb[2],ub[2],lb[4],ub[4]),Fy(e,Qv,1.2))}var ab=new Float32Array(8),ob=new Float32Array(8),sb=new Float32Array(8),cb=new Float32Array(8),lb=new Float32Array(8),ub=new Float32Array(8);function db(e,t,n,r,i){Gy(Q(6.5,13,t),-n+2.5);let a=Uy,o=Wy;Gy(Q(-13.5,-21,t)+4*i,Q(-11,-7.5,t)-3*i);let s=Uy,c=Wy,l=s-a,u=c-o,d=Z(r.bagLift),f=Math.sqrt(l*l+u*u)+18*d,p=Math.atan2(u,l),m=Math.PI*1.14,h=Q(p+r.bagSwing*(1-.7*i),m,d),g=a+Math.cos(h)*f,_=o+Math.sin(h)*f,v=(1-d)*3.5;My(e,a,o,(a+g)/2+v,(o+_)/2+v*.5,g,_-6,3.1,vy,1.2),e.save(),e.translate(g,_),e.rotate(Q(-.1+r.bagSwing*.8,h+Math.PI/2,d)),Ry(e,`M-12.6 -8 Q-13.6 -9.6 -11.4 -9.8 L11.2 -9.8 Q13.6 -9.6 13.2 -7.2 L12.2 7.4 Q11.4 11.2 6.4 11.4 L-7.2 11.4 Q-12 11 -12.4 7Z`,hy,2.1),Ry(e,`M7.6 -8.6 L12.4 -7.6 L11.6 7.2 Q11 10.2 7.6 10.6Z`,_y,0),Ry(e,`M-13 -8.2 Q-13.6 -10.4 -11 -10.4 L11 -10.4 Q13.8 -10.2 13.2 -7.6 Q10.2 2.4 0.4 2.8 Q-9.6 2.6 -13 -8.2Z`,gy,1.9),Ry(e,`M-1.8 0.2 L3 0.2 L3 5.6 L-1.8 5.6Z`,`#f3c668`,1.2),Ry(e,`M-9 -7.4 Q0 -5.8 9.2 -7.6`,``,1,`#f6cf85`),e.restore()}function fb(e,t,n,r,i,a,o,s,c){cv(t,n,r,i,Oy,ky,a);let l=sv.x,u=sv.y,d=r-l,f=i-u,p=Math.max(.001,Math.sqrt(d*d+f*f)),m=r-d/p*8,h=i-f/p*8;My(e,t,n,2*l-(t+m)/2,2*u-(n+h)/2,m,h,9.4,c?ty:$v,1.3),e.save(),e.translate(r,i),e.rotate(Math.atan2(f,d)+o),pb(e,s,c),e.restore()}function pb(e,t,n){let r=n?ay:iy;if(Ry(e,`M-12.2 -5.8 Q-14 0 -12.2 5.8 L-6.6 7 Q-5.2 0 -6.6 -7Z`,r,1.8),t>.5){let n=.9+.14*$(.5,1,t);e.save(),e.scale(n,n),e.lineCap=`round`;for(let t=0;t<2;t++)e.strokeStyle=t===0?Uv:r,e.lineWidth=t===0?8.8:5.6,e.beginPath(),e.moveTo(1,-3),e.lineTo(12,-10.5),e.moveTo(2.5,0),e.lineTo(16,-.5),e.moveTo(1,3),e.lineTo(12,9.5),e.moveTo(-2.5,-2),e.lineTo(-2,-13.5),e.stroke(),t===0?Py(e,-1,0,9,8.8,0,Uv,0):Py(e,-1,0,7.4,7.2,0,r,0);e.restore()}else Ry(e,`M-7.4 -7 C-6 -12.4 4 -13 8.4 -9.2 C11.4 -8.6 13.4 -5.4 12.2 -2.6 C14.2 0 13.6 3.8 10.8 5.2 C10.6 8.8 6.6 11.2 3.2 10 C-1.2 11.8 -6.4 10.4 -7.4 6.6 C-9 2 -9 -2.6 -7.4 -7Z`,r,2),Ry(e,`M12 -2.8 Q8.6 -3 7 -5 M10.8 5 Q7.8 3.6 6.4 1.6`,``,1.25),Ry(e,`M-2.6 -11.4 Q2.6 -8.4 1.6 -4.4 Q0.6 -1.6 -3 -2`,``,1.3)}var mb=0,hb=0,gb=0;function _b(e,t,n,r,i){let a=Math.cos(t),o=a*Math.sin(e),s=Math.sin(t),c=a*Math.cos(e),l=Math.cos(r),u=Math.sin(r),d=s*l+c*u,f=-s*u+c*l,p=Math.cos(n),m=Math.sin(n);mb=(o*p+f*m)*wy*i,hb=-d*Ty*i,gb=-o*m+f*p}function vb(e,t,n,r,i){let a=t[10],o=t[11],s=t[13];e.save(),e.translate(r,i),e.rotate(t[12]),e.scale(1+s*.5,1-s),_b(-1.66,-.42,a,o*.4,1);let c=mb,l=hb,u=gb;_b(1.66,-.42,a,o*.4,1);let d=mb,f=hb,p=gb;p>-.2&&Math.abs(d)>wy*.8&&yb(e,d,f,1),u>-.2&&Math.abs(c)>wy*.8&&yb(e,c,l,-1),Tb(e,t,n,a),e.beginPath(),e.ellipse(0,0,wy,Ty,0,0,Math.PI*2),e.fillStyle=Gv,e.fill(),e.save(),e.clip(),Py(e,3.2+2*Math.sin(a),-3.4,wy,Ty,0,Wv,0),e.restore(),e.beginPath(),e.ellipse(0,0,wy,Ty,0,0,Math.PI*2),Fy(e,Uv,2.5),u>-.2&&Math.abs(c)<=wy*.8&&yb(e,c,l,-1),p>.25&&Math.abs(d)<=wy*.8&&yb(e,d,f,1),Eb(e,t,n,a,o),e.restore()}function yb(e,t,n,r){e.save(),e.translate(t,n),e.scale(r,1),Py(e,1.6,0,6,7.8,.1,Wv,2.1),e.beginPath(),e.moveTo(3.2,-3.6),e.quadraticCurveTo(-.6,-1.8,1.2,1.6),e.quadraticCurveTo(2,2.8,3.4,2.4),Fy(e,`#a9703f`,1.3),e.restore()}var bb=10,xb=new Float32Array(11),Sb=new Float32Array(11),Cb=new Float32Array(11),wb=new Float32Array(11);function Tb(e,t,n,r){let i=t[14]+n.curlLean,a=Math.max(0,t[15]+n.curlHook),o=47*t[16]/bb,s=2.5-3.5*Math.sin(r),c=-24.1,l=0,u=0;for(let e=0;e<=bb;e++){let t=e/bb;l=-Math.PI/2+.3-i*(.3+.7*t)-a*(1.98*$(.08,.56,t)+.22*t*t),u=1.15+4.7*$(.28,.9,t);let n=-Math.sin(l),r=Math.cos(l);xb[e]=s+n*u,Sb[e]=c+r*u,Cb[e]=s-n*u,wb[e]=c-r*u,e<bb&&(s+=Math.cos(l)*o,c+=Math.sin(l)*o)}e.beginPath(),e.moveTo(xb[0],Sb[0]);for(let t=1;t<bb;t++)e.quadraticCurveTo(xb[t],Sb[t],(xb[t]+xb[t+1])/2,(Sb[t]+Sb[t+1])/2);e.lineTo(xb[bb],Sb[bb]),e.arc(s,c,u,l+Math.PI/2,l-Math.PI/2,!0);for(let t=9;t>0;t--)e.quadraticCurveTo(Cb[t],wb[t],(Cb[t]+Cb[t-1])/2,(wb[t]+wb[t-1])/2);e.lineTo(Cb[0],wb[0]),e.closePath(),Ny(e,Kv,2.1),e.beginPath(),e.moveTo(Q(Cb[5],xb[5],.24),Q(wb[5],Sb[5],.24)),e.quadraticCurveTo(Q(Cb[7],xb[7],.2),Q(wb[7],Sb[7],.2),Q(Cb[8],xb[8],.26),Q(wb[8],Sb[8],.26)),e.lineCap=`round`,Fy(e,qv,1.9)}function Eb(e,t,n,r,i){let a=1+t[20],o=Z(t[19]),s=t[17],c=t[18],l=Z(Math.sin(r)*1.25),u=t[28];u>.02&&(e.save(),e.globalAlpha*=u*.62,_b(-.62,-.2,r*.8,i,.98),gb>.1&&Py(e,mb,hb,6.2*gb,3.6,0,`#f08a6c`,0),_b(.62,-.2,r*.8,i,.98),gb>.1&&Py(e,mb,hb,6.2*gb,3.6,0,`#f08a6c`,0),e.restore());for(let n=0;n<2;n++){let l=n===0;if(_b(l?.31:-.31,.17,r*.72,i*.8,1),gb<.12)continue;let u=Math.max(.5,gb**.75),d=7.1*u*a,f=9.7*a,p=mb,m=hb;e.save(),e.translate(p,m-4.5*$(.3,.85,t[26])),e.translate(0,f*.25*o),e.scale(1,Math.max(.06,1-.94*o)),Py(e,0,0,d,f,0,Jv,1.6);let h=2.75*t[21]*Math.min(1,u+.15),g=4.3*t[21],_=Math.max(0,d-h-1),v=Math.max(0,f-g-1),y=s*_,b=c*v;Py(e,y,b,h,g,0,Uv,0),Py(e,y-h*.3,b-g*.42,h*.34,g*.26,0,Jv,0),e.restore();let x=15.5+4.6*t[22]+f-9.7,S=t[23],C=(l?-1:1)*2.6*S;e.beginPath(),e.moveTo(p-5.4*u,m-x+1.6+C),e.quadraticCurveTo(p,m-x-2.4,p+5.4*u,m-x+1.6-C),e.lineCap=`round`,Fy(e,Uv,2)}_b(0,-.11,r*1.14,i*.9,1.12);let d=mb,f=hb;Py(e,d,f,6.5,5.6,-.18*l,Yv,1.9),Py(e,d-1.3,f-1.9,3,1.5,-.3,Xv,0),_b(0,-.66,r*1.16,i*.9,1);let p=mb,m=hb,h=t[26],g=t[25],_=t[27],v=t[24];if(h>.45){let t=.4+.28*h;e.save(),e.translate(p-4,Math.max(m,f+7+9.5*t)),e.rotate(-.1*l),e.scale(.62+.32*h,t),Ry(e,`M-8.6 -4.4 Q-9.4 -8.2 -4.8 -8 Q1.2 -9.6 7 -7.4 Q10.4 -5.6 9.4 0.4 Q8 8.6 0.8 9.2 Q-6.4 9 -8 2.4Z`,Sy,1.9),Ry(e,`M-5.4 5 Q-1 0.6 4.6 2.6 Q7.2 4.4 6.2 6.4 Q3.6 9 0.6 8.6 Q-3.8 8.4 -5.4 5Z`,Cy,0),Ry(e,`M-1.4 -8.2 L3.6 -8 L3.2 -4.6 L-1 -4.8Z`,Jv,1),e.restore()}else if(g>.3||h>.12){let t=l*g;if(e.save(),e.translate(p+3.4*t,m+.6*t),t>.3){let t=.8+.25*g;e.rotate(-.42),Ry(e,`M-4.6 -4.2 Q-0.4 -4.4 1.6 -5.6 Q5.6 -6.6 6.6 -3 Q5.4 -0.6 6.8 1.6 Q6.6 5.4 2.4 5.4 Q-0.6 4.2 -4.4 4.6`,Wv,1.8),Py(e,5.1*t,-.6,1.25,2.3*t,.1,Sy,0)}else{let t=2.3+2*h+.6*g;Py(e,0,0,t*.82,t*(1-.72*_),0,Sy,1.6),e.beginPath(),e.moveTo(-3,t+2.6),e.quadraticCurveTo(0,t+4.2,3,t+2.6),Fy(e,`#b98350`,1.2)}e.restore()}else if(_>.4)e.beginPath(),e.moveTo(p-4.6,m-.4),e.quadraticCurveTo(p-2,m+1.6,p,m-.2),e.quadraticCurveTo(p+2,m-2,p+4.6,m+.2),e.lineCap=`round`,Fy(e,Uv,1.9);else{let t=8.6+1.4*Math.abs(v),n=p-t-2*l,r=p+t*(1-.45*l);e.beginPath(),e.moveTo(n,m-2.6*v),e.quadraticCurveTo((n+r)/2,m+5.6*v,r,m-3.4*v),e.lineCap=`round`,Fy(e,Uv,2),v>.2&&(e.beginPath(),e.moveTo(n-1.8,m-2.6*v-2.6),e.quadraticCurveTo(n-3,m-2.6*v,n-.6,m-2.6*v+1.6),Fy(e,Uv,1.5))}let y=t[30];if(y>.03){let t=n.note,r=6+9*t;e.save(),e.globalAlpha*=y*(1-$(.55,1,t)),e.translate(p+3.4*l*g+6,m),e.lineCap=`round`,e.beginPath();for(let t=-1;t<=1;t++){let n=-.5+t*.5,i=Math.cos(n),a=Math.sin(n);e.moveTo(i*r,a*r),e.lineTo(i*(r+6.5-Math.abs(t)),a*(r+6.5-Math.abs(t)))}Fy(e,Uv,1.9),e.restore()}let b=t[29];b>.03&&(_b(-.95,.5,r,i,1),e.save(),e.globalAlpha*=Z(b*1.5),e.translate(mb,hb+5*b),Ry(e,`M0 -4.4 Q3.2 0.4 2.2 2.6 Q0 5 -2.2 2.6 Q-3.2 0.4 0 -4.4Z`,`#cfe9f2`,1.2),e.restore())}function Db(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(r);let a=$(0,1,i);e.scale(a*.94,a),Ob(e,15.4),Ny(e,yy,2.3),Ob(e,11.6),Fy(e,by,1.5),e.beginPath();for(let t=0;t<10;t++){let n=-Math.PI/2+t*Math.PI/5,r=t%2==0?7:2.9;t===0?e.moveTo(Math.cos(n)*r,Math.sin(n)*r):e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}e.closePath(),Ny(e,xy,0),e.restore()}function Ob(e,t){e.beginPath();for(let n=0;n<8;n++){let r=Math.PI/8+n*Math.PI/4;n===0?e.moveTo(Math.cos(r)*t,Math.sin(r)*t):e.lineTo(Math.cos(r)*t,Math.sin(r)*t)}e.closePath()}function kb(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(-.12-.9*(1-r)),e.scale(r,r),Ry(e,`M-2 6 L-5 -43 L-1 -44 L3 6Z`,`#a47641`,2),Ry(e,`M-44 -77 Q-45 -80 -41 -80 L29 -78 Q32 -78 31 -74 L30 -39 L-44 -38Z`,`#eda733`,2.4),e.fillStyle=Uv,e.textAlign=`center`,e.font=`bold 16px Georgia,serif`,e.scale(i,1),e.fillText(`LOOK`,-6*i,-62),e.fillText(`DOWN!`,-6*i,-45),e.restore()}function Ab(e,t,n,r){e.save(),e.translate(t+3,n-9),e.rotate(-.5),e.scale(.75*r,.75*r),Ry(e,`M-24 -4 Q-30 -12 -36 -6 Q-40 0 -36 6 Q-30 12 -24 4 L24 4 Q30 12 36 6 Q40 0 36 -6 Q30 -12 24 -4Z`,`#fff0d1`,2.2),e.restore()}function jb(e,t){e.save(),e.translate(4,4),e.scale(t,t),Ry(e,`M-15 0 L19 -2 Q17 18 3 38 Q-11 18 -15 0Z`,`#fffaf0`,1.8),Ry(e,`M-12 4 L16 2 M-9 14 L13 12 M-4 26 L8 25`,``,1.6,`#c9574a`),Ry(e,`M-7 2 L-1 33 M3 1 L3 36 M11 1 L7 31`,``,1.2,`#c9574a`),e.restore()}var Mb=Math.PI*2,Nb=640,Pb=2.95,Fb=245/320*Nb,Ib=.72*$_,Lb=.42,Rb=.55,zb=2.6,Bb=40,Vb=0,Hb=1,Ub=2,Wb=3,Gb=5,Kb=6,qb=7;function Jb(e,t,n){return n<=e||n>=t?0:Math.sin(Math.PI*(n-e)/(t-e))}var Yb=class{crown;root=new Mr;rodGrip=new U;feet=new Cv;act=Vb;pen=Hh(Nb,Nb);cel=Uh(this.pen,Pb,Pb);ex=zh();dangles=Ay();held=jy();cur=nv();from=nv();aim=nv();alt=nv();x=0;y=0;lastX=NaN;lastY=0;face=1;pose=`run`;speed=0;gulpProgress=0;signTarget=0;fresh=!0;time=0;actT=0;fade=1;fadeLen=.08;idleT=10;runW=0;tuckW=0;tinW=1;signLift=0;boneHold=0;tossT=-1;relief=0;caught=0;dread=0;worryT=-1;climbPhase=0;fallFromY=0;impulse=0;moving=!1;stillT=0;pedalling=!1;pedalT=0;seatShift=0;jumped=!1;unseated=!1;seatFromY=0;velX=0;velY=0;curlA=0;curlV=0;curlH=0;curlHV=0;tailA=1.45;tailAV=0;tailB=1.55;tailBV=0;bagA=0;bagV=0;bagLift=0;springClock=0;constructor(e){this.crown=e,this.cel.position.set(0,(Fb/Nb-.5)*Pb,.34),this.cel.renderOrder=7,this.root.add(this.cel),this.stand(this.cur,0),rv(this.from,this.cur)}reset(){this.fresh=!0,this.lastX=NaN,this.act=Vb,this.actT=0,this.fade=1,this.idleT=10,this.runW=0,this.tuckW=0,this.tinW=1,this.signLift=0,this.signTarget=0,this.boneHold=0,this.tossT=-1,this.relief=0,this.caught=0,this.dread=0,this.worryT=-1,this.impulse=0,this.moving=!1,this.stillT=0,this.pedalling=!1,this.pedalT=0,this.seatShift=0,this.velX=0,this.velY=0,this.curlA=0,this.curlV=0,this.curlH=0,this.curlHV=0,this.tailA=1.45,this.tailAV=0,this.tailB=1.55,this.tailBV=0,this.bagA=0,this.bagV=0,this.bagLift=0}extras(e){let t=this.ex;t.seated=e.seated,t.seatX=e.seatX,t.holdRod=e.holdRod,t.carried=e.carried,t.holdBone=e.holdBone,t.grounded=e.grounded,t.vx=e.vx,t.vy=e.vy,t.stepFrac=e.stepFrac,t.stepLen=e.stepLen,t.worry=e.worry}wake(){}set(e,t,n,r,i,a,o,s){if(Number.isFinite(this.lastX)&&i===`climb`){let e=(t-this.y)/1.3;this.climbPhase=((this.climbPhase+e)%1+1)%1}this.x=e,this.y=t,this.face=n,this.pose=i,this.gulpProgress=s,this.root.position.set(e,t,0)}holdSign(e){this.signTarget=+!!e}setMood(e,t){this.speed=t}step(){this.feet.step()}jump(){this.impulse=.1,this.jumped=!0}land(e){this.impulse=-.05-.12*Math.min(1,e),this.act===Gb&&this.exhale()}exhale(){this.relief=1}jolt(e){this.impulse=Math.max(-.08,e*.014)}startle(){}toss(){this.tossT=0,this.boneHold=0}flail(){}aware(){return!0}update(e){let t=this.ex;if(this.time+=e,this.fresh&&(this.fresh=!1,this.lastX=this.x,this.lastY=this.y,this.feet.reset(this.x,this.face,this.tinW>.5),this.stand(this.cur,0)),e>0){let t=(this.x-this.lastX)*this.face*$_/e,n=-(this.y-this.lastY)*$_/e,r=Math.abs(this.x-this.lastX)>1.5||Math.abs(this.y-this.lastY)>1.5;this.bagV-=r?0:(t-this.velX)*.0042,this.velX=r?0:t,this.velY=r?0:n}this.lastX=this.x,this.lastY=this.y;let n=Vb;t.carried?n=qb:t.seated?n=Kb:this.pose===`gulp`?n=Hb:this.pose===`fall`?n=Gb:this.pose===`climb`?n=Wb:t.grounded||(n=Ub),n!==this.act&&this.enter(n),this.actT+=e;let r=1-Math.exp(-e*26),i=n===Vb,a=this.unseated&&n===Ub;if(!(a&&this.seatFromY-this.y<zb)){let r=n===Kb?t.seatX:0;this.seatShift+=(r-this.seatShift)*(1-Math.exp(-e*(a?7:13)))}this.root.position.x=this.x+this.seatShift,this.cel.renderOrder=a&&this.seatFromY-this.y<zb?6:7,this.cel.position.z=this.cel.renderOrder===6?.26:.34,this.jumped=!1,this.speed>.5?(this.moving=!0,this.stillT=0):(this.stillT+=e,(this.speed<.1||this.stillT>.05)&&(this.moving=!1));let o=i&&this.moving;this.runW+=(+!!o-this.runW)*r,this.tuckW+=((i&&this.pose===`tuck`?1:0)-this.tuckW)*r,this.signLift+=(this.signTarget-this.signLift)*(1-Math.exp(-e*18)),this.boneHold+=(+!!t.holdBone-this.boneHold)*(1-Math.exp(-e*20)),this.tossT>=0&&(this.tossT+=e,this.tossT>=Lb&&(this.tossT=-1)),this.relief=Math.max(0,this.relief-e*1.7),this.impulse*=Math.exp(-e*13),this.idleT=i&&!o&&this.pose===`run`?this.idleT+e:0;let s=this.idleT>Rb&&this.signTarget===0&&!t.holdBone&&!t.holdRod&&this.tossT<0&&this.relief<.2;this.tinW+=(+!!s-this.tinW)*(1-Math.exp(-e*(s?9:34)));let c=n===Hb||n===Gb?0:t.worry;c>0?(this.worryT<0&&(this.worryT=0,this.curlV-=9,this.curlHV-=6),this.worryT+=e,this.caught=ov(this.worryT/.11,1.8),this.dread+=(c-this.dread)*(1-Math.exp(-e*14))):(this.worryT>=0&&this.caught>.5&&n===Vb&&(this.relief=.75),this.worryT=-1,this.caught+=(0-this.caught)*(1-Math.exp(-e*12)),this.dread+=(0-this.dread)*(1-Math.exp(-e*12)));let l=this.aim;switch(n){case Vb:this.ground(l);break;case Hb:this.gulp(l,this.gulpProgress);break;case Gb:this.fall(l);break;case Ub:this.air(l);break;case Wb:this.climb(l);break;case Kb:this.seat(l);break;default:this.dangle(l)}if(this.fade<1){this.fade=Math.min(1,this.fade+e/this.fadeLen);let t=this.unseated&&n===Ub?this.fade*this.fade:av(this.fade);iv(this.cur,this.from,l,t)}else rv(this.cur,l);let u=this.cur;if(n===Hb&&Math.abs(t.vx)>1)this.pedalling||(this.pedalling=!0,this.pedalT=0,this.feet.release()),this.pedalT+=e,this.pedal(u);else if(n===Vb||n===Hb){let r=this.feet;if(this.pedalling){this.pedalling=!1;let e=this.pedalT*9.5*Mb;r.adopt(r.near,-2+26*Math.cos(e),-18+15*Math.sin(e),.35,1),r.adopt(r.far,-2-26*Math.cos(e),-18-15*Math.sin(e),.35,1)}let i=2*t.stepLen*$_,a=o&&t.vx*this.face<-.5;if(r.ground(e,this.x,this.face,t.stepFrac,i,o,a,n===Hb||!o&&this.tinW>.5,n===Hb),u[41]=r.near.x,u[42]=r.near.y,u[43]=r.near.rot,u[44]=r.near.flip,u[45]=0,u[47]=r.far.x,u[48]=r.far.y,u[49]=r.far.rot,u[50]=r.far.flip,u[51]=0,n===Hb){let e=$(.8,1,this.gulpProgress);u[43]+=.6*e,u[49]+=.6*e,u[42]-=3*e,u[48]-=3*e}}else this.pedalling=!1;this.sway(e),this.draw()}enter(e){let t=this.act;this.act=e,this.actT=0,rv(this.from,this.cur),this.fade=0;let n=e===Vb||e===Hb,r=t===Vb||t===Hb;if(n&&!r){let e=this.cur;this.feet.adopt(this.feet.near,e[41],e[42],e[43],e[44]),this.feet.adopt(this.feet.far,e[47],e[48],e[49],e[50])}else!n&&r&&this.feet.release();this.unseated=t===Kb&&e===Ub&&!this.jumped,this.unseated&&(this.seatFromY=this.y),e===Hb||e===Gb?this.fade=1:this.fadeLen=this.unseated?.2:e===Ub?.07:t===Gb?.12:.085,e===Gb&&(this.fallFromY=this.y)}stand(e,t){e.fill(0),e[1]=48+.6*t,e[2]=.02,e[3]=.06,e[5]=1,e[10]=.78,e[11]=.08,e[12]=-.03,e[15]=1,e[16]=1,e[17]=.25,e[18]=-.1,e[21]=1,e[22]=.2,e[24]=.55,e[31]=-3,e[32]=9+.4*t,e[33]=.1,e[35]=-1,e[36]=6,e[37]=9+.4*t,e[40]=-1,e[41]=-5,e[44]=1,e[46]=.35,e[47]=7,e[50]=1,e[52]=.35}ground(e){let t=this.time,n=Math.sin(t*2.6);this.stand(e,n);let r=this.tinW;if(r>.01){let t=this.idleT%4.4,i=$(2.9,3.2,t)*(1-$(4,4.3,t)),a=this.alt;this.stand(a,n),a[3]=.3,a[2]=-.06+.05*i,a[10]=.6-.06*i,a[11]=.3-.52*i,a[12]=-.16+.26*i,a[9]=-1.5*i,a[17]=.45-.1*i,a[18]=-.75+1.6*i,a[19]=.34*i,a[24]=.85+.15*i,a[22]=.35,a[53]=1,a[54]=23-i,a[55]=26.5+.5*n+1.2*i,a[56]=.12-.08*i,a[31]=11-i,a[32]=11.5+.5*n+1.2*i,a[33]=-.8,a[36]=36.5-i,a[37]=40+.5*n+1.2*i,a[38]=1.7,a[40]=1,a[46]=.3,a[52]=.3,iv(e,e,a,$(0,1,r)),e[53]=r,e[54]=Q(-6,a[54],r),e[55]=Q(4,a[55],r)}let i=this.runW;if(i>.01){let t=this.alt;this.stride(t),iv(e,e,t,i),e[53]=r}let a=this.tuckW;if(a>.01){let t=this.alt;this.stand(t,0);let n=Math.cos(Mb*this.feet.phase)*i;t[1]=25+1.5*vv(this.feet.stepPhase)*i,t[2]=.95,t[5]=.8,t[8]=-4,t[9]=-14.5,t[11]=.25,t[12]=.05,t[14]=.95,t[15]=.85,t[16]=.9,t[17]=.5,t[18]=-.2,t[19]=.25,t[22]=-.3,t[24]=.3,t[31]=-17-3*n,t[32]=2,t[33]=.3,t[36]=-13+3*n,t[37]=5,t[38]=.3,t[46]=1,t[52]=1,iv(e,e,t,a)}this.overlays(e)}stride(e){let t=this.feet,n=t.phase,r=vv(t.stepPhase),i=Math.cos(Mb*(n-.03)),a=Z(this.caught),o=this.dread,s=1-.82*a;this.stand(e,0),e[1]=45.5+3*r,e[2]=.11+.025*Math.cos(2*Mb*n+.6)+.1*o,e[3]=Math.max(.01,.06-.05*i*s),e[4]=.45*this.caught+.55*o,e[9]=Q(-.7*r,-3*r,a)-2*o,e[8]=3.2*o,e[10]=.8,e[11]=Q(.3+.05*Math.cos(2*Mb*n-.8),.1,a)-.42*o,e[12]=Q(-.1+.05*i,.02,a)+.09*o,e[14]=Q(.1,-.06,this.caught),e[15]=Q(1,.46,this.caught),e[16]=1+.06*a,e[17]=Q(.2,.32,a),e[18]=Q(-.85,.72,a)+.26*o,e[19]=.08*(1-a),e[20]=.06*a+.1*o,e[21]=1-.14*o,e[22]=.45+.25*a,e[23]=.5*a+.5*o,e[24]=0,e[25]=Q(1,.62,a),e[30]=1-a,e[29]=$(.35,.8,o);let c=3-24*i*s,l=26-7*i*s-9*(1-i*i)*s,u=6+24*i*s,d=26+7*i*s-9*(1-i*i)*s,f=.9*o*Math.sin(this.time*41);e[31]=Q(c,9,a),e[32]=Q(l,30+f,a),e[33]=Q(Q(.15,-.5,(1-i)/2),-.6,a),e[36]=Q(u,23-1.5*o,a),e[37]=Q(d,25+3*o-f,a),e[38]=Q(Q(-.5,.15,(1-i)/2),-.4,a),e[57]=a,e[46]=1,e[52]=1}overlays(e){let t=this.relief;if(t>.01){let n=$(0,.6,t);e[19]=Q(e[19],.7,n),e[24]=Q(e[24],.8,n),e[25]*=1-n,e[30]*=1-n,e[26]=Q(e[26],.22,n*$(.5,1,t)),e[4]=Q(e[4],-.25,n),e[11]=Q(e[11],-.08,n),e[29]=Math.max(e[29],.6*n),e[31]=Q(e[31],6,n),e[32]=Q(e[32],27,n),e[33]=Q(e[33],-.9,n)}let n=this.boneHold;if(n>.01&&(e[31]=Q(e[31],27,n),e[32]=Q(e[32],30,n),e[33]=Q(e[33],-.4,n)),this.tossT>=0){let t=this.tossT/Lb,n=t<.18?t/.18:0,r=t<.18?0:Math.min(1,(t-.18)/.3),i=(1-(t<.6?0:(t-.6)/.4))*(n>0?n:1);e[31]=Q(e[31],-12+50*r,i),e[32]=Q(e[32],62-16*r,i),e[34]=r}let r=this.signLift;r>.01&&(e[36]=Q(e[36],-32,r),e[37]=Q(e[37],127-e[1],r),e[38]=Q(e[38],-.2,r),e[17]=Q(e[17],-.5,r)),1-Z(this.caught)-this.relief>.5&&(e[19]=Math.max(e[19],Jb(2.82,2.96,this.time%3.3)))}gulp(e,t){let n=this.from;this.stand(e,0),e[3]=1,e[2]=0,e[4]=1,e[10]=0,e[11]=0,e[12]=0,e[15]=.9,e[17]=0,e[18]=0,e[20]=.2,e[21]=.7,e[22]=.85,e[23]=.25,e[24]=0,e[25]=.2,e[26]=.2,e[31]=-10.5,e[32]=27,e[33]=1.15,e[35]=-1,e[36]=10.5,e[37]=27,e[38]=-1.15,e[40]=1,e[41]=wv,e[44]=-1,e[46]=0,e[47]=Tv,e[52]=0,e[28]=$(.2,.4,t);let r=Z((t-.38)/.34);if(t>.38&&t<.76){let t=Jb(.02,.9,r);e[6]=-.12+1.22*r,e[7]=6*$(0,.14,r)*(1-$(.86,1,r)),e[9]=2.6*Jb(0,.3,r)-7*Jb(.16,.8,r),e[13]=.085*Jb(.2,.75,r),e[4]=1+.75*Jb(.05,.7,r),e[27]=$(0,.12,r),e[25]=.2*(1-e[27]),e[26]=.2*(1-e[27]),e[19]=.36*Jb(.12,.66,r),e[23]=.25+.55*t;let n=(e[6]-.36)/.17,i=Math.exp(-n*n);e[32]+=2.5*i-1.6*t,e[37]+=2.5*i-1.6*t,e[31]-=5*i-1.2*t,e[36]+=5*i-1.2*t,e[33]+=.3*i,e[38]-=.3*i,e[15]=.9+.3*t,e[1]-=2.4*Jb(.3,.95,r)}let i=$(.72,.9,t);if(i>0&&(e[27]=.9,e[25]=0,e[26]=0,e[24]=-.5*i,e[18]=.95*$(.76,.86,t),e[11]=-.22*i,e[22]=Q(.85,.5,i),e[23]=Q(.8,1,i),e[4]=Q(1,.2,i),e[1]-=1.6*i,e[31]=Q(e[31],-12.5,i),e[32]=Q(e[32],20,i),e[33]=Q(1.15,1.5,i),e[36]=Q(e[36],12.5,i),e[37]=Q(e[37],20,i),e[38]=Q(-1.15,-1.5,i),e[46]=-.35*i,e[52]=.35*i,e[14]=.55*i,e[15]=Q(e[15],1.36,i),e[16]=1-.1*i),t<.26){let r=this.alt;if(iv(r,n,e,.45),r[1]=Math.min(n[1],48)-4.5,r[9]=-3.5,r[13]=.045,r[11]=-.5,r[18]=.95,r[17]=.1,r[4]=.7,r[20]=.1,r[15]=.4,r[46]=1,r[52]=1,t<.075)iv(e,n,r,av(t/.075));else{let n=Z((t-.075)/.11),i=Jb(.3,1.35,n)*(1-$(.7,1.6,(t-.075)/.11)),a=e[1];iv(e,r,e,ov(n,1.2)),e[3]=Z(e[3]),e[1]=Q(r[1],a,av(n))+2.6*i,e[5]=1+.07*i,e[13]=Q(.045,0,n)-.07*i,e[20]=.2+.14*i,e[9]=Q(-3.5,0,n)+2.2*i}}}pedal(e){let t=this.pedalT*9.5*Mb,n=Math.cos(t),r=Math.sin(t),i=.75*Math.sin(t+.6);e[41]=-2+26*n,e[42]=-18+15*r,e[43]=.35-i,e[44]=1,e[45]=0,e[46]=1,e[47]=-2-26*n,e[48]=-18-15*r,e[49]=.35+i,e[50]=1,e[51]=0,e[52]=1,e[1]+=1.5*Math.sin(t*2)-2,e[2]+=.14,e[29]=1}fall(e){let t=this.actT,n=Math.max(0,(this.fallFromY-this.y)*$_);this.stand(e,0);let r=t*13;e[3]=1,e[2]=-.12+.06*Math.sin(t*9),e[1]=34,e[5]=.62,e[4]=.2,e[10]=.18,e[11]=-.28,e[12]=.08+.05*Math.sin(t*9+1),e[14]=.1,e[15]=.95,e[16]=1.1,e[17]=0,e[18]=.92,e[20]=.26,e[21]=.66,e[22]=1,e[23]=1,e[24]=0,e[26]=1,e[31]=-56+5*Math.cos(r),e[32]=20+7*Math.sin(r),e[33]=.2,e[34]=1,e[35]=1,e[36]=60-5*Math.cos(r+.9),e[37]=33-7*Math.sin(r+.9),e[38]=-.2,e[39]=1,e[40]=-1,e[41]=-8,e[42]=-15+4*Math.sin(t*11),e[43]=.3,e[45]=1,e[46]=-.8,e[47]=16,e[48]=-19-4*Math.sin(t*11),e[49]=.5,e[51]=1,e[52]=.8;let i=.115;if(t<.2){let r=this.from;if(t<i){let a=av(t/i),o=Math.min(n,Bb);iv(e,r,e,.2*a),e[3]=1,e[9]=o,e[13]=o/Bb*-.14,e[5]=1+o/Bb*.42,e[18]=Q(r[18],0,a),e[20]=.3,e[21]=.6,e[22]=1,e[26]=.2*a,e[32]=r[32]+o*.75,e[37]=r[37]+o*.75,e[34]=a,e[39]=a,e[45]=0,e[51]=0,e[43]=r[43]+.5*a,e[49]=r[49]+.5*a}else{let a=(t-i)/.085,o=Math.min(n,Bb),s=this.alt;rv(s,e),iv(s,r,e,.2),s[3]=1,s[9]=o,s[5]=1.42,s[32]=r[32]+o*.75,s[37]=r[37]+o*.75,s[34]=1,s[39]=1;let c=+(a>.4);iv(e,s,e,ov(a,1.4)),e[3]=1,e[9]=Q(o,0,av(a))-5*Jb(.35,1.2,a),e[13]=Q(-.14,0,a)+.1*Jb(.4,1.2,a),e[34]=1,e[39]=1,e[45]=c,e[51]=c,e[26]=Q(.2,1,$(.2,.7,a))}}}air(e){let t=this.ex.vy,n=$(1,8,t),r=$(1,8,-t),i=1-n-r;this.stand(e,0),e[1]=42*n+40*i+45*r,e[5]=1.04*n+.94*i+1*r,e[2]=.14*n+.04*i-.04*r,e[3]=.1+.12*i,e[9]=-1.5*i,e[11]=.36*n+.16*i-.24*r,e[12]=-.1*n+.05*r,e[17]=.3,e[18]=-.7*n-.3*i+.75*r,e[22]=.7,e[24]=1,e[20]=.06*i,e[31]=-27*n-33*i-31*r,e[32]=21*n+44*i+56*r,e[33]=.2*n-.2*(i+r),e[34]=i+r,e[36]=-17*n+36*i+35*r,e[37]=15*n+45*i+57*r,e[38]=.2*n-.2*(i+r),e[39]=i+r,e[41]=21*n+14*i+13*r,e[42]=-25*n-22*i-5*r,e[43]=-.15*n+.1*i-.34*r,e[46]=1,e[47]=-27*n-7*i-13*r,e[48]=-7*n-17*i-8*r,e[49]=.95*n+.4*i+.36*r,e[52]=1,this.fret(e),this.overlays(e)}climb(e){let t=Mb*this.climbPhase,n=Math.cos(t);this.stand(e,0),e[1]=46+1.2*Math.sin(2*t),e[2]=.06,e[3]=.1,e[11]=.34,e[18]=-.8,e[22]=.4,e[24]=.5,e[14]=.05,e[31]=25,e[32]=41+13*n,e[33]=-1.2,e[36]=27,e[37]=41-13*n,e[38]=-1.2,e[41]=5,e[42]=-13+8*n,e[43]=.1,e[46]=1,e[47]=8,e[48]=-13-8*n,e[49]=.1,e[52]=1,this.fret(e),this.overlays(e)}seat(e){let t=this.time;this.stand(e,Math.sin(t*2.6)),e[1]=48-Ib,e[3]=.1,e[11]=.1,e[24]=.8,e[31]=14,e[32]=20,e[36]=12,e[37]=14;let n=Math.sin(t*5);e[41]=10,e[42]=-(48-Ib)+22+2*n,e[43]=.2,e[46]=1,e[47]=13,e[48]=-(48-Ib)+20-2*n,e[49]=.2,e[52]=1,this.fret(e),this.overlays(e)}dangle(e){let t=this.time,n=Math.sin(t*4.2);this.stand(e,0),e[1]=44,e[2]=.12*n,e[3]=.45,e[4]=1.2,e[10]=.4,e[11]=-.2,e[14]=.3,e[15]=1.25,e[17]=0,e[18]=.8,e[20]=.12,e[21]=.8,e[22]=.7,e[23]=1,e[24]=-.4,e[27]=1,e[31]=-12+2*n,e[32]=6,e[33]=.4,e[36]=12+2*n,e[37]=6,e[41]=-6+4*Math.sin(t*7),e[42]=-3,e[43]=.55,e[46]=.3,e[47]=7+4*Math.sin(t*7+2.4),e[48]=-1,e[49]=.5,e[52]=.3}fret(e){let t=Z(this.caught);if(t<.01)return;let n=this.dread;e[11]=Q(e[11],.05-.4*n,t),e[18]=Q(e[18],.72+.26*n,t),e[22]=Q(e[22],.7,t),e[23]=.5*t+.5*n,e[24]=Q(e[24],0,t),e[25]=.6*t,e[20]=.06*t+.1*n,e[4]=Math.max(e[4],.45*t+.55*n),e[14]=Q(e[14],-.06,t),e[15]=Q(e[15],.46,t),e[29]=$(.35,.8,n)}sway(e){let t=this.dangles,n=this.velX,r=this.velY;this.springClock=Math.min(this.springClock+e,.1);let i=1/120;for(;this.springClock>=i;){this.springClock-=i;let e=Math.max(-.3,Math.min(.4,n*32e-5));this.curlV+=(-300*(this.curlA-e)-6.5*this.curlV)*i,this.curlA+=this.curlV*i;let t=Math.max(-.38,Math.min(.25,-r*4e-4));this.curlHV+=(-340*(this.curlH-t)-8*this.curlHV)*i,this.curlH+=this.curlHV*i;let a=n/330,o=1-r/330,s=Math.max(-.95,Math.atan2(o,a));this.tailAV+=(-190*(this.tailA-s)-9*this.tailAV)*i,this.tailA+=this.tailAV*i,this.tailBV+=(-140*(this.tailB-(s+.14))-8*this.tailBV)*i,this.tailB+=this.tailBV*i,this.bagV+=(-125*this.bagA-5.5*this.bagV)*i,this.bagA+=this.bagV*i,this.bagA=Math.max(-.9,Math.min(.9,this.bagA));let c=$(520,1500,r);this.bagLift+=(c-this.bagLift)*.13333333333333333}let a=Math.min(1,Math.sqrt(n*n+r*r)/700);t.curlLean=this.curlA,t.curlHook=this.curlH,t.tailA=this.tailA,t.tailB=this.tailB,t.tailBendA=-.05*this.tailAV,t.tailBendB=-.05*this.tailBV,t.flutter+=e*(5+24*a),t.flutterAmp=.25+.6*a,t.bagSwing=this.bagA+.05*vv(this.feet.stepPhase)*this.runW,t.bagLift=this.bagLift,t.note=this.time/.3%1,t.time=this.time}draw(){let e=this.pen,t=this.held,n=1-this.impulse*.4,r=1+this.impulse,i=this.ex.holdRod?this.rodGrip:void 0;if(i&&this.boneHold<=.01&&this.tossT<0){let e=this.cur;e[31]=26,e[32]=20,e[33]=-.6,e[35]=-1,e[34]=0}t.sign=this.signLift,t.face=this.face,t.bone=this.tossT>=0?0:this.boneHold,t.napkin=+(this.act===qb),e.clearRect(0,0,Nb,Nb),e.save(),e.translate(Nb/2,Fb);let a=Nb/Pb/$_;e.scale(a*this.face*n,a*r),Ky(e,this.cur,this.dangles,t,i,this.crown),this.crown&&this.pointToWorld(this.crown,n,r),i&&this.pointToWorld(i,n,r),e.restore(),this.cel.material.map.needsUpdate=!0}pointToWorld(e,t,n){e.set(this.x+this.seatShift+e.x*this.face*t/$_,this.y-e.y*n/$_)}dispose(){this.cel.material.map.dispose(),this.cel.material.dispose(),this.cel.geometry.dispose(),this.root.removeFromParent()}},Xb=`#36364f`,Zb=`#51516c`,Qb=`#28293b`,$b=`#e8ab42`,ex=`#f9d7a3`,tx=`#36271f`,nx=`#332922`,rx=`#cec4a9`,ix=2*Math.PI,ax=384,ox=2.8,sx=.77,cx=ax/(ox*100);function lx(e,t,n){return e+(t-e)*n}function ux(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}function dx(e,t,n,r,i,a,o,s,c){e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo((t+r)*.5,(n+i)*.5,r,i),e.lineTo(a,o),e.lineWidth=s+2.6,e.strokeStyle=Y,e.stroke(),e.lineWidth=s,e.strokeStyle=c,e.stroke()}function fx(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.rotate(r);let s=-6+17*Math.min(0,o),c=6+17*Math.max(0,o),l=i-r,u=Math.cos(l),d=Math.sin(l),f=19*d,p=-9-19*u;e.beginPath(),e.moveTo(f-4*u,p-4*d),e.quadraticCurveTo(f,p-2,f+5*u,p+5*d),e.lineTo(4,-11),e.quadraticCurveTo(5,-8,(4+c)/2,-9),e.quadraticCurveTo(c+2,-10,c,-2),e.quadraticCurveTo(c-1,1,c-5,1),e.lineTo(s+4,1),e.quadraticCurveTo(s-2,1,s,-4),e.quadraticCurveTo(s+2,-10,-6,-9),e.quadraticCurveTo(-4,-10,f-4*u,p-4*d),e.closePath(),e.fillStyle=a?`#51413a`:nx,e.fill(),e.strokeStyle=Y,e.lineWidth=1.9,e.stroke(),Kh(e,s+1,-1.2,(s+c)*.5,1.7,c-1,-1.8,`#ae8664`,1.4),e.save(),e.translate(0,-9),e.rotate(l),X(e,`M-2 -17 L0 -17 L-2 -3 L-3 -1Z`,`#e5c9a7`,``),e.restore(),Gh(e,14.5*o,-6.5,3.4,1.15,`#f7e4c1`,-.13*o),e.restore()}function px(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(r),X(e,`M-9 -4 Q-11 0 -9 4 L-4 4 L-4 -4Z`,`#ddc9a4`,Y,1.2),i>.5?X(e,`M-5 -3 Q-7 -9 -5 -11 Q-3 -12 -1 -5 L5 -13 Q8 -15 8 -12 L4 -5 L11 -9 Q15 -10 13 -6 L6 -1 L13 -2 Q15 -1 13 2 L5 5 Q-2 9 -6 4Z`,Vh,Y,1.4):(X(e,`M-6 -3 Q-6 -8 -1 -8 Q3 -10 6 -6 Q10 -5 9 -1 Q10 4 5 5 Q2 9 -3 6 Q-7 6 -7 1Z`,Vh,Y,1.6),Kh(e,5,-4,0,-5,-1,-1,`#ac8867`,1.2)),e.restore()}function mx(e,t,n,r,i,a,o,s,c=0){let l=Math.atan2(o-i,a-r),u=a-5*Math.cos(l),d=o-5*Math.sin(l);dx(e,t,n,r,i,u,d,6,s?Qb:Xb),e.save(),e.translate(u,d),e.rotate(l),X(e,`M-6 -4 L0 -4 L0 4 L-6 4Z`,Xb,Y,.9),X(e,`M-5 -3.8 L-3.5 -3.8 L-3.5 3.8 L-5 3.8Z M-2 -3.8 L0 -3.8 L0 3.8 L-2 3.8Z`,$b,``),e.restore(),px(e,a,o,l,c)}function hx(e){X(e,`M-7 -33 Q-14 -33 -13 -25 L-8 -15 Q-6 -9 -10 -1 Q-6 2 1 1 L4 -2 L10 0 Q13 -5 10 -12 L9 -26 Q7 -32 1 -34Z`,Xb,Y,2),X(e,`M-12 -24 Q-9 -18 -9 -9 L-8 -2 L-3 0 L-7 -1Z`,Qb,``),X(e,`M-5 -34 L1 -35 L8 -28 L7 -19 L0 -25Z`,Vh,Y,1),X(e,`M0 -29 L3 -31 L5 -28 L4 -26 L7 -21 L6 -18 L2 -24Z`,Y,``),X(e,`M-7 -33 L-4 -34 L5 -23 L2 -23 L5 -19 Q-3 -22 -7 -33Z`,Zb,Y,1),Kh(e,7,-17,7,-8,5,0,`#262437`,1),Gh(e,7,-13,1.9,2.2,$b,0,Y,.8),Gh(e,6,-5,1.9,2.2,$b,0,Y,.8)}function gx(e,t,n,r,i,a,o,s){let c=1+.16*n;e.beginPath(),e.moveTo(-11,-17),e.quadraticCurveTo(1,-23,11,-13),e.quadraticCurveTo(16,-9,13+6*r,-2+r);let l=26-9*r,u=-10+26*r;e.lineTo(l-1,u),e.quadraticCurveTo(l+2,u-1,l,u+2),e.lineTo(16-6*r,2+r),e.quadraticCurveTo(18+7*o,7+3*o,10,11),e.lineTo(5,15),e.lineTo(4,19),e.lineTo(-2,17),e.lineTo(-4,11),e.quadraticCurveTo(-17,9,-17,-3),e.quadraticCurveTo(-18,-12,-11,-17),e.fillStyle=ex,e.fill(),e.lineWidth=1.9,e.strokeStyle=Y,e.stroke(),X(e,`M-12 -15 Q-3 -19 0 -15 Q-6 -12 -7 -5 Q-11 -4 -10 1 Q-16 -1 -14 5 Q-19 9 -22 4 Q-17 4 -18 -1 Q-21 -5 -17 -9 Q-18 -14 -12 -15Z`,tx,Y,1.3),Gh(e,-10.5,4.5,5.1,4.8,ex,-.16,Y,1.6),Kh(e,-13.5,5.5,-12,1.3,-9,4.1,`#ac774e`,1.2);let d=(1-Math.min(.93,Math.max(a,i*.7)))*(1-.19*o-.36*s);for(let i=0;i<2;i++){let a=i===1;e.save(),e.translate(a?3:10.5,a?-6.5:-9),e.rotate(-.34+.55*r),e.scale(1,d),Gh(e,0,0,a?4*c:2.9*c,a?6.5*c:5*c,`#fff1d6`,0,Y,1.1),Gh(e,1+.35*t-1.3*n-1.8*r,.8+2.8*r,a?1.75:1.4,2.7,Y),e.restore()}Kh(e,-3,-13.6-n,0,-16.2-2*n,4,-13.1-n,Y,1.9),Kh(e,7,-15.7-n,10,-17.1-n,12.4,-14.6,Y,1.35),X(e,`M10 3 Q7 1 6 5 Q5 9 1 7 Q4 13 11 7 Q15 11 19 7 Q15 8 14 4 Q13 1 10 3Z`,tx,Y,.8);let f=Math.max(n,.55*s);f>.25?Gh(e,10,11.3,2+f,1+1.5*f,`#663a2e`,0,Y,.9):Kh(e,7,11,11,12+t,14,9,Y,1.15),X(e,`M-20 -8 C-29 -9 -23 -24 -12 -30 C-2 -37 9 -35 13 -30 Q16 -25 12 -20 L1 -17 Q-11 -13 -17 -8Z`,Xb,Y,2.1),X(e,`M-21 -16 Q-17 -29 -1 -32 Q-12 -30 -19 -17Z`,Zb,``),X(e,`M-17 -9 Q-6 -22 12 -23 L15 -19 Q-3 -18 -14 -7Z`,$b,Y,1.25),X(e,`M0 -17 Q12 -24 23 -23 Q27 -21 22 -18 Q13 -13 7 -14Z`,nx,Y,1.45),Gh(e,1.4,-23,4.6,5.2,$b,.18,Y,1.4),Gh(e,0,-24.4,1.5,1.8,`#ffdda0`)}function _x(e,t,n,r){e.save(),e.translate(t,n),e.rotate(r),X(e,`M-7 -2.5 L0 -3 Q3 -5 6 -2 Q9 1 6 4 Q4 6 1 4 L-1 1 L-7 0Z`,rx,Y,1.25),Gh(e,3.7,.5,1.75,1.75,`#7c7568`,0,Y,.7),X(e,`M-5 -2 L-1 -2 L-1 -0.6 L-5 -0.6Z`,`#635950`,``),e.restore()}var vx=class{pen=Hh(ax,ax);mesh=Uh(this.pen,ox,ox);phase=0;step=0;fold=0;lift=0;sit=0;fallT=0;lastX=NaN;heldPatrol=!1;constructor(){this.mesh.renderOrder=6}reset(){this.phase=this.step=this.fold=this.lift=this.sit=this.fallT=0,this.lastX=NaN,this.heldPatrol=!1}update(e,t,n,r,i,a){if(this.mesh.visible=e.mode!==h.GONE,!this.mesh.visible)return;let o=e.mode===h.FALLING,s=e.mode===h.GULP,c=e.mode===h.DOWN,l=+(e.blindTicks>0),u=1-Math.exp(-i*22);Number.isFinite(this.lastX)&&(this.phase+=Math.abs(t-this.lastX)*.74),this.lastX=t,this.step+=(+(Math.abs(e.vx)>.02)-this.step)*u,this.fold+=(+(e.mode===h.LOOKING)-this.fold)*(1-Math.exp(-i*14)),this.lift=a>=this.lift?a:lx(this.lift,a,u),this.sit=lx(this.sit,+!!c,u),this.fallT=o?this.fallT+i:0;let d=r/60;this.mesh.position.set(t,n+ox*.27,.26),this.mesh.scale.x=e.facing;let f=Math.max(0,1-Math.abs((d+e.index*.37)%3.1-2.58)/.07),p=e.mode===h.PATROL&&!l&&!f&&this.step+this.fold+this.lift+this.sit<1e-4;if(p&&this.heldPatrol)return;this.heldPatrol=p;let m=ux(this.fold),g=this.phase*ix,_=s||o?1:c?1-this.sit:0,v=Math.sin(this.fallT*13),y=1-m*19-this.sit*8,b=-80+this.step*1.5*Math.cos(g*2)+this.sit*56,x=.07+1.57*m-.17*_-.26*this.sit,S=this.pen;S.clearRect(0,0,ax,ax),S.save(),S.translate(ax/2,ax*sx),S.scale(cx,cx),o&&(S.translate(0,-80),S.rotate(this.fallT*5.5),S.translate(0,80));for(let e=0;e<2;e++){let t=e===0,n=t?-1:1,r=Math.cos(g)*n,i=this.step,a=n*10+r*24*i+this.sit*(t?14:31)+(o?(13+10*v)*n:0),s=-2-Math.max(0,-Math.sin(g)*n)*12*i-(o?(t?28:9)+9*v*n:0),c=lx((y+a)/2+4+11*i*Math.max(0,-Math.sin(g)*n),t?4:12,this.sit),l=lx((b+s)*.5,t?-32:-16,this.sit)-(o?17:0),u=Math.sin(g)*.26*n*i+(o?(.5+.16*v)*n:0),d=s-Math.max(0,18*Math.sin(u));dx(S,y+3*n,b,c,l,a,d-10,5,t?`#514239`:`#40352d`),fx(S,a,d,u,Math.atan2(c-a,d-10-l),t,t?lx(-.8,1,Math.max(m,i,this.sit,_)):1)}S.save(),S.translate(y,b),S.rotate(x);let C=1+(s?1.1*Math.sin(d*55):0),w=-49+2*m+2*this.sit,T=-.08-.86*m+.12*_+.05*l*Math.sin(d*9),E=C+13*Math.cos(T)-10*Math.sin(T),D=w+13*Math.sin(T)+10*Math.cos(T),O=Math.sin(g)*this.step,k=Math.max(m,.82*_,this.sit,l),A=lx(26+4*O+5*Math.sin(Math.PI*this.lift),E+7,this.lift),j=lx(-13-5*O,D+.8,this.lift);mx(S,-7,-26,-25-8*_,-16+6*O,lx(-17,-23,_),lx(-3,-39,_),!0,_),hx(S),S.save(),S.translate(C,w),S.rotate(T);let M=e.mode===h.BLOWING?.85+.15*Math.sin(d*38):0;gx(S,this.lift,_,m,l,f,M,this.sit),S.restore();let N=lx(A+6,lx(-16,32,_),k),P=lx(j+4,lx(-5,-35,Math.max(_,l)),k);mx(S,7,-27,lx(18,-5,m)+8*_,-4-6*this.lift,N,P,!1,Math.max(_,l));let ee=29+2*Math.sin(d*7)*Math.max(_,l),F=lx(A,3+ee*Math.sin(x),k),I=lx(j,-28+ee*Math.cos(x),k);if(Kh(S,3,-28,(3+F)/2+10*m,Math.max(-24,I+17*(1-k)),F+2,I+1,Y,1.9),Kh(S,3,-28,(3+F)/2+10*m,Math.max(-24,I+17*(1-k)),F+2,I+1,`#dba848`,.9),_x(S,F,I,(.08-x)*(1-k)-(1.4+x)*k),S.restore(),c)for(let e=0;e<3;e++){let t=d*4.6+e*ix/3;S.save(),S.translate(y+25*Math.cos(t),b-81+3*Math.sin(t)),S.rotate(t),X(S,`M0 -4 L1.3 -1.2 L4 -1 L2 1 L2.8 4 L0 2.5 L-2.8 4 L-2 1 L-4 -1 L-1.2 -1.2Z`,$b,Y,.7),S.restore()}S.restore(),this.mesh.material.map.needsUpdate=!0}dispose(){this.mesh.material.map.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose(),this.mesh.removeFromParent()}};function yx(){return new Float32Array(38)}function bx(e,t){e.set(t)}function xx(e,t,n,r){for(let i=0;i<38;i++)e[i]=t[i]+(n[i]-t[i])*r}var Sx=17.5,Cx=16.5;function wx(e){e.fill(0),e[0]=-46,e[1]=-46,e[2]=12,e[3]=-48,e[4]=-2,e[5]=2,e[6]=33,e[7]=-27,e[8]=0,e[15]=1,e[13]=.35,e[21]=1,e[22]=1.35,e[23]=16,e[26]=8,e[29]=-46,e[32]=-55,e[35]=-1}var Tx=`#3a2314`,Ex=`#dc8a2e`,Dx=`#70401f`,Ox=Ex,kx=`#e9a04a`,Ax=`#b66a1e`,jx=`#f8e1b6`,Mx=`#e4c48d`,Nx=`#d6b680`,Px=Dx,Fx=`#55301a`,Ix=`#8f5a32`,Lx=`#33201a`,Rx=`#8a6e62`,zx=`#fffaf0`,Bx=`#22150e`,Vx=`#5a231d`,Hx=`#dc5f50`,Ux=`#b3413a`,Wx=`#b98f5e`,Gx=`#93522a`,Kx=`#6f3b1c`,qx=`#b97342`,Jx=`#e7b63d`,Yx=`#f6e6c4`,Xx=`#8c3a55`,Zx=52,Qx=1.04,$x=1.2,eS=52;function tS(){return{earA:0,earBend:0,earFarA:0,earFarBend:0,wag:0,whip:0,tongue:0,cap:0,jowl:0}}function nS(e,t,n,r=Tx){t&&(e.fillStyle=t,e.fill()),n>0&&(e.lineWidth=n,e.strokeStyle=r,e.stroke())}function rS(e,t,n,r,i,a,o,s){e.beginPath(),e.ellipse(t,n,Math.max(.1,r),Math.max(.1,i),a,0,Math.PI*2),nS(e,o,s)}var iS=1,aS=0,oS={x:0,y:0};function sS(e,t,n,r){oS.x=e+iS*n-aS*r,oS.y=t+aS*n+iS*r}function cS(e,t,n,r,i,a,o,s,c){let l=i-t,u=a-n,d=Math.max(.001,Math.sqrt(l*l+u*u)),f=l/d,p=u/d,m=-f,h=Math.atan2(m,p);e.beginPath(),e.moveTo(t+p*r,n+m*r),e.quadraticCurveTo((t+i)/2+p*((r+o)/2+s),(n+a)/2+m*((r+o)/2+s),i+p*o,a+m*o),e.arc(i,a,o,h,h+Math.PI),e.quadraticCurveTo((t+i)/2-p*((r+o)/2+c),(n+a)/2-m*((r+o)/2+c),t-p*r,n-m*r),e.arc(t,n,r,h+Math.PI,h+Math.PI*2),e.closePath()}function lS(e,t,n,r){let i=t[0],a=t[1],o=t[2],s=t[3],c=o-i,l=s-a,u=Math.max(.001,Math.sqrt(c*c+l*l));iS=c/u,aS=l/u;let d=o+t[6],f=s+t[7],p=t[8],m=t[36],h=Math.cos(p),g=Math.sin(p),_=t[20];sS(i,a,-13.64,-22*.7),vS(e,oS.x,oS.y,t[21],t[22],n.wag,n.whip),sS(i,a,1,5),yS(e,oS.x,oS.y,t[32],t[33],t[34],Sx,Cx,1,14.5,!0),sS(o,s,5,7),yS(e,oS.x,oS.y,t[26],t[27],t[28],17,16,t[35],13.5,!0);let v=4*Qx*(1+.12*m),y=(-13-2.5*_)*$x*(1-.12*m);SS(e,d+v*h-y*g,f+v*g+y*h,n.earFarA,n.earFarBend,!0),sS(o,s,8.16,-24*.4);let b=oS.x,x=oS.y,S=d-7*h-5*g,C=f-7*g+5*h;cS(e,b,x,15,S,C,13,0,-2),nS(e,Ox,2.5),e.save(),cS(e,b,x,15,S,C,13,0,-2),e.clip();{let t=S-b,n=C-x,r=Math.max(.001,Math.sqrt(t*t+n*n)),i=-n/r*15,a=t/r*15;cS(e,b+i,x+a,13,S+i,C+a,12,0,0),e.fillStyle=jx,e.fill()}e.restore(),cS(e,i,a,22,o,s,24,t[4],t[5]),nS(e,Ox,2.6),e.save(),cS(e,i,a,22,o,s,24,t[4],t[5]),e.clip(),uS(e,i,a,u,t[5]),e.restore(),rS(e,b,x,11.5,11.5,0,Ox,0),r.saddle&&jS(e,(i+o)/2,(a+s)/2,t[4],t[5]),sS(i,a,-3,7);let w=oS.x,T=oS.y;yS(e,w,T,t[29],t[30],t[31],Sx,Cx,1,15.5,!1),bS(e,w,T,t[29],t[30]),sS(o,s,0,9);let E=oS.x,D=oS.y;yS(e,E,D,t[23],t[24],t[25],17,16,t[35],14.5,!1),rS(e,E,D-2,9.6,9,0,Ox,0),ES(e,t,n,d,f,r.cap),r.cap&&(e.save(),e.translate(d,f),e.rotate(p),e.scale(Qx*(1+.12*m),$x*(1-.12*m)),kS(e,p,n.cap),e.restore());let O=-8*Qx*(1+.12*m),k=(-9-2.5*_)*$x*(1-.12*m);SS(e,d+O*h-k*g,f+O*g+k*h,n.earA,n.earBend,!1),r.cap&&(e.save(),e.translate(d,f),e.rotate(p),e.scale(Qx*(1+.12*m),$x*(1-.12*m)),OS(e),e.restore())}function uS(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(Math.atan2(aS,iS)),e.beginPath(),e.moveTo(r+24+6,-17),e.quadraticCurveTo(r+13,-9,r+7,6),e.quadraticCurveTo(r*.5,15+i*.6,8,14),e.quadraticCurveTo(0,14,-2,30),e.lineTo(-2,40),e.lineTo(r+24+12,40),e.closePath(),e.fillStyle=jx,e.fill(),e.restore()}var dS=9,fS=new Float32Array(10),pS=new Float32Array(10),mS=new Float32Array(10),hS=new Float32Array(10),gS=new Float32Array(10);function _S(e,t,n,r){e.beginPath(),e.moveTo(fS[t]+mS[t]*gS[t],pS[t]+hS[t]*gS[t]);for(let r=t+1;r<=n;r++)e.lineTo(fS[r]+mS[r]*gS[r],pS[r]+hS[r]*gS[r]);if(r){let t=fS[n],r=pS[n],i=Math.atan2(hS[n],mS[n]);e.arc(t,r,gS[n],i,i+Math.PI,!0)}for(let r=n;r>=t;r--)e.lineTo(fS[r]-mS[r]*gS[r],pS[r]-hS[r]*gS[r]);e.closePath()}function vS(e,t,n,r,i,a,o){let s=Zx/dS,c=t,l=n;for(let e=0;e<=dS;e++){let t=e/dS,n=r+a*(.3+.7*t)+i*t*Math.sqrt(t)+o*t*t,u=-Math.cos(n),d=-Math.sin(n);fS[e]=c,pS[e]=l,mS[e]=-d,hS[e]=u,gS[e]=Q(6.4,2.9,t),c+=u*s,l+=d*s}e.lineJoin=`round`,_S(e,0,dS,!0),e.fillStyle=Ox,e.fill(),_S(e,6,dS,!0),e.fillStyle=jx,e.fill(),_S(e,0,dS,!0),e.lineWidth=2.4,e.strokeStyle=Tx,e.stroke()}function yS(e,t,n,r,i,a,o,s,c,l,u){let d=r+7*Math.sin(a),f=i-7*Math.cos(a);cv(t,n,d,f,o,s,c>=0?1:-1);let p=Math.min(1,Math.abs(c)),m=(t+d)/2,h=(n+f)/2,g=m+(sv.x-m)*2*p,_=h+(sv.y-h)*2*p;e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(g,_,d,f),e.lineWidth=l+4.8,e.strokeStyle=Tx,e.stroke(),e.lineWidth=l,e.strokeStyle=u?Ax:Ox,e.stroke();let v=.64,y=.36;e.beginPath(),e.moveTo(y*y*t+2*y*v*g+v*v*d,y*y*n+2*y*v*_+v*v*f),e.quadraticCurveTo(Q(g,d,v),Q(_,f,v),d,f),e.strokeStyle=u?Nx:jx,e.stroke(),xS(e,r,i,a,u)}function bS(e,t,n,r,i){let a=Math.atan2(i-7-n,r-t)-Math.PI/2;e.save(),e.translate(t,n),e.rotate(a*.6),rS(e,-1,-1,12.5,14,0,Ox,0),e.beginPath(),e.moveTo(9.5,-9),e.quadraticCurveTo(14.5,1,9.5,10),e.lineWidth=2,e.strokeStyle=Tx,e.stroke(),e.restore()}function xS(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(r),e.beginPath(),e.moveTo(-9.5,-3),e.quadraticCurveTo(-10.5,-12.5,-2,-13),e.quadraticCurveTo(8,-14,14,-10),e.quadraticCurveTo(19.5,-6.5,18.5,-2),e.quadraticCurveTo(18,1,13,1),e.lineTo(-6,1),e.quadraticCurveTo(-9.5,1,-9.5,-3),e.closePath(),nS(e,i?Nx:jx,2.3),e.beginPath(),e.moveTo(10.2,-8.5),e.quadraticCurveTo(12.6,-4,11.6,.4),e.moveTo(14.6,-6.6),e.quadraticCurveTo(16.4,-3,15.4,.4),e.lineWidth=1.5,e.strokeStyle=Tx,e.stroke(),e.restore()}function SS(e,t,n,r,i,a){let o=a?eS*.94:eS,s=a?.9:1,c=i*o*.55,l=c*.05,u=c*.4,d=c*.76,f=c;e.save(),e.translate(t,n),e.rotate(r),e.beginPath(),e.moveTo(-5.5*s,0),e.bezierCurveTo(-9*s+l,o*.22,-17*s+u,o*.58,-13.5*s+d,o*.84),e.bezierCurveTo(-9.5*s+f,o*1.05,9.5*s+f,o*1.05,13.5*s+d,o*.84),e.bezierCurveTo(17*s+u,o*.58,9*s+l,o*.22,5.5*s,0),e.quadraticCurveTo(0,-5,-5.5*s,0),e.closePath(),nS(e,a?Fx:Px,2.5),a||(e.beginPath(),e.moveTo(5.5*s+l,o*.2),e.bezierCurveTo(9*s+u,o*.4,12.5*s+u,o*.62,9.5*s+d,o*.82),e.lineWidth=2.6,e.strokeStyle=Ix,e.stroke()),e.restore()}function CS(e,t,n,r,i,a,o,s,c){if(a>.94){e.beginPath(),e.moveTo(t-r,n-.5),e.quadraticCurveTo(t,n+i*.8,t+r,n-.5),e.lineWidth=2.1,e.strokeStyle=Tx,e.stroke();return}e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.fillStyle=zx,e.fill(),e.save(),e.clip();let l=2.9*c,u=4.1*c,d=t+o*Math.max(0,r-l-.6),f=n+s*Math.max(0,i-u-.6);if(e.beginPath(),e.ellipse(d,f,l,u,0,0,Math.PI*2),e.fillStyle=Bx,e.fill(),e.beginPath(),e.ellipse(d-l*.3,f-u*.42,l*.34,l*.34,0,0,Math.PI*2),e.fillStyle=zx,e.fill(),a>.02){let o=n-i+2*i*a;e.fillStyle=kx,e.fillRect(t-r-1,n-i-1,2*r+2,o-(n-i)+1),e.beginPath(),e.moveTo(t-r-1,o),e.lineTo(t+r+1,o),e.lineWidth=1.8,e.strokeStyle=Tx,e.stroke()}e.restore(),e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.lineWidth=1.9,e.strokeStyle=Tx,e.stroke()}function wS(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(i),a>.02&&(e.beginPath(),e.moveTo(-r-1,.5),e.quadraticCurveTo(0,-2.5,r+1,.5),e.lineWidth=2+5*a,e.strokeStyle=Ox,e.stroke()),e.beginPath(),e.moveTo(-r,0),e.quadraticCurveTo(0,-3,r,0),e.lineWidth=2.7,e.strokeStyle=Tx,e.stroke(),e.restore()}function TS(e,t,n,r){let i=17-5*t+2*n-6.5*r;e.beginPath(),e.moveTo(-15,11),e.bezierCurveTo(-23,4,-23,-13,-11,-18),e.bezierCurveTo(-3,-22,13,-23,22,-17),e.quadraticCurveTo(26,-13,25,-7),e.lineTo(33,-8),e.quadraticCurveTo(41,-9,41,-2),e.quadraticCurveTo(41.5+n,4,35.5+n,7),e.quadraticCurveTo(32+n,i,22,i),e.quadraticCurveTo(12,i,9,9),e.quadraticCurveTo(0,15,-15,11),e.closePath()}function ES(e,t,n,r,i,a){let o=t[8],s=t[36],c=Z(t[9]),l=Z(t[10]),u=t[19],d=Z(t[37]);e.save(),e.translate(r,i),e.rotate(o),e.scale(Qx*(1+.12*s),$x*(1-.12*s));let f=c*.84;if(c>.02){let t=Math.cos(f),n=Math.sin(f);e.beginPath(),e.moveTo(5,8),e.lineTo(36,5),e.lineTo(5+27*t-1*n,8+27*n+1*t),e.lineTo(5+4*t-6*n,8+4*n+6*t),e.closePath(),nS(e,Vx,2),e.save(),e.translate(5,8),e.rotate(f),l<.5&&(e.beginPath(),e.moveTo(5,1.5),e.quadraticCurveTo(15,-4-2*c,24,.5),e.quadraticCurveTo(26,3,22,4),e.lineTo(6,4),e.closePath(),nS(e,Hx,1.4,Ux)),e.beginPath(),e.moveTo(0,0),e.lineTo(25,.5),e.quadraticCurveTo(30.5,1,29.5,5),e.quadraticCurveTo(21,10.5,8,9),e.quadraticCurveTo(-1,8,0,0),e.closePath(),nS(e,Mx,2.2),e.restore()}if(l>.02){e.save(),e.translate(24,8+5*c),e.rotate(-o+n.tongue);let t=.35+.65*l;e.beginPath(),e.moveTo(-5.5,-2),e.quadraticCurveTo(-7,15*t,-4,21*t),e.quadraticCurveTo(.5,26*t,5,20*t),e.quadraticCurveTo(7.5,13*t,5.5,-2),e.closePath(),nS(e,Hx,2),e.beginPath(),e.moveTo(0,3),e.quadraticCurveTo(-.6,12*t,.4,18*t),e.lineWidth=1.3,e.strokeStyle=Ux,e.stroke(),e.restore()}TS(e,n.jowl,d,c),nS(e,Ox,2.6),e.save(),TS(e,n.jowl,d,c),e.clip(),e.beginPath(),e.moveTo(27,-26),e.lineTo(19.5,-24),e.quadraticCurveTo(15,-14,17.5,-5.5),e.quadraticCurveTo(9,-2,7.5,6),e.quadraticCurveTo(7,14,4,22),e.lineTo(48,24),e.lineTo(48,-26),e.closePath(),e.fillStyle=jx,e.fill(),e.beginPath(),e.moveTo(9,11),e.quadraticCurveTo(20,15,34,9.5),e.lineTo(36,22),e.lineTo(6,22),e.closePath(),e.fillStyle=Mx,e.fill(),e.restore(),e.beginPath(),e.moveTo(15,10.5-.5*u),e.quadraticCurveTo(10.5,11.5+1.2*u,8.2,7.5-3.4*u),e.lineWidth=1.9,e.strokeStyle=Tx,e.stroke(),rS(e,27.2,1.6,1,1,0,Wx,0),rS(e,31.2,-.4,1,1,0,Wx,0),rS(e,30,4.6,1,1,0,Wx,0),rS(e,37.6,-7.8,7.6,6.1,-.22,Lx,2.2),rS(e,35.6,-10.6,3,1.4,-.3,Rx,0);let p=1+t[16],m=t[13],h=t[14],g=t[15],_=t[17],v=t[18],y=Math.max(0,-_);CS(e,17.6,-11.4-1.2*(p-1),4.9*p,6.9*p,t[12],m,h,g),CS(e,7.6,-9.6-1.4*(p-1),6.1*p,8.3*p,t[11],m,h,g),(!a||t[11]<.9)&&(wS(e,18.4,-19.2-7*(p-1)-3.2*v+3.4*y,5.2,_*.42,y),wS(e,7.2,-18.8-8*(p-1)-3.6*v+3.8*y,6.6,-_*.42,y)),e.restore()}var DS=7;function OS(e){e.beginPath(),e.moveTo(-20,-9),e.quadraticCurveTo(-10,-26,16,-24),e.quadraticCurveTo(19.5,-23,18.5,-19),e.quadraticCurveTo(-4,-21,-15.5,-5),e.quadraticCurveTo(-20,-4.5,-20,-9),e.closePath(),nS(e,Yx,2.2)}function kS(e,t,n){let r=50/DS,i=-3,a=-17,o=0,s=0,c=0,l=0;for(let u=0;u<=DS;u++){let d=u/DS,f=-1.95-(2.75+n)*d-t*d,p=Math.cos(f),m=Math.sin(f),h=Q(15,4.2,Math.sqrt(d)),g=i-m*h,_=a+p*h,v=i+m*h,y=a-p*h;u>0&&(e.beginPath(),e.moveTo(o,s),e.lineTo(g,_),e.lineTo(v,y),e.lineTo(c,l),e.closePath(),e.fillStyle=u%2==1?Xx:Yx,e.fill(),e.lineWidth=.8,e.strokeStyle=u%2==1?Xx:Yx,e.stroke(),e.beginPath(),e.moveTo(o,s),e.lineTo(g,_),e.moveTo(c,l),e.lineTo(v,y),e.lineWidth=2.2,e.strokeStyle=Tx,e.stroke()),o=g,s=_,c=v,l=y,u<DS&&(i+=p*r,a+=m*r)}rS(e,i,a,7.6,7.6,0,Yx,2.2)}function AS(e,t,n){kS(e,t,n),OS(e)}function jS(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(Math.atan2(aS,iS)),e.translate(5,0);let a=-23-r*.5,o=23+i*.5;e.lineCap=`butt`,e.beginPath(),e.moveTo(-2,a+4),e.lineTo(-2,o-.5),e.lineWidth=10.5,e.strokeStyle=Tx,e.stroke(),e.lineWidth=6,e.strokeStyle=Kx,e.stroke(),e.lineCap=`round`,e.beginPath(),e.moveTo(-14,a+3),e.lineTo(11,a+3),e.quadraticCurveTo(14,a+22,8,a+26),e.quadraticCurveTo(-2,a+30,-12,a+26),e.quadraticCurveTo(-16,a+18,-14,a+3),e.closePath(),nS(e,Kx,2.2),e.beginPath(),e.rect(-6,a+13.5,8,8),e.lineWidth=4.6,e.strokeStyle=Tx,e.stroke(),e.lineWidth=2.4,e.strokeStyle=Jx,e.stroke(),e.beginPath(),e.moveTo(-20,a+3),e.quadraticCurveTo(-23,a-8.5,-13,a-8.5),e.quadraticCurveTo(-2,a-3.5,9,a-6.5),e.quadraticCurveTo(18.5,a-10,19.5,a-1),e.quadraticCurveTo(19.5,a+4.5,12,a+4.5),e.lineTo(-15,a+4.5),e.quadraticCurveTo(-20,a+5,-20,a+3),e.closePath(),nS(e,Gx,2.3),e.beginPath(),e.moveTo(-15,a-4.5),e.quadraticCurveTo(-3,a+.5,12,a-3),e.lineWidth=1.6,e.strokeStyle=qx,e.stroke(),e.restore()}var MS=-9.5,NS={cycle:104,duty:.56,at:[0,.5,.5,0],lift:9,biped:!1,foreHome:13,hindHome:-50,roll:.3,reach:0},PS={...NS,cycle:140,duty:.46,lift:11},FS={...NS,cycle:96,duty:.62,at:[0,.5,.75,.25],lift:12},IS={cycle:196,duty:.26,at:[.56,.5,.07,0],lift:14,biped:!1,foreHome:18,hindHome:-47,roll:.45,reach:9},LS={cycle:190,duty:.34,at:[0,0,0,.5],lift:10,biped:!0,foreHome:13,hindHome:-6,roll:.5,reach:0},RS=36,zS=.085,BS=8,VS=.13,HS=.16;function US(e,t){return{fore:e,rest:t,x:(e?13:-50)+t,y:0,rot:0,state:0,wx:0,sx:0,sy:0,srot:0,tx:0,s:0,lift:0,timed:0,reach:0,stood:0,pinned:!1}}function WS(e){return e-Math.floor(e)}var GS=class{all=[US(!0,3),US(!0,-5),US(!1,4),US(!1,-5)];phase=0;lastX=0;facing=1;idle=1;hasLast=!1;reset(e,t,n=NS){this.lastX=e,this.facing=t,this.hasLast=!0,this.idle=1,this.phase=0;for(let r=0;r<4;r++){let i=this.all[r];i.x=(i.fore?n.foreHome:n.hindHome)+i.rest,i.y=0,i.rot=0,i.state=0,i.wx=e+t*i.x/100,i.timed=0,i.s=0,i.stood=0,i.pinned=!1}}startOn(e,t,n=0){this.phase=WS(t.at[e]+n)}hold(e){let t=this.all[e];t.state=2,t.timed=0}adopt(e,t,n,r,i,a){let o=this.all[e];o.x=t,o.y=n,o.rot=r,n>-1.5?(o.y=0,o.rot=0,o.state=0,o.wx=i+a*t/100,o.stood=0):this.swingTo(o,t,.115,Math.min(6,-n*.3))}rejoin(e,t,n,r,i){let a=this.all[e];a.x=t,a.y=n,a.rot=r,a.state=1,a.sx=t,a.sy=n,a.srot=r,a.tx=(a.fore?i.foreHome:i.hindHome)+Math.min(RS,i.duty*i.cycle/2),a.s=0,a.lift=0,a.reach=i.reach,a.timed=0}swingTo(e,t,n,r){e.state=1,e.sx=e.x,e.sy=e.y,e.srot=e.rot,e.tx=t,e.s=0,e.lift=r,e.timed=n,e.reach=0}ground(e,t,n,r,i,a,o=!0){if(this.hasLast||this.reset(t,n,r),n!==this.facing){this.facing=n;for(let e=0;e<4;e++){let r=this.all[e];r.state===0&&(r.wx=t+n*r.x/100)}}let s=(t-this.lastX)*n*100;this.lastX=t;let c=i&&!a&&s>0?s:0,l=c/r.cycle;this.phase=WS(this.phase+l),this.idle=i||a?0:this.idle+e;let u=Math.min(RS,r.duty*r.cycle/2),d=r.biped?2:0;for(let o=d;o<4;o++){let s=this.all[o];if(s.state===2)continue;let d=s.fore?r.foreHome:r.hindHome;if(a){let t=1-Math.exp(-e*24);s.state=3,s.timed=0,s.x+=(d+s.rest+(s.fore?17:13)-s.x)*t,s.y+=(0-s.y)*t,s.rot+=((s.fore?-.3:-.12)-s.rot)*t;continue}s.state===3&&(s.state=0,s.wx=t+n*s.x/100,s.y=0,s.stood=0);let f=WS(this.phase-r.at[o]);if(s.state===0){s.x=(s.wx-t)*n*100,s.stood+=c;let e=r.duty*r.cycle,a=d-s.x,o=KS(s.stood/Math.max(1,e*.22)),l=KS((a-u*.35)/Math.max(1,u*.65)),p=i||s.stood>0?r.roll*(l*l-(1-o)*.6):0;if(this.tip(s,p),!(i&&!s.pinned&&(f>=r.duty||a>u+10)))continue;s.state=1,s.sx=s.x,s.sy=s.y,s.srot=s.rot,s.tx=d+u,s.s=0,s.lift=r.lift,s.timed=0,s.reach=r.reach}if(s.timed>0)s.s+=e/s.timed;else if(i){if(s.tx=d+u,f<r.duty)s.s=s.s>.45?1:s.s+e/.05;else{let e=1-f;s.s+=(1-s.s)*Math.min(1,l/Math.max(1e-5,e+l))}}if(s.s>=1){let e=s.timed>0||!i||f>=r.duty?0:f*r.cycle;s.x=s.tx-e,s.y=0,s.rot=0,s.s=0,s.timed=0,s.state=0,s.wx=t+n*s.x/100,s.stood=e,this.tip(s,i?-r.roll*.6:0)}else{let e=s.s,t=e*e*(3-2*e),n=s.timed>0?Math.sin(Math.PI*e):Math.sqrt(Math.sin(Math.PI*e));s.x=s.sx+(s.tx-s.sx)*t+s.reach*n*e,s.y=s.sy*(1-t)-s.lift*n;let i=s.timed>0?.25:1;s.rot=s.srot*(1-t)+i*(.55*n*(1-1.5*e)-r.roll*.6*t*e)}}!i&&!a&&this.settle(r,d,o)}tip(e,t){e.rot=t,t>0?(e.x+=18*(1-Math.cos(t)),e.y=-18*Math.sin(t)):(e.x+=MS*(1-Math.cos(t)),e.y=MS*Math.sin(-t))}settle(e,t,n){let r=!1,i=-1,a=BS;for(let n=t;n<4;n++){let t=this.all[n];if(t.state===2)continue;let o=(t.fore?e.foreHome:e.hindHome)+t.rest;if(t.state===1){if(r=!0,t.timed===0){let e=t.x;t.sx=e,t.sy=t.y,t.srot=t.rot,t.tx=e+(o-e)*.5,t.lift=0,t.reach=0,t.s=0,t.timed=zS}continue}let s=Math.abs(t.x-o);s>a&&(a=s,i=n)}if(!n||r||i<0||this.idle<HS)return;let o=this.all[i],s=(o.fore?e.foreHome:e.hindHome)+o.rest;o.y=0,o.rot=0,this.swingTo(o,s,VS,6)}};function KS(e){return e<0?0:e>1?1:e}var qS=Math.PI*2,JS=640,YS=2.95,XS=245/320*JS,ZS=0,QS=1,$S=2,eC=3,tC=4,nC=5,rC=0,iC=1,aC=2,oC=.3,sC=.24,cC=.15,lC=2e3,uC=42,dC=68,fC=.0085,pC=8.5,mC=-.9,hC=2,gC=5.6;function _C(e,t,n){return n<=e||n>=t?0:Math.sin(Math.PI*(n-e)/(t-e))}function vC(e,t,n){return e<t?t:e>n?n:e}var yC=class{root=new Mr;paws=new GS;act=ZS;gulpKind=rC;realised=-1;hangPaw=-1;get wagNow(){return this.dangles.wag}pen=Hh(JS,JS);cel=Uh(this.pen,YS,YS);ex=zh();dangles=tS();kit={saddle:!1,cap:!1};cur=yx();from=yx();aim=yx();x=0;y=0;lastX=0;lastY=0;face=1;pose=`run`;mood=`idle`;speed=0;doubt=0;gulpProgress=0;fresh=!0;time=0;actT=0;fade=1;fadeLen=.08;barkT=-1;wakeT=-1;landT=1;moving=!1;stillT=0;goW=0;chaseW=0;creepW=0;skidW=0;boneW=0;dutyW=0;impulse=0;rearing=!1;upright=!1;eyeA=0;muzzleA=0;muzzleV=0;lookW=0;velX=0;velY=0;accX=0;accY=0;earA=0;earV=0;earFarA=0;earFarV=0;capA=0;capV=0;tongueA=0;tongueV=0;wagPhase=0;wagAmp=0;wagHeld=!1;headLastX=0;headLastY=0;capOn=!1;capFree=!1;capT=0;capWX=0;capWY=0;capVY=0;constructor(){this.cel.position.set(0,(XS/JS-.5)*YS,.3),this.cel.renderOrder=7,this.root.add(this.cel),wx(this.cur),bx(this.from,this.cur)}reset(){this.fresh=!0,this.act=ZS,this.gulpKind=rC,this.realised=-1,this.hangPaw=-1,this.actT=0,this.fade=1,this.barkT=-1,this.wakeT=-1,this.landT=1,this.moving=!1,this.stillT=0,this.goW=0,this.chaseW=0,this.creepW=0,this.skidW=0,this.boneW=0,this.dutyW=0,this.impulse=0,this.upright=!1,this.rearing=!1,this.eyeA=0,this.muzzleA=0,this.muzzleV=0,this.lookW=0,this.velX=0,this.velY=0,this.accX=0,this.accY=0,this.earA=0,this.earV=0,this.earFarA=0,this.earFarV=0,this.capA=0,this.capV=0,this.tongueA=0,this.tongueV=0,this.wagPhase=0,this.wagAmp=0,this.wagHeld=!1,this.capOn=!1,this.capFree=!1}extras(e){let t=this.ex;t.sleepwalk=e.sleepwalk,t.sleepwalker=e.sleepwalker,t.lookX=e.lookX,t.lookY=e.lookY,t.preyX=e.preyX,t.preyY=e.preyY,t.tongue=e.tongue,t.wag=e.wag,t.saddle=e.saddle,t.grounded=e.grounded,t.vx=e.vx,t.vy=e.vy}set(e,t,n,r,i,a,o,s){this.x=e,this.y=t,this.face=n,this.doubt=r,this.pose=i,this.gulpProgress=s,this.root.position.set(e,t,0)}holdSign(){}setMood(e,t){this.mood=e,this.speed=t}step(){}jump(){this.impulse=.08}land(e){this.impulse=-.06-.14*Math.min(1,e),this.landT=0}exhale(){}jolt(e){this.impulse=Math.max(-.07,e*.012)}startle(){this.barkT=0,this.paws.startOn(3,IS,.88)}wake(){if(this.barkT=-1,this.wakeT=0,this.capOn){let e=this.cur;this.capOn=!1,this.capFree=!0,this.capT=0,this.capWX=this.x+this.face*(-18+e[2]+e[6])/100,this.capWY=this.y-(e[3]+e[7])/100,this.capVY=3.4}this.earV+=7,this.earFarV+=8}toss(){}flail(){}aware(){return this.act!==tC||this.realised>=0}update(e){let t=this.ex;this.time+=e;let n=this.mood===`sleep`;if(this.fresh){if(this.fresh=!1,this.lastX=this.x,this.lastY=this.y,this.capOn=t.sleepwalk,this.upright=t.sleepwalk,this.act=t.sleepwalk?QS:n?eC:ZS,this.paws.reset(this.x,this.face,t.sleepwalk?LS:NS),this.act===QS)this.paws.hold(0),this.paws.hold(1),this.walk(this.cur);else if(this.act===eC){for(let e=0;e<4;e++)this.paws.hold(e);this.lie(this.cur)}else this.floor(this.cur);this.headLastX=this.cur[2]+this.cur[6],this.headLastY=this.cur[3]+this.cur[7]}if(e>0){let t=(this.x-this.lastX)*this.face*100/e,n=-(this.y-this.lastY)*100/e,r=Math.abs(this.x-this.lastX)>1.5||Math.abs(this.y-this.lastY)>1.5;this.accX=r?0:vC((t-this.velX)/e,-9e3,9e3),this.accY=r?0:vC((n-this.velY)/e,-9e3,9e3),this.velX=r?0:t,this.velY=r?0:n}this.lastX=this.x,this.lastY=this.y,this.barkT>=0&&(this.barkT+=e,this.barkT>.5&&(this.barkT=-1)),this.wakeT>=0&&(this.wakeT+=e),this.landT+=e,this.impulse*=Math.exp(-e*13);let r=ZS;this.pose===`gulp`?r=tC:t.grounded?t.sleepwalk?r=QS:this.act===QS||this.act===$S&&this.wakeT>=0&&this.wakeT<.3?r=$S:n&&(r=eC):r=nC,r!==this.act&&this.enter(r),this.actT+=e;let i=1-Math.exp(-e*22);this.speed>.4?(this.moving=!0,this.stillT=0):(this.stillT+=e,(this.speed<.1||this.stillT>.05)&&(this.moving=!1));let a=r===ZS||r===QS,o=this.mood,s=r===ZS&&o===`skid`&&this.moving;this.goW+=((a&&this.moving&&!s?1:0)-this.goW)*i;let c=o===`chase`||o===`fetch`;this.chaseW+=(+!!c-this.chaseW)*(1-Math.exp(-e*30)),this.creepW+=(+(o===`creep`)-this.creepW)*i,this.skidW+=(+!!s-this.skidW)*(1-Math.exp(-e*30)),this.dutyW+=(+(o===`patrol`)-this.dutyW)*(1-Math.exp(-e*8));let l=t.lookX===t.lookX;if(this.boneW+=(+!!l-this.boneW)*(1-Math.exp(-e*16)),this.look(e,r),r===tC&&this.realised<0){let e=this.gulpProgress,n=!0;this.gulpKind===iC?n=!(t.lookY>=0)||e>.6:this.gulpKind===aC&&(n=e>=oC),n&&(this.realised=0,this.wagHeld=!0)}else this.realised>=0&&(this.realised+=e);let u=r===ZS&&this.barkT>=0&&this.barkT<cC&&this.mood===`chase`;if(u!==this.rearing){let e=this.paws,t=this.cur;this.rearing=u,e.all[2].pinned=u,u?(e.hold(0),e.hold(1)):r===ZS&&(e.rejoin(0,t[23],t[24],t[25],IS),e.rejoin(1,t[26],t[27],t[28],IS))}let d=this.aim;switch(r){case ZS:this.floor(d);break;case QS:this.walk(d);break;case $S:this.woken(d,0);break;case eC:this.lie(d);break;case tC:this.gulp(d,this.gulpProgress);break;default:this.drop(d)}let f=this.cur;if(this.fade<1?(this.fade=Math.min(1,this.fade+e/this.fadeLen),xx(f,this.from,d,av(this.fade))):bx(f,d),r===ZS||r===QS||r===$S||r===tC&&this.gulpKind===iC){let t=this.gait(r),n=(r===ZS||r===QS)&&this.moving;this.paws.ground(e,this.x,this.face,t,n&&!s,s,r!==tC);let i=this.paws.all;for(let e=0;e<4;e++){let t=i[e];if(t.state===2)continue;let n=23+3*e;f[n]=t.x,f[n+1]=t.y,f[n+2]=t.rot}}this.springs(e),this.draw()}gait(e){if(e===QS||e===$S||this.upright&&e===tC)return LS;switch(this.mood){case`chase`:case`fetch`:return IS;case`follow`:return PS;case`creep`:return FS;default:return NS}}enter(e){let t=this.act,n=this.cur,r=this.paws;switch(bx(this.from,n),this.fade=0,this.fadeLen=.08,this.act=e,this.actT=0,e!==tC&&e!==nC&&(this.realised=-1,this.wagHeld=!1,this.hangPaw=-1),e){case ZS:this.upright=!1,this.fadeLen=t===eC?.26:t===$S||t===QS?.2:.1;for(let e=0;e<4;e++)this.adopt(e);break;case QS:this.upright=!0,this.fadeLen=.2,r.hold(0),r.hold(1),this.adopt(2),this.adopt(3);break;case $S:this.upright=!0,this.fadeLen=.05,r.hold(0),r.hold(1);break;case eC:this.upright=!1,this.fadeLen=.3;for(let e=0;e<4;e++)r.hold(e);break;case tC:if(this.realised=-1,this.wagHeld=!1,this.hangPaw=-1,t===QS||t===$S){this.gulpKind=aC,this.upright=!0,this.wakeT<0&&this.wake(),this.fadeLen=.06;for(let e=0;e<4;e++)r.hold(e)}else if(this.ex.lookX===this.ex.lookX)this.gulpKind=iC,this.fadeLen=.05,this.hangPaw=0,r.hold(0),this.adopt(1),this.adopt(2),this.adopt(3);else{this.gulpKind=rC,this.fadeLen=.07;for(let e=0;e<4;e++)r.hold(e)}break;default:this.fadeLen=t===tC?.16:.12,t!==tC&&(this.gulpKind=rC,this.upright=t===QS||t===$S);for(let e=0;e<4;e++)r.hold(e)}}adopt(e){let t=this.paws;if(t.all[e].state!==2)return;let n=23+3*e,r=this.cur;t.adopt(e,r[n],r[n+1],r[n+2],this.x,this.face)}look(e,t){let n=this.ex,r=this.cur,i=n.lookX,a=n.lookY;i!==i&&(i=n.preyX,a=n.preyY);let o=i===i&&t!==eC&&t!==QS;this.lookW+=(+!!o-this.lookW)*(1-Math.exp(-e*(o?40:10)));let s=0;if(o){let e=r[2]+r[6]+6,t=r[3]+r[7]-6,n=Math.max(12,i*this.face*100- -18-e),o=-a*100-t;s=vC(Math.atan2(o,n),-1.35,1.5)}this.eyeA+=(s-this.eyeA)*(1-Math.exp(-e*55));let c=Math.min(e,.05);for(;c>1e-6;){let e=Math.min(c,1/120);c-=e,this.muzzleV+=(-289*(this.muzzleA-s)-21.08*this.muzzleV)*e,this.muzzleA+=this.muzzleV*e}}applyLook(e,t){let n=this.lookW*t;if(n<.001)return;let r=vC(this.muzzleA*.8,-.85,.74),i=e[8],a=Q(i,r,n);e[8]=a,e[7]+=n*(r>0?15*Math.sin(r):7*Math.sin(r)),e[6]+=n*(r>0?-2*Math.sin(r):5*Math.sin(r));let o=vC(this.eyeA-a,-1.3,1.3);e[13]=Q(e[13],.95*Math.cos(o),n),e[14]=Q(e[14],vC(1.5*Math.sin(o),-1,1),n)}floor(e){wx(e);let t=this.ex,n=this.time,r=this.paws.phase,i=this.goW,a=this.chaseW*i,o=i-a,s=this.creepW,c=this.skidW,l=this.boneW,u=this.dutyW,d=Math.sin(n*2.3);e[3]-=.7*d*(1-i),e[7]-=.5*d*(1-i);let f=_C(0,.11,(n+1.3)%3.7);e[11]=.1+.9*f,e[12]=e[11],e[17]=-.3;let p=Math.cos(2*qS*(r-.07));if(e[1]+=1.5*p*o,e[3]+=1.7*Math.cos(2*qS*(r-.11))*o,e[7]+=1.3*Math.cos(2*qS*(r-.2))*o,e[21]+=.07*Math.sin(2*qS*(r-.2))*o,e[8]-=.1*u,e[7]-=2*u,e[21]+=.22*u,e[22]+=.2*u,a>.001){let t=Math.cos(qS*(r-.41)),n=Math.cos(qS*(r-.2)),i=Math.cos(2*qS*(r-.41));e[2]+=(3+6.5*t)*a,e[0]-=6*t*a,e[4]+=(2-5*t)*a,e[5]-=3*a,e[3]+=(-1-5*n-4.5*i)*a,e[1]+=(-3+4.5*n-4.5*i)*a,e[6]+=(7+2*t)*a,e[7]+=(9+2.5*n)*a,e[8]+=(.06+.07*n)*a,e[21]+=(-.3+.24*Math.sin(qS*(r-.3)))*a,e[22]+=(-.25+.3*Math.sin(qS*(r-.5)))*a,e[9]=(.42+.22*Math.max(0,Math.sin(qS*(r-.05))))*a,e[17]=Q(e[17],-1,a),e[11]*=1-a,e[12]=e[11]}e[3]+=6*s,e[1]+=2*s,e[7]+=11*s,e[6]+=8*s,e[8]+=.08*s,e[21]-=.8*s,e[22]-=.9*s,e[17]=Q(e[17],-.9,s),e[11]=Q(e[11],.3,s*(1-f)),e[12]=e[11],e[1]+=10*c,e[0]+=5*c,e[2]-=4*c,e[3]-=3*c,e[6]-=6*c,e[8]-=.22*c,e[21]+=.9*c,e[16]+=.22*c,e[17]=Q(e[17],.5,c),e[9]=Q(e[9],.3,c),e[17]=Q(e[17],.05,l),e[18]+=.55*l,e[11]*=1-l,e[12]=e[11],e[19]=.85*l,e[10]=(t.tongue?1:.75)*l,e[9]=Q(e[9],.3,l),e[21]+=.25*l;let m=$(.67,1,this.doubt)*(1-l);e[17]=Q(e[17],.45,m),e[14]+=.5*m,this.applyLook(e,1),this.bark(e),this.rouse(e);let h=_C(0,.22,this.landT);e[3]+=7*h,e[1]+=5*h,e[7]+=5*h}bark(e){let t=this.barkT;if(t<0)return;let n=1-$(.03,.09,t);e[16]+=.32*n,e[11]=0,e[12]=0,e[17]=Q(.35,e[17]<-.9?e[17]:-1,$(.035,.1,t)),e[18]+=.8*n,e[15]=Q(.72,e[15],$(.05,.16,t)),e[20]=.9*(1-$(.05,.2,t));let r=_C(.01,sC,t);e[3]-=15*r,e[2]-=3*r,e[7]-=4*r,e[8]-=.34*r,e[1]+=5*_C(0,.15,t),e[4]-=3*r;let i=$(.02,.06,t)*(1-$(.15,.24,t));if(e[9]=Math.max(e[9],i),e[37]=.9*i,e[36]=-.25*_C(.02,.14,t),!this.rearing)return;let a=$(0,.05,t),o=$(.07,cC,t),s=this.paws.all[0],c=this.paws.all[1];e[23]=Q(s.x,22+16*o,a),e[24]=Q(s.y,-(15+6*r)+5*o,a),e[25]=Q(s.rot,.75-1*o,a),e[26]=Q(c.x,13+15*o,a),e[27]=Q(c.y,-(20+6*r)+5*o,a),e[28]=Q(c.rot,.85-1*o,a)}rouse(e){let t=this.wakeT;if(t<0||t>.5)return;e[11]=+(t<.034),e[12]=+(t<.118);let n=1-$(.2,.45,t);e[16]+=.3*n,e[15]=Q(e[15],.62,n),e[17]=Q(e[17],.7,n),e[18]+=.8*n,e[20]=Math.max(e[20],n),e[7]-=5*n,e[9]=Math.max(e[9],.25*n)}walk(e){wx(e);let t=this.time,n=this.paws.phase,r=this.goW,i=Math.cos(2*qS*(n-.07))*r,a=Math.cos(2*qS*(n-.16))*r,o=Math.cos(2*qS*(n-.27))*r,s=Math.cos(qS*(n-.17))*r,c=Math.sin(t*1.9);e[0]=-8+2*s,e[1]=-39+4*i,e[2]=-6+7*s,e[3]=-78+4.2*a-.8*c,e[4]=0,e[5]=4,e[6]=15-3.5*Math.cos(qS*(n-.3))*r,e[7]=-34+2.2*o,e[8]=-.2+.1*Math.cos(qS*(n-.34))*r+.03*c,e[11]=1,e[12]=1,e[19]=1,e[17]=.1,e[18]=.35,e[9]=.1*Math.max(0,c),e[21]=.25+.14*Math.sin(qS*(n-.35))*r+.05*c,e[22]=1.1,e[35]=-1,e[23]=41+6*s,e[24]=-75+4.6*o+1.2*c,e[25]=1.05+.2*o,e[26]=36+6*s,e[27]=-80+4.6*Math.cos(2*qS*(n-.34))*r+1.2*c,e[28]=.95+.2*o,e[29]=LS.hindHome+4,e[32]=LS.hindHome-5}woken(e,t){wx(e);let n=Math.max(0,this.wakeT),r=ov(n/.075,2.2),i=1-t,a=Math.sin(this.time*88)*t;e[0]=-8,e[1]=-39-3*r*i+2*t,e[2]=Q(-5,-3,r)+5*t,e[3]=-78-11*r*i+5*t,e[4]=5*t,e[5]=4,e[6]=15+2*t,e[7]=-34-4*r*i+7*t,e[8]=Q(-.2,.02,Z(r))+.72*t,e[36]=-.3*_C(0,.13,n),e[11]=+(n<.034),e[12]=+(n<.118),e[16]=.3,e[15]=Q(.66,.5,t),e[13]=.5*i,e[14]=t,e[17]=Q(.3,1,t),e[18]=1-.3*t,e[9]=.22*i+.12*t,e[19]=-.6-.4*t,e[20]=i,e[21]=Q(.25,.05,Z(r))*i-1.5*t,e[22]=1.1*(1-Z(r))-1*t,e[35]=-1,e[23]=Q(Q(41,47,r),20,t),e[24]=Q(Q(-75,-80,r),-66,t)+1.2*a,e[25]=Q(Q(1.05,-.75,Z(r)),.75,t),e[26]=Q(Q(36,43,r),15,t),e[27]=Q(Q(-80,-88,r),-72,t)-1.2*a,e[28]=Q(Q(.95,-.9,Z(r)),.6,t),e[29]=LS.hindHome+5+1.2*a,e[30]=-5*t,e[31]=.5*t,e[32]=LS.hindHome-3-1.2*a,e[33]=-5*t,e[34]=.5*t}lie(e){wx(e);let t=Math.sin(this.time*1.7);e[0]=-44,e[1]=-21,e[2]=10,e[3]=-23-1.3*t,e[4]=1+.8*t,e[5]=-3,e[6]=37,e[7]=.5+.8*t,e[8]=.1,e[11]=1,e[12]=1,e[19]=.5,e[17]=.1,e[21]=-.75,e[22]=1,e[23]=44,e[24]=0,e[26]=36,e[27]=0,e[29]=-30,e[30]=0,e[32]=-39,e[33]=0}gulp(e,t){this.gulpKind===iC?this.gulpBone(e,t):this.gulpKind===aC?this.woken(e,$(oC,.5800000000000001,t)):this.gulpPlain(e,t)}gulpBone(e,t){this.floor(e);let n=this.realised,r=n<0?0:$(0,.07,n),i=n<0?0:$(.1,.24,n);e[10]*=1-r,e[19]=Q(e[19],-.55,r),e[9]=Q(e[9],.1,r),e[17]=Q(e[17],1,r*.6+i*.4),e[18]=Q(e[18],.9,r),e[15]=Q(1,.6,i),e[16]+=.16*r+.12*i,e[20]=.55*_C(0,.2,Math.max(0,n)),e[21]-=.55*i,e[22]-=.5*i,e[3]+=3*r+2*i,e[6]+=3*r;let a=this.hangPaw;if(a>=0){let t=23+3*a,r=n<0?0:$(.02,.15,n),i=n<0?0:_C(.16,.23,n);e[t]=28+4*r,e[t+1]=Q(-14,7,r)-3.2*i,e[t+2]=Q(.8,1.2,r)-.12*i}t>.9&&(e[3]+=1.5*$(.9,1,t))}gulpPlain(e,t){wx(e);let n=$(.1,.24,t),r=$(.2,.46,t),i=$(.4,.7,t),a=Math.sin(this.time*88)*i;e[0]+=6,e[1]+=9-3*i,e[2]-=3,e[3]+=-4+4*r,e[4]=3+3*i,e[6]+=-5+5*r,e[7]+=-3+14*r,e[8]=-.18+.95*r,e[16]=.34-.1*i,e[15]=Q(.8,.52,i),e[13]=Q(.6,.25,n),e[14]=n*(1-.35*r),e[17]=Q(.2,1,n),e[18]=.9,e[9]=Q(.3,.12,n),e[19]=-.8,e[20]=.8*(1-r),e[21]=Q(1.9,-1.45,i),e[22]=Q(.2,-1,i),e[23]=35-9*i+a,e[24]=-1-3*i,e[25]=Q(-.45,.5,i),e[26]=27-8*i-a,e[27]=-2-3*i,e[28]=Q(-.4,.5,i),e[29]=-30-6*i+a,e[30]=-3*i,e[31]=Q(-.2,.5,i),e[32]=-39-6*i-a,e[33]=-3*i,e[34]=Q(-.2,.5,i)}drop(e){wx(e);let t=this.actT,n=Math.sin(this.time*34),r=Math.cos(this.time*34),i=$(0,.14,t);if(e[16]=.34,e[15]=.5,e[17]=1,e[18]=1,e[9]=.75,e[19]=-1,e[21]=1.75,e[22]=.3,e[14]=.9,this.upright)e[0]=-8,e[1]=-39+3*i,e[2]=-3,e[3]=-80-4*i,e[6]=14,e[7]=-36-10*(1-i),e[8]=.5-.6*i,e[23]=26+2*n,e[24]=-112-3*r,e[25]=-1.2,e[26]=16-2*n,e[27]=-116+3*r,e[28]=-1.4,e[29]=4+3*n,e[30]=-8-4*r,e[31]=.7,e[32]=-14-3*n,e[33]=-10+4*r,e[34]=.9,e[35]=-1;else if(e[0]+=4,e[1]+=9*i,e[3]-=9*i,e[2]-=2,e[4]=5,e[7]+=-12*(1-$(.02,.2,t))-2,e[6]+=2,e[8]=.62-.15*i,e[23]=33+2*n,e[24]=-38-14*i-3*r,e[25]=-.9,e[26]=25-2*n,e[27]=-44-14*i+3*r,e[28]=-1.1,e[29]=-34+3*n,e[30]=-10-8*i-3*r,e[31]=-.4,e[32]=-46-3*n,e[33]=-14-8*i+3*r,e[34]=-.6,this.gulpKind===iC&&this.hangPaw>=0){let n=23+3*this.hangPaw,r=1-$(.1,.3,t);e[n]=Q(e[n],32,r),e[n+1]=Q(e[n+1],7,r),e[n+2]=Q(e[n+2],1.2,r),this.applyLook(e,.7*r)}}springs(e){let t=this.cur,n=this.dangles,r=this.ex,i=t[2]+t[6],a=t[3]+t[7],o=0,s=0;e>0&&(o=vC((i-this.headLastX)/e,-900,900),s=vC((a-this.headLastY)/e,-900,900)),this.headLastX=i,this.headLastY=a;let c=this.velX+o,l=this.velY+s,u=-this.accX-fC*c*Math.abs(c),d=lC-this.accY-fC*l*Math.abs(l),f=t[20],p=420*Z((1300-d)/1300),m=Math.max(0,t[8]),h=vC(Math.atan2(-u+p,d)+.75*f+.6*m,mC+1.5*m,hC),g=Math.min(11e3,Math.sqrt(u*u+d*d))+2600*f,_=-(a-11),v=_<dC?Math.acos(vC(_/dC,0,1)):0,y=Math.min(e,.05);for(;y>1e-6;){let e=Math.min(y,1/120);y-=e,this.earV+=(-(g/uC)*(this.earA-h)-pC*this.earV)*e,this.earA+=this.earV*e,this.earFarV+=(-(g/(uC*.78))*(this.earFarA-h-.1)-pC*.7*this.earFarV)*e,this.earFarA+=this.earFarV*e,this.capV+=(-(g/30)*Math.sin(this.capA-h*.8)-4*this.capV)*e,this.capA+=this.capV*e,this.tongueV+=(-(g/14)*Math.sin(this.tongueA-h*.6)-7*this.tongueV)*e,this.tongueA+=this.tongueV*e}let b=Math.min(.3,mC+1.5*m);(this.earA<b||this.earA>hC)&&(this.earV=0),(this.earFarA<b||this.earFarA>2.1)&&(this.earFarV=0),this.earA=vC(this.earA,b,hC),this.earFarA=vC(this.earFarA,b,2.1),v>0&&(Math.abs(this.earA)<v&&(this.earA=v,this.earV=0),Math.abs(this.earFarA)<v&&(this.earFarA=v*.94,this.earFarV=0)),this.capA=vC(this.capA,-1.2,1.6),this.tongueA=vC(this.tongueA,-.9,.9),n.earA=this.earA,n.earBend=vC(this.earV*.032,-.55,.55),n.earFarA=this.earFarA,n.earFarBend=vC(this.earFarV*.032,-.55,.55),n.cap=this.capA,n.tongue=this.tongueA,n.jowl=vC(-this.accY*6e-5-s*.0012,-.3,.6);let x=r.wag&&!this.wagHeld&&this.act!==nC;this.wagHeld?this.realised>.1&&(this.wagAmp*=Math.exp(-e*9)):(this.wagAmp+=(+!!x-this.wagAmp)*(1-Math.exp(-e*14)),this.wagPhase+=e*qS*gC),n.wag=.5*this.wagAmp*Math.sin(this.wagPhase),n.whip=.55*this.wagAmp*Math.sin(this.wagPhase-1.2),this.capFree&&(this.capT+=e,this.capT<.3?this.capVY*=Math.exp(-e*13):this.capVY=Math.max(-2.6,this.capVY-9*e),this.capWY+=this.capVY*e,this.capT>1.6&&(this.capFree=!1))}draw(){let e=this.pen,t=this.kit;t.saddle=this.ex.saddle,t.cap=this.capOn,e.clearRect(0,0,JS,JS),e.save(),e.translate(JS/2,XS);let n=JS/YS/100;if(e.scale(n*this.face*(1-this.impulse*.4),n*(1+this.impulse)),e.lineCap=`round`,e.lineJoin=`round`,e.translate(-18,0),lS(e,this.cur,this.dangles,t),this.capFree){let t=(this.capWX-this.x)*this.face*100- -18,n=-(this.capWY-this.y)*100,r=Z((n+205)/28)*Z((1.6-this.capT)/.3);if(r>.01){let i=.3*Math.sin(this.capT*8)*$(.25,.6,this.capT);e.save(),e.globalAlpha=r,e.translate(t,n),e.rotate(i),AS(e,i,this.capA),e.restore()}}e.restore(),this.cel.material.map.needsUpdate=!0}dispose(){this.cel.material.map.dispose(),this.cel.material.dispose(),this.cel.geometry.dispose(),this.root.removeFromParent()}},bC=30,xC=10,SC=30,CC=16,wC=9,TC=20,EC=3,DC=4,OC={left:0,right:0,bottom:0,top:0};function kC(e,t,n,r=e){return OC.left=Math.min(e,r),OC.right=Math.max(e,r),OC.bottom=t,OC.top=n,OC}var AC=null,jC=new Float64Array,MC=0;function NC(e){if(AC!==e){AC=e,MC=0,jC=new Float64Array(e.cols);for(let t=0;t<e.cols;t++)for(let n=0;n<e.rows;n++)if(e.tiles[n*e.cols+t]===a.LADDER){jC[MC++]=t+.5;break}}}var PC=22,FC=3.5;function IC(e){if(e.level.id!==0)return-1;let t=e.creatures,n=t[0].x,r=-1,i=PC;for(let e=1;e<t.length;e++){let a=t[e];if(a.kind!==s.DOG||a.mode===l.DEAD||a.mode===l.GONE||(a.targetId!==0||a.aiState!==f.CHASE&&a.aiState!==f.SKID&&a.aiState!==f.CREEP)&&a.mode!==l.GULP&&a.mode!==l.FALL)continue;let o=Math.abs(a.x-n);o<i&&(i=o,r=e)}return r}function LC(e){let t=IC(e);if(t<0)return NaN;let n=e.creatures[0],r=e.creatures[t];if(r.aiState!==f.CHASE)return NaN;let i=r.x-n.x;if(i*(n.vx>.5?1:n.vx<-.5?-1:n.facing)>=0)return NaN;let a=i*.5;return a<-3.5?-3.5:a>FC?FC:a}var RC=3;function zC(e){if(e.level.id!==0||e.status!==x.PLAYING)return!1;let t=e.creatures[0];return t.grounded||t.ghostClimb||t.leapDir!==0||t.mountId!==-1||t.carriedBy!==-1||t.mode!==l.AIR&&t.mode!==l.UNAWARE?!1:t.vx>=RC||t.vx<=-3}function BC(e,t=-1/0){let n=e.creatures[0];if(zC(e))return 1;if(e.status!==x.PLAYING||!n.grounded||n.ghostClimb||n.leapDir!==0||n.mountId!==-1||n.carriedBy!==-1)return 0;if(n.mode===l.UNAWARE)return 1;if(n.mode!==l.GROUND)return 0;if(n.vx!==0)return 1;let r=n.intent&3;return+(e.tick-t<=DC&&(r===1||r===2))}function VC(e,t=BC(e)){if(e.status!==x.PLAYING||t)return null;let n=e.creatures,r=n[0];if(r.mode===l.DEAD||r.mode===l.GONE||r.carriedBy!==-1)return null;let i=r.x,a=e.exits[0],o=n[1];switch(e.level.id){case 12:if(o&&o.mode!==l.GONE)return kC(o.x,Math.min(r.y,o.y)-1,o.y+o.h,i<16?a.x:i);break;case 14:return kC(a.x,a.y-1,Math.max(r.y+r.h,e.level.start.y+1));case 21:if(i<23)return kC(24,a.y-4,e.level.start.y+2);break;case 25:if(i<21)return kC(3,Math.min(r.y,e.level.start.y),a.y+2,a.x);break;case 36:for(let t of e.pebbles)if(t.dropTick>=0&&e.tick<=t.landTick+25)return kC(t.x,Math.min(t.y-1,e.level.start.y-5),e.level.start.y+4);if(i<22)return kC(19,1,e.level.start.y+5);break;case 37:{let t=e.birds[0];if(t&&o&&o.mode!==l.GONE)return kC(o.x,o.y-1,Math.max(t.homeY+1,o.y+o.h),t.homeX);break}case 47:if(i<32)return kC(26.5,e.level.start.y-4,e.level.start.y+3);break;case 48:if(o&&o.mode!==l.GONE)return kC(o.x,Math.min(r.y,o.y)-1,Math.max(r.y,o.y)+2,25.5);break;case 64:if(n.length>2&&i<n[2].x+7)return kC(o.x,o.y-.5,n[2].y+n[2].h,n[2].x);break;case 81:if(o&&o.mode!==l.GONE)return kC(a.x,Math.min(o.y,e.seesaws[0].lowY)-1,a.y+2,o.x);break;case 83:{let t=e.inspectors[0];if(t&&t.mode!==h.GONE)return kC(t.x,Math.min(t.y-1,t.homeY-2),t.homeY+2,24);break}}let c=IC(e);if(c>=0)return kC(n[c].x,n[c].y,n[c].y+n[c].h);if(r.mode===l.UNAWARE&&!r.ghostClimb&&r.leapDir===0)return null;let u=-1,d=bC;for(let e=1;e<n.length;e++){let t=n[e];if(t.mode===l.DEAD||t.mode===l.GONE)continue;let r=t.kind===s.MONKEY||t.kind===s.DOG&&t.aiState===f.FETCH,a=Math.abs(t.x-i);r&&a<d&&(d=a,u=e)}if(u>=0)return kC(n[u].x,n[u].y,n[u].y+n[u].h);if(r.mode===l.GROUND)for(let t=0;t<e.bones.length;t++){let r=e.bones[t];if(r.mode===_.REST&&Math.abs(r.x-i)<=xC||r.mode===_.CARRIED&&r.holderId===0||r.mode===_.FLYING){d=SC;for(let e=1;e<n.length;e++){let t=n[e];if(t.kind!==s.DOG||t.mode===l.DEAD||t.mode===l.GONE||t.aiState!==f.PATROL)continue;let r=Math.abs(t.x-i);r<d&&(d=r,u=e)}if(u>=0)return kC(n[u].x,n[u].y,n[u].y+n[u].h)}}for(let t=0;t<e.vultures.length;t++){let n=e.vultures[t];if(n.mode===y.PERCHED&&Math.abs(n.x-i)<CC)return kC(n.x,n.homeY-.5,n.homeY+1.2)}if(NC(e.level),MC>0&&e.exits.length>0){let t=r.mode===l.LADDER||r.ghostClimb||r.ghostTopY>r.ghostBaseY;for(let e=0;e<MC&&!t;e++)t=Math.abs(jC[e]-i)<=wC;if(t){let t=-1,n=TC;for(let a=0;a<e.exits.length;a++){let o=e.exits[a],s=Math.abs(o.x-i);o.y>=r.y+EC&&s<n&&(n=s,t=a)}if(t>=0)return kC(e.exits[t].x,e.exits[t].y,e.exits[t].y+2)}}return null}var HC=2.5,UC=1,WC=1.6;function GC(e,t,n,r,i,a){let o=e.baseHalfWidth,s=e.baseHalfHeight,c=Math.min(n,i.bottom),l=Math.max(n+r,i.top),u=Math.min(t,i.left),d=Math.max(t,i.right),f=(d-u)*.5+HC,p=(l-c)*.5+UC,m=Math.min(WC,Math.max(1,f/o,p/s)),h=o*m-HC,g=(u+d)*.5;Math.abs(g-t)>h&&(g=t+(g>t?h:-h));let _=s*m,v=Math.min(n-UC+_,Math.max(n+r+UC-_,(c+l)*.5));return a.x=g,a.supportY=v+e.tuning.feetAboveCenter,a.zoom=m,a}var KC=.25,qC=.16,JC={block:1.6,post:.4,slab:1.2,water:1.4,ladder:.3,plaster:1},YC=new Ya(1,1,1);function XC(e,t){let{width:n,height:r}=e,i=new Uint8Array(n*r),a=[];for(let o=r-1;o>=0;o--)for(let r=0;r<n;r++){if(i[o*n+r]||e.getTile(r,o)!==t)continue;let s=1;for(;r+s<n&&!i[o*n+r+s]&&e.getTile(r+s,o)===t;)s++;let c=1;grow:for(;o-c>=0;){let a=o-c;for(let o=0;o<s;o++)if(i[a*n+r+o]||e.getTile(r+o,a)!==t)break grow;c++}for(let e=0;e<c;e++)for(let t=0;t<s;t++)i[(o-e)*n+r+t]=1;a.push({x:r,y:o-c+1,w:s,h:c})}return a}function ZC(e,t){let n=[];for(let r=0;r<e.width;r++){let i=0;for(;i<e.height;){if(e.getTile(r,i)!==t){i++;continue}let a=i;for(;i<e.height&&e.getTile(r,i)===t;)i++;n.push({x:r,y:a,w:1,h:i-a})}}return n}function QC(e,t){let n=[];for(let r=0;r<e.height;r++){let i=0;for(;i<e.width;){if(e.getTile(i,r)!==t){i++;continue}let a=i;for(;i<e.width&&e.getTile(i,r)===t;)i++;n.push({x:a,y:r,w:i-a,h:1})}}return n}function $C(e,t){let n=[];for(let r=0;r<e.height;r++)for(let i=0;i<e.width;i++)e.getTile(i,r)===t&&n.push({x:i,y:r,w:1,h:1});return n}function ew(e,t){let n=new Mr;n.name=`static-tiles`;let r=[],i=[],a=new ir,o=(e,t,r)=>{if(r.length===0)return;let i=new La(e,t,r.length);for(let e=0;e<r.length;e++){let[t,n,o,s,c,l]=r[e];a.makeScale(s,c,l).setPosition(t,n,o),i.setMatrixAt(e,a)}i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),i.frustumCulled=!1,n.add(i)};for(let[a,s]of t){let t=s.depth??JC[s.shape];if(s.shape===`plaster`){let r=new Map,o=Math.ceil(e.width/64);for(let t of $C(e,a)){let e=Math.floor(t.y/64)*o+Math.floor(t.x/64),n=r.get(e);n?n.push(t):r.set(e,[t])}for(let e of r.values()){let r=new tw(e,s.color,t*.5);i.push(r),n.add(r.mesh)}continue}let c=s.opacity??1,l=new mo({color:s.color,flatShading:!0,transparent:c<1,opacity:c,depthWrite:c>=1});r.push(l);let u=[];switch(s.shape){case`block`:case`water`:for(let n of XC(e,a))u.push([n.x+n.w/2,n.y+n.h/2,0,n.w,n.h,t]);o(YC,l,u);break;case`post`:for(let n of ZC(e,a))u.push([n.x+.5,n.y+n.h/2,0,KC,n.h,t]);o(YC,l,u);break;case`slab`:for(let n of QC(e,a))u.push([n.x+n.w/2,n.y+1-qC/2,0,n.w,qC,t]);o(YC,l,u);break;case`ladder`:{let t=[];for(let n of ZC(e,a)){for(let e of[-.32,.32])u.push([n.x+.5+e,n.y+n.h/2,0,.08,n.h,.08]);for(let e=0;e<n.h*3;e++)t.push([n.x+.5,n.y+(e+.5)/3,0,.64,.06,.06])}o(YC,l,u.concat(t));break}}}return{group:n,meshCount:n.children.length,plaster:i,dispose(){for(let e of r)e.dispose();for(let e of i)e.dispose();n.removeFromParent()}}}var tw=class{mesh;texelsPerTile;originX;originY;tilesW;tilesH;data;base;texture;material;constructor(e,t,n,r=10){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of e)i=Math.min(i,t.x),a=Math.min(a,t.y),o=Math.max(o,t.x+1),s=Math.max(s,t.y+1);this.texelsPerTile=r,this.originX=i,this.originY=a,this.tilesW=o-i,this.tilesH=s-a;let c=this.tilesW*r,l=this.tilesH*r;this.data=new Uint8Array(c*l*4),this.base=new Uint8Array(c*l*4);for(let t of e)for(let e=0;e<r;e++)for(let n=0;n<r;n++){let o=(t.x-i)*r+n,s=(((t.y-a)*r+e)*c+o)*4,l=235+(t.x+t.y&1?0:20);this.base[s]=l,this.base[s+1]=l,this.base[s+2]=l,this.base[s+3]=255}this.data.set(this.base),this.texture=new Oa(this.data,c,l,ot),this.texture.colorSpace=an,this.texture.magFilter=ze,this.texture.minFilter=ze,this.texture.needsUpdate=!0,this.material=new mo({color:t,map:this.texture,alphaTest:.5,side:2}),this.mesh=new Ta(new eo(this.tilesW,this.tilesH),this.material),this.mesh.position.set(i+this.tilesW/2,a+this.tilesH/2,n),this.mesh.name=`plaster`}carveRect(e,t,n,r){let i=this.texelsPerTile,a=this.tilesW*i,o=this.tilesH*i,s=Math.max(0,Math.floor((e-this.originX)*i)),c=Math.min(a,Math.ceil((n-this.originX)*i)),l=Math.max(0,Math.floor((t-this.originY)*i)),u=Math.min(o,Math.ceil((r-this.originY)*i));if(!(s>=c||l>=u)){for(let e=l;e<u;e++)for(let t=s;t<c;t++)this.data[(e*a+t)*4+3]=0;this.texture.needsUpdate=!0}}syncCarve(e,t,n,r){let i=this.texelsPerTile,a=this.tilesW*i;this.data.set(this.base);for(let o=0;o<this.tilesH;o++)for(let s=0;s<this.tilesW;s++){let c=e[(this.originY+o)*t+this.originX+s];if(c<0)continue;let l=c*r;for(let e=0;e<i;e++)for(let t=0;t<i;t++)n[l+e*i+t]!==0&&(this.data[((o*i+e)*a+s*i+t)*4+3]=0)}this.texture.needsUpdate=!0}reset(){this.data.set(this.base),this.texture.needsUpdate=!0}dispose(){this.texture.dispose(),this.material.dispose(),this.mesh.geometry.dispose()}},nw=new Map([[a.SOLID,{shape:`block`,color:dh.ground}],[a.CRACKED,{shape:`block`,color:dh.cracked}],[a.POST,{shape:`post`,color:dh.post}],[a.ONEWAY,{shape:`slab`,color:dh.oneWay}],[a.WATER,{shape:`water`,color:dh.water,opacity:fh}],[a.LADDER,{shape:`ladder`,color:dh.ladder}],[a.PLASTER,{shape:`plaster`,color:dh.plaster}]]),rw=(e,t=Eh)=>({...t,fill:e}),iw=rw(`#ff6b5e`),aw={...rw(`#7fc4ff`),tilt:.05},ow={...Eh,heightTiles:.75,life:.9,rise:1.1,tilt:0},sw={...ow,fill:`#5ff0ff`,screen:!0,rise:0},cw={...ow,fill:`#c8ffd8`},lw={...ow,fill:`#ffffff`},uw={...ow,fill:`#ffb066`},dw={...uw,heightTiles:.85,screen:!0,rise:0},fw=.35,pw=1.4,mw=.5,hw=4,gw={...ow,fill:`#ffe14d`},_w={...ow,fill:`#c9d8ff`},vw={...ow,fill:`#fff3c4`},yw={...ow,fill:`#cfe3ff`,heightTiles:.7,life:1.5,rise:.55,tilt:.12},bw={...ow,fill:`#ffe08a`},xw={...ow,fill:`#ffffff`,heightTiles:1.05,life:2.6,rise:.25},Sw=1.3,Cw=30,ww={...Eh,fill:`#ffd9b0`,heightTiles:1,tilt:.1},Tw={...ow,fill:`#ffd9b0`,life:.7,tilt:-.15},Ew={...Eh,fill:`#7dff9e`,heightTiles:1.8,life:2.5,rise:.3},Dw={[d.PIT]:`FELL!`,[d.DOG]:`CHOMP!`,[d.WATER]:`SPLASH`},Ow={[u.RELEASE]:`LET GO`,[u.OPPOSITE]:`TURNED BACK`,[u.BUMP_SOLID]:`BUMPED`,[u.BUMP_CREATURE]:`BUMPED`,[u.LOOK_DOWN]:`LOOKED DOWN`,[u.DOUBT]:`DOUBT`,[u.BIRD]:`BIRD!`,[u.PLINK]:`PLINK!`,[u.WHISTLE]:`WHISTLE!`,[u.SIGN]:`SIGN!`},kw={...ow,fill:`#ffe14d`,life:1.1,rise:.6},Aw={[u.WHISTLE]:`WHISTLE!`,[u.OPPOSITE]:`TURNED BACK`,[u.RELEASE]:`SKID!`,[u.LOOK_DOWN]:`LOOKED DOWN`,[u.BUMP_SOLID]:`BUMPED`,[u.BUMP_CREATURE]:`BUMPED`,[u.DOUBT]:`DOUBT`,[u.BIRD]:`BIRD!`,[u.PLINK]:`PLINK!`,[u.SIGN]:`SIGN!`};function jw(e,t=1){return new mo({color:e,flatShading:!0,transparent:t<1,opacity:t,depthWrite:t>=1})}function Mw(e,t=10){let n=e*Math.PI/360,r=new Float32Array((t+2)*3);for(let e=0;e<=t;e++){let i=-n+2*n*e/t;r[(e+1)*3]=Math.cos(i),r[(e+1)*3+1]=Math.sin(i)}let i=[];for(let e=1;e<=t;e++)i.push(0,e,e+1);let a=new Fi;return a.setAttribute(`position`,new bi(r,3)),a.setIndex(i),a}var Nw=.5;function Pw(e){if(e.kind!==s.DOG)return`idle`;switch(e.aiState){case f.CHASE:return`chase`;case f.SKID:return`skid`;case f.PATROL:return`patrol`;case f.SLEEP:return`sleep`;case f.CREEP:return`creep`;case f.FETCH:return`fetch`;case f.FOLLOW:return`follow`;default:return`idle`}}var Fw=class{group=new Mr;level;tiles;creatures=[];reels=[];checkpoints=[];inspectors=[];speedLines=new Mr;cues;props;zzz=[];materials=[];geometries=[];texts;rig;carveVersion=-1;time=0;lastMovingTick=-1/0;flagOn;lastSmashTick=[];round3;extras=zh();aim={x:0,supportY:0,zoom:1};edgeWoofs=Array.from({length:hw},()=>({id:-1,creature:0,side:0}));constructor(e,t,n,r){let i=t.level;this.level=i,this.rig=n,this.texts=r,this.group.name=`level-${i.id}`,e.add(this.group),this.tiles=ew({width:i.cols,height:i.rows,getTile:(e,t)=>i.tiles[t*i.cols+e]},nw),this.group.add(this.tiles.group),this.props=new Q_(this.group,t);let a=new Ya(1,1,1);this.geometries.push(a);let o=t.params,c=new Yb(t.birds.length?new U:void 0);for(let e of t.creatures){let t=e.kind===s.DOG,n=e.kind===s.PLAYER?c:t?new yC:new Hv,r=e.id-1,a=new Rh;this.group.add(n.root,a.mesh),this.zzz.push(0),this.creatures.push({view:n,belief:a,limitTicks:Math.max(1,(t?o.dogDoubtSeconds:o.doubtSeconds)*60),isDog:t,kind:e.kind,sleepwalker:t&&!!i.dogs[r]?.walk,gulpX:NaN,gulpY:NaN,gulpWhy:``,goneT:-1,lastX:e.x,lastY:e.y,lastVy:0,sink:!1})}let l=new pa({color:16777215});this.materials.push(l);for(let e=0;e<3;e++){let t=new Ta(a,l);t.scale.set(.32+e*.12,.027,.02),t.position.set(-.72-e*.17,.24+e*.27,.39),this.speedLines.add(t)}this.speedLines.visible=!1,this.group.add(this.speedLines);let u=new Za(.28,.28,.14,12);u.rotateX(Math.PI/2),this.geometries.push(u);let d=jw(dh.reel);for(let e of t.reels){let t=new Ta(u,d);t.position.set(e.x,e.y+.5,0),this.reels.push(t),this.group.add(t)}let f=jw(dh.post),p=jw(9479342),m=jw(14788665);this.flagOn=jw(dh.checkpointOn);for(let e=0;e<t.checkpoints.length;e++){let n=t.checkpoints[e],{row:r,col:o}=i.checkpoints[e],s=i.ascii[r][o]===`F`,c=s?4.85:1.6,l=n.y+(s?4.52:.3),u=s?l:n.y+1.42,d=s?m:p,h=new Ta(a,f);h.scale.set(s?.12:.08,c,.08),h.position.set(n.x-.2,n.y+c*.5,-.2);let g=new Ta(a,d);g.scale.set(s?1:.45,s?.58:.3,.05),g.position.set(n.x+(s?.3:.05),l,-.2),this.checkpoints.push({flag:g,inactive:d,restingY:l,raisedY:u,active:!1}),this.group.add(h,g)}let h=jw(dh.exit),g=jw(1793568);for(let e of t.exits){let t=new Ta(a,h);t.scale.set(1,1.9,.3),t.position.set(e.x,e.y+.95,-.45);let n=new Ta(a,g);n.scale.set(.7,1.6,.05),n.position.set(e.x,e.y+.8,-.28),this.group.add(t,n)}this.cues=new V_(this.group,t,c.crown);let _=Mw(o.inspectorCone);this.geometries.push(_);for(let e of t.inspectors){let t=new vx,n=new pa({color:dh.cone,transparent:!0,opacity:ph,depthWrite:!1,side:2});this.materials.push(n);let r=new Ta(_,n);r.renderOrder=4;let i=e.float?new Rh:null;i&&this.group.add(i.mesh),this.inspectors.push({actor:t,cone:r,looking:!1,belief:i}),this.group.add(t.mesh,r)}this.materials.push(d,f,p,m,this.flagOn,h,g);for(let e of i.hints)r.show(e.text,e.x,e.y+.5,Dh);this.round3=new l_(this.group,t,r,n,c.rodGrip),this.syncCarve(t)}applyBounds(){this.rig.setBounds(0,-1,this.level.cols,this.level.rows+2)}snap(e){let t=e.creatures[0];for(let e=0;e<this.creatures.length;e++)this.creatures[e].view.reset(),this.creatures[e].gulpX=NaN;for(let e of this.inspectors)e.actor.reset(),e.looking=!1;this.cues.snap(),this.props.snap(e),this.round3.snap();for(let e=0;e<this.zzz.length;e++)this.zzz[e]=Sw*.5;this.lastMovingTick=-1/0,this.rig.setRunFraming(BC(e)),this.rig.snap(t.x,t.y,t.facing);let n=VC(e);if(n){GC(this.rig,t.x,t.y,t.h,n,this.aim);let e=this.aim.x===t.x?t.facing:this.aim.x>t.x?-1:1;this.rig.snap(this.aim.x,this.aim.supportY,e,this.aim.zoom)}}update(e,t,n){this.time+=n;let r=e.creatures,i=r[0];i.vx!==0&&i.grounded&&(this.lastMovingTick=e.tick);let a=BC(e,this.lastMovingTick);this.rig.setRunFraming(a),this.rig.setGlance(zC(e)),this.round3.easeRods(e,t,n);for(let i=0;i<r.length;i++){let o=r[i],s=this.creatures[i];if(o.mode===l.DEAD||o.mode===l.GONE){s.gulpX=NaN,s.belief.hide(),this.fallAway(s,o.deathCause===d.WATER,n);continue}s.goneT!==-1&&(s.goneT=-1,s.view.root.rotation.z=0,s.view.reset()),s.view.root.visible=!0;let u=o.px+(o.x-o.px)*t,p=o.py+(o.y-o.py)*t,m=o.mode===l.GULP||o.mode===l.FALL,h=i===0&&a>0,_=o.doubtTicks/s.limitTicks,v=m?1:h?Math.max(0,3*_-2):_,y=`run`;o.mode===l.GULP?y=`gulp`:!s.isDog&&o.mode===l.FALL?y=`fall`:!s.isDog&&(o.mode===l.LADDER||o.ghostClimb)?y=`climb`:o.pose===c.TUCK?y=`tuck`:o.pose===c.SPREAD&&(y=`spread`);let b=o.mode===l.AIR||o.mode===l.FALL,x=e.tick-o.noticeTick,S=y===`gulp`?(x+t)/Math.max(1,x+o.gulpTicks):0;s.view.set(u,p,o.facing,v,y,b?o.vy:0,o.h,S),s.view.holdSign(e.sign.holderId===i&&(e.sign.mode===g.RAISING||e.sign.mode===g.SHOWN)),s.view.setMood(Pw(o),Math.abs(o.vx)),this.fillExtras(e,i,s,t),s.view.extras(this.extras),s.view.update(n),s.gulpX===s.gulpX&&(s.view.aware()||o.mode!==l.GULP)&&(this.texts.show(`gulp!`,s.gulpX,s.gulpY,ww),s.gulpWhy!==``&&this.texts.show(s.gulpWhy,s.gulpX,s.gulpY+.9,kw),this.rig.addTrauma(.12),s.gulpX=NaN),s.isDog&&o.aiState===f.SLEEP?(this.zzz[i]+=n,this.zzz[i]>=Sw&&(this.zzz[i]=0,this.texts.show(`Zzz`,u+o.facing*.6,p+o.h+.3,yw))):s.isDog&&(this.zzz[i]=Sw*.5),s.lastX=u,s.lastY=p,s.lastVy=o.vy,o.mode===l.UNAWARE&&!h?s.belief.show(u,o.beliefY,o.facing,v):s.belief.hide()}let o=i.mode===l.GROUND||i.mode===l.AIR||i.mode===l.UNAWARE||i.mode===l.FALL;this.speedLines.visible=o&&Math.abs(i.vx)>=i.maxSpeed*e.params.smashFrac&&i.smashTicks>=e.params.smashSustainTicks,this.speedLines.visible&&(this.speedLines.position.set(i.px+(i.x-i.px)*t,i.py+(i.y-i.py)*t,0),this.speedLines.scale.x=Math.sign(i.vx),this.speedLines.scale.y=i.h/e.params.playerH);let s=this.time*2.2;for(let t=0;t<this.reels.length;t++){let n=this.reels[t],r=e.reels[t];n.visible=!r.collected,n.rotation.y=s,n.position.y=r.y+.5+.08*Math.sin(this.time*3+t)}for(let t=0;t<this.checkpoints.length;t++){let n=e.checkpoints[t],r=this.checkpoints[t];r.active!==n.active&&(r.active=n.active,r.flag.material=n.active?this.flagOn:r.inactive,r.flag.position.y=n.active?r.raisedY:r.restingY)}this.cues.update(e,t,n),this.props.update(e,t,n),this.round3.update(e,t,n);let u=e.darkTicks>0;for(let r=0;r<this.inspectors.length;r++){let i=e.inspectors[r],a=this.inspectors[r],o=i.px+(i.x-i.px)*t,s=i.py+(i.y-i.py)*t,c=i.mode===h.GONE,l=i.mode===h.DOWN,d=i.mode===h.GULP,f=i.mode===h.FALLING;a.belief&&(i.mode===h.PATROL||i.mode===h.RAISING||i.mode===h.BLOWING||i.mode===h.COOLDOWN||i.mode===h.LOOKING?a.belief.show(o,s,i.facing,0):a.belief.hide());let p=i.mode===h.RAISING?Math.min(1,(e.tick-i.raiseTick+t)/Math.max(18,e.params.whistleRaiseTicks)):+(i.mode===h.BLOWING);a.actor.update(i,o,s,e.tick+t,n,p),a.cone.position.set(o,s+1.35,-.3),a.cone.scale.set(i.facing*i.range,i.range,1),a.cone.material.opacity=ph+.18*p;let m=i.mode===h.LOOKING;a.cone.visible=!m&&!c&&!l&&!d&&!f&&i.blindTicks<=0&&!u,m&&!a.looking&&this.texts.show(`HM?`,o,s+2.3,_w),a.looking=m}e.carveVersion!==this.carveVersion&&this.syncCarve(e),this.pinEdgeWoofs(e)}pinEdgeWoofs(e){let t=this.rig,n=t.halfHeight*2/t.tuning.viewTiles,r=t.halfWidth/n,i=t.halfHeight/n;for(let a=0;a<this.edgeWoofs.length;a++){let o=this.edgeWoofs[a];if(o.id<0)continue;if(!this.texts.owns(o.id,dw)){o.id=-1;continue}let s=e.creatures[o.creature],c=Math.max(0,i-pw),l=(s.y+s.h*.5-t.centerY)/n,u=Math.min(c,Math.max(-c,l)),d=o.side*(r-fw-this.texts.widthTiles(o.id)*.5);this.texts.move(o.id,d,u)}}showEdgeWoof(e,t){let n=this.edgeWoofs[0];for(let t=0;t<this.edgeWoofs.length;t++){let r=this.edgeWoofs[t];if(r.id<0||!this.texts.owns(r.id,dw)||r.creature===e){n=r;break}}n.id=this.texts.show(t<0?`« WOOF!`:`WOOF! »`,0,0,dw),n.creature=e,n.side=t}fallAway(e,t,n){let r=e.view.root;e.kind===s.PLAYER?r.visible=!1:(e.goneT===-1&&(e.goneT=0,e.sink=t,e.lastVy=t?-1.2:Math.min(e.lastVy,-6)),e.goneT>=Nw?r.visible=!1:(e.goneT+=n,e.sink||(e.lastVy-=40*n),e.lastY+=e.lastVy*n,r.position.set(e.lastX,e.lastY,0),r.rotation.z+=(e.sink?1.5:7)*n,r.visible=e.goneT<Nw))}onEvent(e,t){this.cues.onEvent(e,t),this.props.onEvent(e,t),this.round3.onEvent(e,t);let n=t.actor>=0?this.creatures[t.actor]:void 0,r=t.actor===0,i=t.actor>=0?e.creatures[t.actor]:void 0,a=t.y+(i?i.h:1.4);switch(t.type){case b.STEP:n?.view.step();break;case b.JUMP:n?.view.jump();break;case b.LAND:{let i=t.a/e.params.terminalVel;n?.view.land(i),r&&i>.6&&this.rig.addTrauma(.2);break}case b.NOTICE:n?.isDog?(n.gulpX=t.cause===u.LOOK_DOWN&&e.rods.length>0?t.x-e.creatures[t.actor].facing*1.8:t.x,n.gulpY=a+.7,n.gulpWhy=Aw[t.cause]??``,n.view.jolt(-4)):r?(this.texts.show(`GULP!`,t.x,a+.9,Eh),n?.view.jolt(-3),this.rig.addTrauma(.3)):(this.texts.show(`eep!`,t.x,a+.7,ww),n?.view.jolt(-3),this.rig.addTrauma(.1));break;case b.FALL_START:n?.isDog?(n.view.flail(),this.texts.show(`YIP!`,t.x+.4,a+.3,Tw)):n&&!r&&(n.view.flail(),this.texts.show(`OOK!`,t.x+.9,a-.3,Tw));break;case b.SCRAMBLE_SAVE:r&&(n?.view.exhale(),this.texts.show(`PHEW!`,t.x,a+.6,lw));break;case b.DEATH:{let e=t.cause===d.WATER,i=Dw[t.cause]??`OUCH!`,a=Math.max(t.y,0);if(n&&!r){(t.cause===d.PIT||e)&&this.texts.show(e?`SPLOOSH`:`BYE!`,t.x,a+1.2,uw);break}this.texts.show(i,t.x,a+1.6,e?aw:iw);let o=Ow[t.a];r&&o&&this.texts.show(o,t.x,a+.75,kw),e||this.rig.addTrauma(r?.4:.2);break}case b.RESPAWN:this.snap(e);break;case b.REEL:{let n=this.rig.tuning.viewTiles*.5,r=-n*(this.rig.halfWidth/this.rig.halfHeight);this.texts.show(`REEL ${t.b}/${e.reels.length}`,r+2,-n+.8,sw,!0);break}case b.CHECKPOINT:this.texts.show(`CHECKPOINT`,t.x,t.y+2.1,cw);break;case b.EXIT:this.texts.show(`CLEAR!`,t.x,t.y+2.6,Ew);break;case b.SMASH:n?.view.jolt(-4),this.rig.addTrauma(.45),this.lastSmashTick[t.actor]=t.tick;break;case b.BARK:n?.view.startle();{let e=this.rig.camera,n=e.position.x+e.left-mw,r=e.position.x+e.right+mw;t.actor>=0&&(t.x<n||t.x>r)?this.showEdgeWoof(t.actor,t.x<n?-1:1):this.texts.show(`WOOF!`,t.x+(i?i.facing:1)*.9,a+.4,uw)}break;case b.WHISTLE:e.inspectors[t.a]?.float||this.texts.show(`TWEET!`,t.x,t.y+2.2,gw);break;case b.BUMP:t.b===1?t.tick-(this.lastSmashTick[t.actor]??-999)<Cw||this.texts.show(`BONK!`,t.x,a+.5,vw):n?.view.jolt(-1.5);break;case b.WAKE:n?.view.startle(),n?.view.wake(),i&&this.texts.show(`HUH?!`,i.x-i.facing*1.8,i.y+i.h+1.5,_w);break;case b.DARK:if(t.a===1){let n=e.cords[t.b];this.texts.show(`CLICK!`,n?n.x:t.x,(n?n.y:t.y)+1.5,bw),this.rig.addTrauma(.1)}else this.texts.show(`LIGHTS!`,t.x,t.y+1.7,bw);break;case b.SEESAW_FLIP:this.texts.show(`CLUNK!`,t.x,t.y+1.3,vw),this.rig.addTrauma(.22);break;case b.BONE_THROW:n?.view.toss();break;case b.SEESAW_LAUNCH:n?.view.jump(),this.texts.show(`BOING!`,t.x,a+.9,cw),this.rig.addTrauma(.2);break;case b.INSPECTOR_GULP:{let n=e.inspectors[t.a];this.texts.show(`GULP!`,n?n.x:t.x,(n?n.y:t.y)+2.3,ww);break}case b.BIRD_PERCH:{let n=e.inspectors[t.a];this.texts.show(`WHO TURNED OUT THE LIGHTS?`,n?n.x:t.x,(n?n.y:t.y)+2.6,xw);break}}}fillExtras(e,t,n,r){let i=this.extras;Bh(i);let a=e.creatures[t];if(n.isDog){i.sleepwalker=n.sleepwalker,i.sleepwalk=n.sleepwalker&&a.aiState===f.SLEEP,i.saddle=e.rods.length>0,i.grounded=a.grounded,i.vx=a.vx,i.vy=a.vy;let t=a.px+(a.x-a.px)*r,o=a.py+(a.y-a.py)*r;if(a.aiState===f.FETCH&&a.fixIndex!==-1){let n=e.bones[a.fixIndex];n&&(i.lookX=n.px+(n.x-n.px)*r-t,i.lookY=n.py+(n.y-n.py)*r+.1-o,i.wag=!0)}else if(a.aiState===f.FOLLOW&&a.fixIndex!==-1)e.rods[a.fixIndex]&&(i.lookX=this.round3.rodBoneX(a.fixIndex)-t,i.lookY=this.round3.rodBoneY(a.fixIndex)+.1-o,i.tongue=!0,i.wag=!0);else if((a.aiState===f.CHASE||a.aiState===f.SKID||a.aiState===f.CREEP)&&a.targetId!==-1){let n=e.creatures[a.targetId];n&&(i.preyX=n.px+(n.x-n.px)*r-t,i.preyY=n.py+(n.y-n.py)*r+n.h*.7-o)}return}if(i.seated=a.mountId!==-1,i.seated){let t=e.creatures[a.mountId];i.seatX=t.px+(t.x-t.px)*r+t.facing*-30/100-(a.px+(a.x-a.px)*r)}i.holdRod=a.rod!==-1,i.carried=a.carriedBy!==-1;let o=e.params.stepStride,s=a.x-a.px;i.grounded=a.grounded,i.vx=a.vx,i.vy=a.vy,i.stepLen=o,i.stepFrac=(a.stride-(1-r)*(s<0?-s:s))/o,i.worry=a.mode===l.UNAWARE?Math.max(0,3*a.doubtTicks/n.limitTicks-2):0;for(let n=0;n<e.bones.length;n++){let r=e.bones[n];r.mode===_.CARRIED&&r.holderId===t&&(i.holdBone=!0)}}syncCarve(e){this.carveVersion=e.carveVersion;for(let t of this.tiles.plaster)t.syncCarve(e.level.plasterSlot,e.level.cols,e.carve,100)}dispose(){this.tiles.dispose(),this.props.dispose(),this.cues.dispose(),this.round3.dispose();for(let e of this.inspectors)e.actor.dispose(),e.belief?.dispose();for(let e of this.creatures)e.view.dispose(),e.belief.dispose();for(let e of this.materials)e.dispose();for(let e of this.geometries)e.dispose();this.group.removeFromParent()}},Iw=1,Lw=2,Rw=4,zw=32,Bw=8,Vw=16,Hw={Restart:1,ToggleOverlay:2,TuningPanel:3,ExplainFalls:4,SaveReplay:5,InstantReplay:6,WatchSolution:7,ExportTelemetry:8,LevelPrev:9,LevelNext:10,Mute:11,Escape:12,RestartRoom:13},Uw={KeyA:Iw,ArrowLeft:Iw,KeyD:Lw,ArrowRight:Lw,Space:Rw,KeyW:zw,ArrowUp:zw,KeyS:Bw,ArrowDown:Bw,KeyE:Vw},Ww={KeyR:Hw.Restart,F6:Hw.InstantReplay,F8:Hw.ExportTelemetry,Escape:Hw.Escape,Backquote:Hw.ToggleOverlay,F1:Hw.TuningPanel,F2:Hw.ExplainFalls,F5:Hw.SaveReplay,F7:Hw.WatchSolution,BracketLeft:Hw.LevelPrev,BracketRight:Hw.LevelNext,KeyM:Hw.Mute},Gw=32,Kw=class{held=0;latched=0;down=new Map;queue=new Int16Array(Gw);qHead=0;qLen=0;onFirstInput;target=null;constructor(e){this.onFirstInput=e.onFirstInput}attach(e=window){this.target=e,e.addEventListener(`keydown`,this.onKeyDown),e.addEventListener(`keyup`,this.onKeyUp),e.addEventListener(`blur`,this.clear),e.document.addEventListener(`visibilitychange`,this.onVisibility)}detach(){let e=this.target;e&&(e.removeEventListener(`keydown`,this.onKeyDown),e.removeEventListener(`keyup`,this.onKeyUp),e.removeEventListener(`blur`,this.clear),e.document.removeEventListener(`visibilitychange`,this.onVisibility),this.target=null)}sample(){let e=this.held|this.latched;return this.latched=0,e}peekHeld(){return this.held}pollCommand(){if(this.qLen===0)return 0;let e=this.queue[this.qHead];return this.qHead=(this.qHead+1)%Gw,this.qLen--,e}clear=()=>{this.held=0,this.latched=0,this.down.clear()};onVisibility=()=>{document.visibilityState!==`visible`&&this.clear()};push(e){this.qLen!==Gw&&(this.queue[(this.qHead+this.qLen)%Gw]=e,this.qLen++)}recomputeHeld(){let e=0;for(let t of this.down.values())e|=t;this.held=e}onKeyDown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.code,n=Uw[t],r=t===`KeyR`&&e.shiftKey?Hw.RestartRoom:Ww[t];if(n!==void 0||r!==void 0){if(e.preventDefault(),this.onFirstInput){let e=this.onFirstInput;this.onFirstInput=void 0,e()}n===void 0?e.repeat||this.push(r):this.down.has(t)||(this.down.set(t,n),this.latched|=n,this.recomputeHeld())}};onKeyUp=e=>{let t=e.code;(Uw[t]!==void 0||Ww[t]!==void 0)&&e.preventDefault(),this.down.delete(t)&&this.recomputeHeld()}};u.BIRD;var qw={muted:!1,paused:!1},Jw=.25,Yw=new Map,Xw={rooms:[`id: 0
name: Wake-Up Call
par: 0
seed: 1
sign: off
---
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
...............................................................................................................................................................................................................
.......................................######..................................................................................................................................................................
.......................................######................................................................................................................................................................##
.......................................######................................................................................................................................................................##
##.....................................######..........................................................................................................###...................................................##
##.....................................######..........................................................................................................PPP..........................B........................##
##.....................................######............#############.................................................................................PPP..........................=..........................
##.....................................######............#############.....................................#...........................................PPP.....................................................
.......................................######............#############.................................................................................PPP.R................C...............................X..
.....................................R.######............#############.................................................................................PPP...====#############.................################
..S......C.....###########.............######............#############.................................................................................PPP.......#############.................################
##########################.............######............#############.................................................................................PPP.......#############.................################
##########################.............######............#############........................................................................C........PPP.......#############~~~~~~~~~~~~~~~~~################
##########################...................................PP.....PP............................................C................###########################################~~~~~~~~~~~~~~~~~################
##########################...................................PP.....PP...........C.####....................########................###########################################~~~~~~~~~~~~~~~~~################
##########################.........R.............C...#################.....############....................########................###########################################~~~~~~~~~~~~~~~~~################
######################################################################.....############....................########................###########################################~~~~~~~~~~~~~~~~~################
######################################################################~~~~~############~~~~~~~~~~~~~~~~~~~~########~~~~~~~~~~~~~~~~###########################################~~~~~~~~~~~~~~~~~################
######################################################################~~~~~############~~~~~~~~~~~~~~~~~~~~########~~~~~~~~~~~~~~~~###########################################~~~~~~~~~~~~~~~~~################
`,`id: 0
name: That's My Stop
par: 0
seed: 1
sign: off
hint: S · LOOK DOWN
@0 = B reach=1.3
---
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
..........................................................................................................................................................................................................................
##...................................................................................#............########................................................................................................................
##..........##################.............####............#############..........................########................................................................................................................
##..........##################.............####............#############..........................########................................................................................................................
##..........##################........B....####............#############........T.................########................................................................................................................
...................B.................===...P..P...................................................########.....#........########..........................................................................................
...........................................P..P...................................................########..............########..........................................................................................
..S......C.....................C...........P..P..............................C....................########..............########..........................................................................................
##############..............####.....##########.........................#######...................########..............########.......................#..................................................................
##############..............####.....##########.........................#######...................########..............########.........############.....................................................................
##############..............####.....##########.........................#######.........................................########.........############.....................................................................
##############..............####.....##########.........................#######................R............C...........########.........############...................................................................##
##############..............####.....##########.........................#######...........######.......######...........########................B........................................########################.......##
##############..............####.....##########.........................#######...........######.......######............................................................................########################.......##
##############..............####.....##########.........................#######...........######.......######.........................C..................................................########################.......##
##############..............####.....##########.........................#######...........######.......######.####.......##################.......................................0.......................................
##############..............####.....##########.........................#######...........######.......######.####.......##################......................................===......................................
##############..............####.....##########.........................#######...........######.......######.####.......##################.................R.................C..............................R.........X..
##############..............####.....##########.........................#######...........######.......######.####.......##################.................######.....##############..........................###########
##############..............####.....##########.........................#######...........######.......######.####.......##################.................######.....##############..........................###########
##############..............####.....##########.........................#######...........######.......######.####.......##################.................######.....##############..........................###########
##############..............####.....##########.........................#######...........######.......######.####.......##################.................######.....##############..........................###########
##############~~~~~~~~~~~~~~####~~~~~##########~~~~~~~~~~~~~~~~~~~~~~~~~#######~~~~~~~~~~~######~~~~~~~######~####~~~~~~~##################~~~~~~~~~~~~~~~~~######~~~~~##############~~~~~~~~~~~~~~~~~~~~~~~~~~###########
##############~~~~~~~~~~~~~~####~~~~~##########~~~~~~~~~~~~~~~~~~~~~~~~~#######~~~~~~~~~~~######~~~~~~~######~####~~~~~~~##################~~~~~~~~~~~~~~~~~######~~~~~##############~~~~~~~~~~~~~~~~~~~~~~~~~~###########
`,`id: 0
name: Beware of Dog
par: 0
seed: 1
sign: off
hint: BEWARE OF DOG
@0 = D face=left patrol=0 sight=9
@1 = D face=left patrol=0 sight=12
@2 = D face=left patrol=0
@3 = W launch=7 low=left w=8
@4 = D face=left patrol=0 sight=6
---
..................................................................................................................................................
..................................................................................................................................................
..................................................................................................................................................
..................................................................................................................................................
..................................................................................................................................................
..................................................................................................................................................
................................................................................................................................................##
................................................................................................................................................##
................................................................................................................................................##
................................................................................................................................................##
..................................................................................................................................................
..................................................................................................................................................
..................................................................................................................R............................X..
...............................................................................................#######........#######.............################
.....................................................................................#.........#######........#######.............################
##.............................................................................................#######............................################
##.............................................................................................PP.............................0...################
##........................................####.................................................PP.............................####################
##.......T......................##........####...................................1.............PP............C................####################
.......................2.R......##........####...R...............................====...===....PP#####################3.......####################
.......................====..........................4.............C...........................PP#####################........####################
..S......C.............................C.............#################################################################........####################
############...........###################...........#################################################################........####################
############...........###################...........#################################################################........####################
############...........###################...........#################################################################........####################
############...........###################...........#################################################################........####################
############~~~~~~~~~~~###################~~~~~~~~~~~#################################################################~~~~~~~~####################
############~~~~~~~~~~~###################~~~~~~~~~~~#################################################################~~~~~~~~####################
`,`id: 0
name: The Clock Tower
par: 0
seed: 1
sign: off
hint: ↑ CLIMBS · SPACE LEAPS
@0 = D face=right sight=12 sleep=1
@1 = D face=right sight=9 sleep=1
@2 = D face=right sight=6 sleep=1
@3 = D face=left hear=3 sleep=1
@4 = D face=left sleep=1
---
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
.....................................................................................................................................
..................................................................................................#..................................
...................................................................................................................................##
......................................................................####.........................................................##
......................................................................####.............................##..........................##
.......................................................................................................##.0..1..2..................##
.........................................................................R.............................##.========...................
.....................................................................................C...............................................
..............................................................................##########..........................................X..
..............................................................................##########.........####................################
...........................................................................3..##########.........####................################
..........................................................................##############.........####................################
............................###...........................................##############.........####................################
............................###..........................................H##############.........####................################
.................................................R.....................C.H##############.........####................################
................................................=====.............######################.........####................################
.............................................C.............4......######################.........####................################
##...............................#######################################################.........####................################
##............................R..#######################################################.........####................################
##...........................T...#######################################################.........####................################
##....................#.0.#......#######################################################.........####................################
......................#####....#########################################################.........####................################
..............................H#########################################################.........####................################
..S......C...................CH#########################################################.........####................################
########################################################################################.........####................################
########################################################################################.........####................################
########################################################################################.........####................################
########################################################################################.........####................################
########################################################################################~~~~~~~~~####~~~~~~~~~~~~~~~~################
########################################################################################~~~~~~~~~####~~~~~~~~~~~~~~~~################
`,`id: 0
name: Dog Paddle
par: 0
seed: 1
sign: off
hint: NO DOGS
@0 = D face=left patrol=0 sight=20
@1 = D face=left patrol=0 sight=21
@2 = D face=left patrol=0 sight=22
@3 = D face=left patrol=0 sight=12
@4 = D face=right patrol=0 sight=12
---
..........................................................................................................................................................................
..........................................................................................................................................................................
..........................................................................................................................................................................
..........................................................................................................................................................................
..........................................................................................................................................................................
..........................................................................................................................................................................
........................................................................................................................................................................##
........................................................................................................................................................................##
........................................................................................................................................................................##
........................................................................................................................................................................##
..........................................................................................................................................................................
..........................................................................................................................................................................
..............................................................................................................................#.........................N..............X..
........................................................................................................................................................##################
.........................................................................................................................#####..........................##################
.........................................................................................................................#####...U......................##################
.........................................................................................................................#####..R.......................##################
##......................................T.......................#.......................................................................................##################
##......................................#.............................................................N......C..............................0.1.2.......##################
##......................................#............................#########.......................####################...................##############################
##..............3..3..3.................#............................#########.........4............U####################...................##############################
................=======.............R................................#########......=======.........R####################...................##############################
.....................................................................................................####################...................##############################
..S......C.....................................C..............................0......C...............####################...................##############################
#################################..........###########........#####...........###########################################...................##############################
#################################..........###########........#####...........###########################################...................##############################
#################################..........###########........#####...........###########################################...................##############################
#################################..........###########........#####...........###########################################...................##############################
#################################~~~~~~~~~~###########~~~~~~~~#####~~~~~~~~~~~###########################################~~~~~~~~~~~~~~~~~~~##############################
#################################~~~~~~~~~~###########~~~~~~~~#####~~~~~~~~~~~###########################################~~~~~~~~~~~~~~~~~~~##############################
`,`id: 0
name: Market Day
par: 0
seed: 1
sign: off
hint: E · THROW
@0 = D face=left patrol=0 sight=20
@1 = D face=left patrol=0 sight=2.5
@2 = D face=left patrol=0
@3 = D face=left patrol=0 sight=6
---
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.............................................................................................................................................................................................................................................................................
.......................................................................................................................................................................................................................#...................................................##
...........................................................................................................................................................................................................................................................................##
............................................................................########.................................................................................................###....................................#########......................................##
............................................................................########.................................................................................................###....................................#########.....................###########......##
............................................................................########..........................................#............########.........................................................................#########.....................###########........
............................................................................########.......................................................########....................................R.....................................................................................
............................................................................########.......................................................########...................................................C.G............................0.....................1..............X..
##..........................................................................########...........B...........................................########............................#..........###################........#####...........##############........##################
##.........................................................#########........########...........=.R.........................................########.......................................###################........#####...........##############........##################
##.........................................................#########........PP.............................................................########.......................................###################........#####...........##############........##################
##........T.................................................................PP.........C...........................G.......................########.......................................###################........#####...........##############........##################
.......................2.R.............C..G.................1........C..#################.................##############...................########.....................................#####################........#####...........##############........##################
.......................====#########################........#############################.................##############...................########....................................H#####################........#####...........##############........##################
..S......CG................#########################........#############################.................##############..............................................................CH#####################........#####...........##############........##################
#############..........#############################........#############################~~~~~~~~~~~~~~~~~##############..............3..............C.####....................##############################........#####...........##############........##################
#############..........#############################........#############################~~~~~~~~~~~~~~~~~##############...........######.......###########....................##############################........#####...........##############........##################
#############..........#############################........#############################~~~~~~~~~~~~~~~~~##############...........######.......###########....................##############################........#####...........##############........##################
#############..........#############################........#############################~~~~~~~~~~~~~~~~~##############...........######.......###########....................##############################........#####...........##############........##################
#############..........#############################........#############################~~~~~~~~~~~~~~~~~##############...........######.......###########....................##############################........#####...........##############........##################
#############~~~~~~~~~~#############################~~~~~~~~#############################~~~~~~~~~~~~~~~~~##############~~~~~~~~~~~######~~~~~~~###########~~~~~~~~~~~~~~~~~~~~##############################~~~~~~~~#####~~~~~~~~~~~##############~~~~~~~~##################
#############~~~~~~~~~~#############################~~~~~~~~#############################~~~~~~~~~~~~~~~~~##############~~~~~~~~~~~######~~~~~~~###########~~~~~~~~~~~~~~~~~~~~##############################~~~~~~~~#####~~~~~~~~~~~##############~~~~~~~~##################
`,`id: 0
name: The Inspector
par: 0
seed: 1
hint: E · LOOK DOWN!
@0 = I face=right patrol=0
@1 = D face=left patrol=0 sight=28
@2 = D face=left patrol=0 sight=6
@3 = I face=right patrol=2
@4 = D face=left patrol=0 sight=2.5
@5 = D face=left patrol=0 sight=16
---
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................
.....................................................................................................................................................................................................................................................................................#................................##
......................................................................................................................................................................................................................................................................................................................##
..............................................................................................................................................................................................................###.....................................................................................................##
..............................................................................................................................................................................................................###...............................B.....................................................................##
.................................................................................................................................................................................................................................................R......................................................................
........................................................................................................................................................................................................................................................................................................................
...............................................................................................................................................................................................................................C.......0........................C..................0.......................1.........X..
...........................................................................................................................................................................................#.......................#######################.................############............#####...................#############
...................................................................................................................................................................................................................#######################.................############............#####...................#############
...................................................................................................................................................................................................................#######################.................############............#####...................#############
##..............................................................................................................####.................................................................................#########.....#######################.................############............#####...................#############
##.............................................................................T........R.......................####................................................R................................#########...#########################.................############............#####...................#############
##..............................................................................................................####............................................................................................H#########################.................############............#####...................#############
##.........................................................................................................................2.......C.........3.............................CG.........................4........CH#########################.................############............#####...................#############
.....................................................................C.........0.............................C.............#####################................##################......######........####################################.................############............#####...................#############
..........................................====================####################................##############...........#####################................##################......######........####################################.................############............#####...................#############
..S......C...........0.........5.....C......0.................####################................##############...........#####################................##################......######........####################################.................############............#####...................#############
########################.......###############................####################................##############...........#####################................##################......######........####################################.................############............#####...................#############
########################.......###############................####################................##############...........#####################................##################......######........####################################.................############............#####...................#############
########################.......###############................####################................##############...........#####################................##################......######........####################################.................############............#####...................#############
########################.......###############................####################................##############...........#####################................##################......######........####################################.................############............#####...................#############
########################~~~~~~~###############~~~~~~~~~~~~~~~~####################~~~~~~~~~~~~~~~~##############~~~~~~~~~~~#####################~~~~~~~~~~~~~~~~##################~~~~~~######~~~~~~~~####################################~~~~~~~~~~~~~~~~~############~~~~~~~~~~~~#####~~~~~~~~~~~~~~~~~~~#############
########################~~~~~~~###############~~~~~~~~~~~~~~~~####################~~~~~~~~~~~~~~~~##############~~~~~~~~~~~#####################~~~~~~~~~~~~~~~~##################~~~~~~######~~~~~~~~####################################~~~~~~~~~~~~~~~~~############~~~~~~~~~~~~#####~~~~~~~~~~~~~~~~~~~#############
`,`id: 0
name: Giddy-up
par: 0
seed: 1
hint: E · LOOK DOWN!
@0 = D face=left patrol=0 sight=5
@1 = D face=left patrol=0 sight=14
@2 = I face=right patrol=0
@3 = D face=left patrol=0 sight=9
@4 = D face=left patrol=1.5 sight=9
@5 = I face=left patrol=0
---
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................................................................................................................
....................................................................................................................................................................................................................................########........................................................................................
...............................................................................................#......###...........................................................................................................................########........................................................................................
##....................................................................................................###...........................................................................................................................########........................................................................................
##..................R...........................##############........................................###.....................................................................................#.....................................########........................................................................................
##..............................................##############........................................###......................................T....................................................................................########...........................#............................................................
##.......................................................................C.L..........................###....................................................................................................................R......########........................................................................................
........................................................R.........##############.0....................###...................................................................................................1.......................########........................................................................................
...................................C.L.....0......................################...................................................C.L.......2.........................C.L..............................####......................PP.........................................3.......#..........................................##
..S......C.L..........4.....####################................##################..............................................##################................##############.0........................####......................PP..........C.L..........................####.................................................##
################################################................##################..............................................##################................################.....................................C..#############################.0....................####.................................................##
################################################................##################..........########..........................####################................################................................#######################################.........................................................................##
################################################................##################..........########..........................####################................################................................#######################################...........................................5...............................
################################################................##################..........########..........................####################................################..........########............#########################################..........................................###..............................
################################################................##################..........########..........................####################................################..........########............#########################################..........########......................................................X..
################################################................##################..........########..........................####################................################..........########............#########################################..........########.............................................############
################################################................##################..........########..........................####################................################..........########............#########################################..........########.............................................############
################################################................##################..........########..........................####################................################..........########............#########################################..........########.........########..........................##############
################################################................##################..........########..........................####################................################..........########............#########################################..........########.........########..........................##############
################################################................##################..........########..........................####################................################..........########............#########################################..........########.........########..........................##############
################################################................##################..........########..........................####################................################..........########............#########################################..........########.........########..........................##############
################################################................##################..........########..........................####################................################..........########............#########################################..........########.........########..........................##############
################################################~~~~~~~~~~~~~~~~##################~~~~~~~~~~########~~~~~~~~~~~~~~~~~~~~~~~~~~####################~~~~~~~~~~~~~~~~################~~~~~~~~~~########~~~~~~~~~~~~#########################################~~~~~~~~~~########~~~~~~~~~########~~~~~~~~~~~~~~~~~~~~~~~~~~##############
################################################~~~~~~~~~~~~~~~~##################~~~~~~~~~~########~~~~~~~~~~~~~~~~~~~~~~~~~~####################~~~~~~~~~~~~~~~~################~~~~~~~~~~########~~~~~~~~~~~~#########################################~~~~~~~~~~########~~~~~~~~~########~~~~~~~~~~~~~~~~~~~~~~~~~~##############
`,`id: 0
name: Sleepwalkers
par: 0
seed: 1
@0 = D face=right hear=2 patrol=2 walk=1
@1 = D face=left hear=5 sight=12 sleep=1
@2 = D face=right hear=4 patrol=1 walk=1
@3 = D face=right hear=3 patrol=2 walk=1
---
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
.............................................................................................................................................................................................................
...........................................................................................................................................................................................................##
...........................................................................................................................................................................................................##
...........................................................................................................................................................................................................##
................................................................................................................................................................................###########................##
................................................................................................................................................................................###########..................
.............................................................................................................................................................................................................
......................................................................................................................................................#........N.........C...........0...1................X..
..............................................................................................................................................................####################.......####################
##............................................................................................................................................................####################.......####################
##..............................................................................................................R.........................##########.....U....####################.......####################
##........................................................................................................................................##########..........####################.......####################
##......................................#################.............R...#################...................................................................####################.......####################
.......................2................#################.................#################........................................C.............3............####################.......####################
......................................................................................................=====.............######################................####################.......####################
..S......C.............R.........C............3....................C..............3..................C..........3.......######################................####################.......####################
######################....##################.............#####################...............########################...######################................####################.......####################
######################....##################.............#####################...............########################...######################................####################.......####################
######################....##################.............#####################...............########################...######################................####################.......####################
######################....##################.............#####################...............########################...######################................####################.......####################
######################~~~~##################~~~~~~~~~~~~~#####################~~~~~~~~~~~~~~~########################~~~######################~~~~~~~~~~~~~~~~####################~~~~~~~####################
######################~~~~##################~~~~~~~~~~~~~#####################~~~~~~~~~~~~~~~########################~~~######################~~~~~~~~~~~~~~~~####################~~~~~~~####################
`,`id: 0
name: A Bone to Pick
par: 0
seed: 1
@0 = I face=left float=1 patrol=0 range=6
@1 = I face=right float=1 patrol=0
@2 = D face=left patrol=0 sight=2.5
@3 = D face=left hear=3 patrol=1 walk=1
@4 = D face=left patrol=0 sight=9
@5 = W launch=7 low=right w=10
@6 = I face=right float=1 patrol=0 range=12 whistle=14
@7 = D face=left hear=4 sight=2.5 sleep=1
@8 = I face=left float=1 patrol=0
@9 = D face=left patrol=0 sight=19
---
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
........................................................................................................................................................................................................................................................................................................................................................
.................................................................................................................................................................................................................................#..................................#............##.....................................................................
.................................................................................................................................................................................................................................................................................##.....................................................................
...................................................................................................................................................................................................................B.............................................................##.....................................................................
.......................................................................................................................................................................................................................................................................U.........##.....................................................................
.....................................................................................................................................................................................................................................................................R...........##.....................................................................
.................................................................................................................................................................................................................................................................................##.....................................................................
........................................................................................................................................................................................................................................0..................C.....................##.....................................................................
.......................................................................................................................................................................................................C####....##########..........................############.................##.....................................................................
.....................................................................................................................................................................................======.....############....##########..........................############.................##.....................................................................
..........................................................................................................................................................######................................############....##########..........................############.................##.....................................................................
..........................................................................................................................................................######................................############....##########..........................############......................................................................................##
................................................................................................................................................................................................############....##########..........................############......................................................................................##
......................................................................................1..................................1......................................................................############....##########..........................############......................................................................................##
.................................................................................................................C..G......................................2.................C...............3..############....##########..........................############......................................................................................##
.......................................................R.................CL....4.########..............######################..............########........###########################5.........############....##########..........................############......................................6.................................................
##.....................................................##################################..............######################..............########........###########################..........############....##########..........................############.............N.............C..L.........................................................
##......................................................................#################..............######################..............########........###########################..........############....##########..........................############............####...##########################.7......................................X..
##......................................................8...............#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
##.....................................R................................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
.....................................................##.................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
....................................................H##.................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
..S......C........................1.......9........CH##.................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
##############################............#############.................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
##############################............#############.................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
##############################............#############.................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
##############################............#############.................#################..............######################..............########........###########################..........############....##########..........................############............####...############################.........................################
##############################~~~~~~~~~~~~#############~~~~~~~~~~~~~~~~~#################~~~~~~~~~~~~~~######################~~~~~~~~~~~~~~########~~~~~~~~###########################~~~~~~~~~~############~~~~##########~~~~~~~~~~~~~~~~~~~~~~~~~~############~~~~~~~~~~~~####~~~############################~~~~~~~~~~~~~~~~~~~~~~~~~################
##############################~~~~~~~~~~~~#############~~~~~~~~~~~~~~~~~#################~~~~~~~~~~~~~~######################~~~~~~~~~~~~~~########~~~~~~~~###########################~~~~~~~~~~############~~~~##########~~~~~~~~~~~~~~~~~~~~~~~~~~############~~~~~~~~~~~~####~~~############################~~~~~~~~~~~~~~~~~~~~~~~~~################
`],start:0,continuous:!0},Zw=E,Qw=Xw?Xw.rooms.map((e,t)=>t+1):[...Yw.keys()].sort((e,t)=>e-t);function $w(){return Xw?Xw.start+1:Qw[0]??-1}var eT=document.getElementById(`game`),tT=new xh,nT=new gh(eT,(e,t)=>tT.setViewport(e,t)),rT=new Mr;nT.scene.add(rT);var iT=new jh(rT),aT=new jh(nT.scene,6),oT=Nu(),sT=!1,cT=new Kw({onFirstInput:()=>oT.unlock()});cT.attach();var lT={...Oh,heightTiles:.8,life:1.6,pop:!1},uT={...Oh,heightTiles:1.1,life:1.2},dT={...Oh,heightTiles:.65,life:1.2,pop:!1},fT=new jh(nT.scene,1);function pT(e){fT.show(e,0,-4.6,lT)}var mT=null,hT=null,gT=-1,_T=null,vT=0,yT=0,bT=0,xT=!1;function ST(e){Xw&&!Yw.has(e)&&Xw.rooms[e-1]&&Yw.set(e,Ne(Xw.rooms[e-1]));let n=Yw.get(e);if(!n)return;hT?.dispose(),iT.hideAll(),mT=Yf(n,Zw,uh,void 0),gT=e,bT=0,xT=!1,vT=mT.nextSeq,yT=0,hT=new Fw(rT,mT,tT,iT),hT.applyBounds(),hT.snap(mT),aT.hideAll();let r=Xw?{title:n.name,group:`ROOM `+e+` / `+Qw.length}:t(e,n.name);aT.show(r.title,0,5.75,uT),aT.show(r.group,0,5,dT),_T=null}function CT(){mT&&hT&&(ep(mT),bT=0,xT=!1,Xw&&aT.hideAll(),vT=mT.nextSeq,_T&&=null,yT=0,hT.snap(mT))}function wT(){mT&&(!Xw||_T||mT.checkpoint<0||mT.status!==x.PLAYING?CT():xT=!0)}function TT(e){let t=Qw.indexOf(gT),n=Qw[Math.min(Math.max(t+e,0),Qw.length-1)];n!==void 0&&n!==gT&&ST(n)}function ET(){for(let e=cT.pollCommand();e!==0;e=cT.pollCommand())if(e===Hw.Restart)wT();else if(e===Hw.RestartRoom)CT();else if(e===Hw.Mute)sT=!sT,oT.setMuted(sT),pT(sT?`MUTED`:`SOUND ON`);else if(e===Hw.LevelPrev)TT(-1);else if(e===Hw.LevelNext)TT(1);else continue}var DT={volume:1,pan:0,rate:1};function OT(e,t,n,r=0){let i=ju(e);if(!i)return;let a=e===b.STEP&&r===1;DT.pan=Math.max(-1,Math.min(1,(n-tT.centerX)/Math.max(tT.halfWidth,1))),DT.volume=a?.12:e===b.STEP?.5:t>0?.7:1,DT.rate=a?1.5:t>0&&e===b.NOTICE?.8:1,oT.play(i,DT)}function kT(e,t){hT?.onEvent(e,t),OT(t.type,t.actor,t.x,t.a)}function AT(e){for(e.nextSeq-vT>256&&(vT=e.nextSeq-256);vT<e.nextSeq;vT++)kT(e,e.events[vT&255])}var jT=-1,MT=0,NT=3.4,PT={x:0,supportY:0,zoom:1};function FT(e,t,r){let i=e.creatures[0],a=i.px+(i.x-i.px)*t,o=i.py+(i.y-i.py)*t,s=i.mode===l.GROUND||i.mode===l.LADDER;(s||i.mode===l.DEAD)&&(MT=o);let c=i.mode===l.AIR&&o>MT+NT,u=i.carriedBy!==-1,d=u||i.ghostClimb||i.mountId!==-1;u&&(MT=o);let f=s||c||d?o:i.mode===l.UNAWARE?i.beliefY:NaN,p=i.mode===l.DEAD?0:u||i.mountId!==-1?(i.x-i.px)/n:i.vx,m=a,h=1,g=VC(e,tT.runFraming);g&&(GC(tT,a,o,i.h,g,PT),m=PT.x,h=PT.zoom,f=PT.supportY),tT.setZoomOut(h),tT.setLookOverride(tT.runFraming===1&&m===a?LC(e):NaN),tT.update(r,m,o,m===a?p:0,m===a?p>.5?1:p<-.5?-1:i.facing:a<m?-1:1,f,i.mode===l.UNAWARE&&i.grounded,d)}function IT(e){let t=jT<0?1e3*n:e-jT;jT=e;let r=Math.min(t/1e3,Jw)*1;ET(),Xw&&mT?.status===x.COMPLETE&&!qw.paused&&bT<1.25&&(bT+=r,bT>=1.25&&(Xw.continuous&&gT<Qw.length?TT(1):aT.show(`WORLD COMPLETE!`,0,1.5,{...Oh,life:1/0})));let i=mT;if(i&&hT){if(!qw.paused&&i.status===x.PLAYING)for(yT+=r;yT>=n;){let e=cT.sample()|(xT?64:0);xT=!1,tp(i,e),yT-=n}else cT.sample();if(mT===i){AT(i);let e=i.status===x.PLAYING?yT/n:1;hT.update(i,e,r),FT(i,e,r)}}let a=tT.halfHeight*2/tT.tuning.viewTiles;iT.update(r,tT.centerX,tT.centerY,a),aT.update(r,tT.centerX,tT.centerY,a),fT.update(r,tT.centerX,tT.centerY,a),nT.render(tT.camera)}var LT=$w();LT>=0?ST(LT):aT.show(`NO LEVELS`,0,0,{...Oh,life:1/0}),nT.renderer.setAnimationLoop(IT);