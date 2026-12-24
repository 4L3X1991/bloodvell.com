/* BLOODVELL – das Bloody Valley auf dem Startbildschirm.
   Eigene kleine WebGL-Szene ohne Bibliothek: niedrige Auflösung, wackelnde
   Eckpunkte und grobe Farbstufen wie bei Spielen der 90er.
   Läuft nur, solange der Startbildschirm sichtbar ist. Ohne WebGL bleibt
   der gemalte Hintergrund aus site.css stehen. */
(() => {
  const cv = document.getElementById('valley');
  if (!cv) return;
  const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COMMON = `#version 300 es
  precision highp float;
  uniform vec2 uRes; uniform float uT; uniform float uHor;`;
  const OUT = `
  out vec4 o;
  float bayer(vec2 p){ ivec2 i=ivec2(p)&3; int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return float(m[i.y*4+i.x])/16.-.47; }
  void put(vec3 c){ c+=bayer(gl_FragCoord.xy)/22.; o=vec4(floor(clamp(c,0.,1.)*22.+.5)/22.,1.); }`;

  const skyV = `#version 300 es
  void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,.999,1.); }`;
  const skyF = COMMON + OUT + `
  float h(float n){ return fract(sin(n*91.7)*43758.5); }
  float box(vec2 p, vec2 c, vec2 s){ vec2 d=abs(p-c)-s; return step(max(d.x,d.y),0.); }
  float roof(vec2 p, vec2 c, float w, float t){ float y=(p.y-c.y)/t; return step(0.,y)*step(y,1.)*step(abs(p.x-c.x),w*(1.-y)); }
  float ridge(float x, float s, float a){ float i=floor(x*s), f=fract(x*s); return mix(h(i),h(i+1.),f)*a; }
  void main(){
    float asp=uRes.x/uRes.y; vec2 p=gl_FragCoord.xy/uRes; p.x=(p.x-.5)*asp; p.y-=uHor;
    vec3 c=mix(vec3(.50,.05,.07),vec3(.05,.0,.02),smoothstep(0.,.52,p.y));
    float r=min(.195,.36*asp); vec2 m=p-vec2(0.,r*.80);
    float d=length(m);
    c+=vec3(.75,.12,.08)*exp(-max(d-r,0.)*7.)*.62;
    // Sterne
    vec2 g=floor(gl_FragCoord.xy/2.); float st=h(g.x+g.y*157.);
    c+=step(.9975,st)*smoothstep(.2,.5,p.y)*(.35+.35*sin(uT*2.+st*900.));
    // Blutmond mit Kratern
    if(d<r){ float cr=smoothstep(.26,.22,length(m/r-vec2(-.35,.42)))+smoothstep(.17,.13,length(m/r-vec2(.42,.55)))+smoothstep(.13,.09,length(m/r-vec2(.05,.72)));
      c=mix(vec3(1.,.36,.20),vec3(.84,.10,.10),smoothstep(-.7,.9,-m.y/r+.25*m.x/r)); c*=1.-.20*cr; c*=1.-.25*smoothstep(.8,1.,d/r); }
    // Wolkenbänder
    float w=sin(p.x*9.+uT*.10)+sin(p.x*23.-uT*.06)*.5; 
    c=mix(c,vec3(.16,.01,.03),.62*smoothstep(.013,.0,abs(p.y-r*1.15-w*.009)-.006)*smoothstep(.0,.25,.5-abs(p.x+.1)));
    c=mix(c,vec3(.16,.01,.03),.55*smoothstep(.010,.0,abs(p.y-r*.72-w*.007)-.004)*smoothstep(.0,.3,.42-abs(p.x-.12)));
    // Bergketten
    float hz=.02+ridge(p.x+3.,9.,.075)+smoothstep(.06,.7,abs(p.x))*.22;
    if(p.y<hz) c=mix(vec3(.30,.03,.05),vec3(.20,.01,.03),step(.5,fract(p.x*9.)));
    // Dungeon-Burg vor dem Mond
    vec2 k=p/r; float b=0.;
    b=max(b,box(k,vec2(0.,.30),vec2(.34,.30)));
    b=max(b,box(k,vec2(0.,.62),vec2(.12,.42))); b=max(b,roof(k,vec2(0.,1.03),.17,.42));
    b=max(b,box(k,vec2(-.34,.42),vec2(.085,.42))); b=max(b,roof(k,vec2(-.34,.83),.13,.30));
    b=max(b,box(k,vec2(.36,.36),vec2(.10,.36))); b=max(b,roof(k,vec2(.36,.71),.145,.34));
    b=max(b,box(k,vec2(-.58,.18),vec2(.055,.26))); b=max(b,roof(k,vec2(-.58,.43),.085,.20));
    b=max(b,box(k,vec2(.62,.14),vec2(.05,.24))); b=max(b,roof(k,vec2(.62,.37),.08,.18));
    b=max(b,box(k,vec2(.0,.12),vec2(.62,.14)));
    b=max(b,step(k.y,.10+.16*smoothstep(1.35,.2,abs(k.x))));
    if(b>.5){ c=vec3(.055,.004,.018);
      float win=box(k,vec2(0.,.80),vec2(.028,.06))+box(k,vec2(-.34,.62),vec2(.022,.045))+box(k,vec2(.36,.52),vec2(.024,.05))+box(k,vec2(-.14,.42),vec2(.02,.04))+box(k,vec2(.16,.42),vec2(.02,.04));
      c+=win*vec3(1.,.62,.22)*(.8+.2*sin(uT*7.+k.x*30.)); }
    put(c); }`;

  const terV = COMMON + `
  layout(location=0) in vec2 a; out vec3 vP; out float vR; out float vF;
  float h(vec2 n){ return fract(sin(dot(n,vec2(127.1,311.7)))*43758.5453); }
  void main(){
    float cell=1.15, row=floor(uT*1.1/cell);
    float zr=a.y+row; float z=a.y*cell-fract(uT*1.1/cell)*cell+.55;
    float bend=sin(zr*.17)*.75*smoothstep(3.,14.,a.y);
    float ax=abs(a.x); float n=h(vec2(a.x,zr));
    float x=a.x*1.05+(h(vec2(zr,a.x+9.))-.5)*.65*step(1.5,ax);
    float y=ax<1.5?0.:pow(ax-1.,1.28)*.42+n*(.35+ax*.20)-.1;
    vP=vec3(x+bend,y,z); vR=ax<1.5?1.:0.;
    float asp=uRes.x/uRes.y, f=1.05;
    vec4 q=vec4(vP.x*f/asp*2.,(y-1.15)*f*2.+(uHor*2.-1.)*z,0.,z);
    // Eckpunkte rasten auf groben Punkten ein: das typische Wackeln
    vec2 s=q.xy/q.w; vec2 gr=uRes*.5; s=floor(s*gr+.5)/gr; q.xy=s*q.w; q.z=(z/40.*2.-1.)*q.w;
    vF=clamp((z-3.)/24.,0.,1.); gl_Position=q; }`;
  const terF = COMMON + OUT + `
  in vec3 vP; in float vR; in float vF;
  void main(){
    vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(n.y<0.) n=-n;
    vec3 c;
    if(vR>.985){ float rip=step(.80,fract(vP.z*1.1+uT*1.5+sin(vP.x*3.+vP.z)*.35));
      float gl=smoothstep(1.2,.0,abs(vP.x)); c=mix(vec3(.42,.02,.04),vec3(.95,.20,.12),gl*(.42+.4*vF)+rip*.24); }
    else { float l=clamp(dot(n,normalize(vec3(0.,.42,.9))),0.,1.); float side=clamp(1.-abs(n.y),0.,1.);
      c=mix(vec3(.075,.015,.035),vec3(.46,.07,.08),l*.8+side*.12)*(.62+.5*vR); }
    c=mix(c,vec3(.36,.03,.055),vF*vF*.92); put(c); }`;

  const prog = (v, f) => { const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(p, sh); }
    gl.linkProgram(p); return { p, res: gl.getUniformLocation(p, 'uRes'), t: gl.getUniformLocation(p, 'uT'), hor: gl.getUniformLocation(p, 'uHor') }; };
  let sky, ter;
  try { sky = prog(skyV, skyF); ter = prog(terV, terF); } catch (e) { console.warn('Tal-Szene aus:', e.message); return; }

  const X = 11, Z = 26, v = [];
  for (let z = 0; z < Z; z++) for (let x = -X; x < X; x++) v.push(x, z, x + 1, z, x, z + 1, x + 1, z, x + 1, z + 1, x, z + 1);
  const empty = gl.createVertexArray(), vao = gl.createVertexArray();
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const size = () => { const h = Math.max(260, Math.min(380, Math.round(cv.clientHeight / 2.4))); cv.height = h; cv.width = Math.max(1, Math.round(h * cv.clientWidth / cv.clientHeight)); };
  const draw = (t) => {
    gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.DEPTH_BUFFER_BIT);
    for (const [s, a, n] of [[sky, empty, 3], [ter, vao, v.length / 2]]) {
      gl.useProgram(s.p); gl.bindVertexArray(a); gl.uniform2f(s.res, cv.width, cv.height); gl.uniform1f(s.t, t); gl.uniform1f(s.hor, .335);
      if (s === ter) gl.enable(gl.DEPTH_TEST); else gl.disable(gl.DEPTH_TEST);
      gl.drawArrays(gl.TRIANGLES, 0, n);
    }
  };
  let raf = 0, last = 0, on = true;
  const loop = (ms) => { raf = requestAnimationFrame(loop); if (ms - last < 31) return; last = ms; draw(ms / 1000 % 3600); };
  const run = () => { cancelAnimationFrame(raf); raf = 0; if (!calm && on && !document.hidden) raf = requestAnimationFrame(loop); };
  size(); draw(4); cv.classList.add('is-on');
  new ResizeObserver(() => { size(); draw(calm ? 4 : performance.now() / 1000); }).observe(cv);
  new IntersectionObserver((e) => { on = e[0].isIntersecting; run(); }).observe(cv);
  document.addEventListener('visibilitychange', run);
  cv.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); cv.classList.remove('is-on'); });
  run();
})();
