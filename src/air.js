// Soft mist and light that move over a still painting. The painting stays a sharp picture, only the air is drawn here.
const F = `precision mediump float;uniform vec2 r;uniform float t,on;uniform vec4 sun;uniform vec3 mist;uniform vec2 band;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){vec2 u=gl_FragCoord.xy/r;float as=r.x/r.y;vec2 q=vec2(u.x*as,u.y);
 float m=f(q*vec2(1.7,3.4)+vec2(t*.035,sin(t*.05)*.3)+f(q*2.+t*.02)*.9);m=smoothstep(.46,.86,m)*exp(-pow((u.y-band.x)/band.y,2.));
 vec2 d=vec2((u.x-sun.x)*as,sun.y-u.y);float an=d.x/max(d.y,.02);float ray=(.55+.45*n(vec2(an*9.+t*.05,t*.07)))*(.6+.4*n(vec2(an*23.-t*.09,2.)))*smoothstep(sun.z,0.,abs(an))*smoothstep(-.02,.12,d.y)*exp(-d.y*sun.w);
 gl_FragColor=vec4((mist*m*.55+vec3(1.,.86,.55)*ray*.42)*on,1.);}`;
export function air(c, { sun = [.5, 1.1, .3, .8], mist = [.7, .82, .9], band = [.45, .16] } = {}) {
  const g = c.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!g) return null;
  const mk = (k, s) => { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); return o; }, p = g.createProgram(); g.attachShader(p, mk(g.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")); g.attachShader(p, mk(g.FRAGMENT_SHADER, F)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return null;
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const U = (k) => g.getUniformLocation(p, k), T = U("t"), O = U("on"); g.uniform4fv(U("sun"), sun); g.uniform3fv(U("mist"), mist); g.uniform2fv(U("band"), band);
  let on = 0, seen = true, last = 0; const size = () => { const b = c.getBoundingClientRect(), s = 360 / Math.max(b.width, 1); c.width = 360; c.height = Math.max(60, Math.round(b.height * s)); g.viewport(0, 0, c.width, c.height); g.uniform2f(U("r"), c.width, c.height); };
  size(); addEventListener("resize", size); new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(c);
  requestAnimationFrame(function run(ms) { requestAnimationFrame(run); if (!seen || ms - last < 32) return; last = ms; on += (1 - on) * .03; g.uniform1f(T, ms / 1000); g.uniform1f(O, on); g.drawArrays(g.TRIANGLES, 0, 3); });
}
export function dust(c, { n = 46, colour = "255,226,160", up = 1 } = {}) {
  const x = c.getContext("2d"); let W, H, seen = true; const size = () => { W = c.width = c.clientWidth; H = c.height = c.clientHeight; }; size(); addEventListener("resize", size); new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(c);
  const P = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.7, s: .2 + Math.random(), p: Math.random() * 6 })); let last = 0;
  requestAnimationFrame(function run(ms) { requestAnimationFrame(run); if (!seen || ms - last < 32) return; const d = Math.min(60, ms - last) / 1000; last = ms; x.clearRect(0, 0, W, H); for (const q of P) { q.y -= d * .012 * q.s * up; q.x += Math.sin(ms / 2600 + q.p) * d * .008; if (q.y < -.02) { q.y = 1.02; q.x = Math.random(); } x.fillStyle = `rgba(${colour},${.25 + .5 * Math.abs(Math.sin(ms / 1500 + q.p))})`; x.beginPath(); x.arc(q.x * W, q.y * H, q.r, 0, 7); x.fill(); } });
}
