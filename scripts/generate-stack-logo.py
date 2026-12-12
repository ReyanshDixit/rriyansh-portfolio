"""Generate the vector motion badge and resting mark from the supplied stacked R geometry."""
from math import pi, sin
from pathlib import Path

colors = ['#F6C350', '#F45D3A', '#2563EB', '#7C3AED', '#F89EC2', '#FFFFFF']
ink = '#0A1612'
shape = ('M0 0H124C164 0 184 22 184 56C184 82 169 100 144 107L192 200H132'
         'L90 114H56V200H0Z M56 38V76H106C122 76 130 68 130 57S122 38 106 38Z')
def bezier(c, n=18):
    return [tuple(sum(w * q[i] for w, q in zip(((1-t)**3,3*(1-t)**2*t,3*(1-t)*t*t,t**3), c))
                  for i in (0,1)) for t in (j/n for j in range(1,n+1))]
raw = [(0,0),(0,200),(56,200),(56,114),(90,114),(132,200),(192,200),(144,107)]
raw += bezier([(144,107),(169,100),(184,82),(184,56)]) + bezier([(184,56),(184,22),(164,0),(124,0)])
vertices = [(252+.78*(x-y), 212+.35*(x+y)) for x,y in raw]
edges = sorted([(a,b) for a,b in zip(vertices, vertices[1:]+vertices[:1]) if b[1]-a[1]>.05],
               key=lambda edge: sum(v[1] for v in edge))

def ease(t): return 4*t**3 if t < .5 else 1-(-2*t+2)**3/2
def state(t):
    if .10 <= t < .23:
        p=ease((t-.10)/.13); return 22*p, 28-22*p, 0, 0
    if .23 <= t < .37:
        q=(t-.23)/.14-1; p=1+2.70158*q**3+1.70158*q**2
        return 22-30*p, 6+30*p, 15.5*p, -1.8*sin(p*pi)
    if .37 <= t < .64:
        f=sin((t-.37)/.27*pi)*2.5; return -8-f, 36+f, 15.5+f*.2, 0
    if .64 <= t < .74:
        q=(t-.64)/.10; p=0 if q==0 else 2**(10*q-10)
        return -8+20*p, 36-20*p, 15.5*(1-p), 0
    if .74 <= t < .85:
        p=(t-.74)/.11; return 12-12*p,16+12*p,2.6*sin(p*pi),0
    return 0,28,0,0

def point(pos, offset): return f'{pos[0]:.2f} {pos[1]+offset:.2f}'

def geometry(top, h):
    walls=[[],[]]; lines=[]
    for a,b in edges:
        walls[b[0]>=a[0]].append(f'M{point(a,top)}L{point(b,top)}L{point(b,top+h)}L{point(a,top+h)}Z')
        lines.append(f'M{point(a,top+h)}L{point(b,top+h)}')
    for a in vertices[:8]: lines.append(f'M{point(a,top)}L{point(a,top+h)}')
    return [''.join(seq) for seq in (*walls,lines)]

gradient = '''<defs><linearGradient id="emerald" x2="1" y2="1" gradientUnits="objectBoundingBox">
<stop stop-color="#13A66B"/><stop offset=".48" stop-color="#067A4B"/><stop offset="1" stop-color="#034A35"/>
</linearGradient></defs>'''
# Use the same square view for framing the entire spring at every size.
view = '64 65 376 376'
bg = '<rect x="64" y="65" width="376" height="376" fill="url(#emerald)"/>'

def draw(top,h,spread,tilt):
    paths=[]
    for d,fill in zip(geometry(top,h),('#035634','#04633C',ink)):
        line=fill==ink
        paths.append(f'<path d="{d}" fill="{ "none" if line else fill}" stroke="{fill}" stroke-width="{2.1 if line else .75}" stroke-linecap="round" stroke-linejoin="round"/>')
    for i,color in enumerate(colors):
        if i<5 and spread<=.2: continue
        paths.append(f'<g transform="translate(0 {top-i*spread:.3f}) rotate({tilt*i/5:.3f} 252 212)"><path d="{shape}" transform="matrix(.78 .35 -.78 .35 252 212)" fill="{color}" fill-rule="evenodd" stroke="{ink}" stroke-width="2.4" stroke-linejoin="round"/></g>')
    return ''.join(paths)

def svg(content, vb=view, width=376):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{width}" viewBox="{vb}">{content}</svg>'

def badge_motion():
    # Rounded image masking occurs in the consuming component. SVG timers need no JS or DOM churn.
    times=sorted({0,.10,.23,.37,.64,.7399,.74,.85,1,*[i/60 for i in range(1,60) if .10<i/60<.85]})
    offsets=';'.join(f'{t:.6f}' for t in times)
    all_states=[state(t) for t in times]
    geometries=list(zip(*(geometry(*s[:2]) for s in all_states)))
    def anim(name,values):
        return f'<animate attributeName="{name}" dur="3.45s" keyTimes="{offsets}" values="{";".join(values)}" repeatCount="indefinite"/>'
    out=[]
    for vals,fill in zip(geometries,('#035634','#04633C',ink)):
        line=fill==ink
        out.append(f'<path d="{vals[0]}" fill="{ "none" if line else fill}" stroke="{fill}" stroke-width="{2.1 if line else .75}" stroke-linecap="round" stroke-linejoin="round">{anim("d",vals)}</path>')
    for i,color in enumerate(colors):
        ys=[f'0 {top-i*spread:.3f}' for top,_,spread,_ in all_states]
        angles=[f'{tilt*i/5:.3f} 252 212' for *_,tilt in all_states]
        def tr(type,vals): return f'<animateTransform attributeName="transform" type="{type}" dur="3.45s" keyTimes="{offsets}" values="{";".join(vals)}" repeatCount="indefinite"/>'
        alpha=anim('opacity',[f'{min(1,max(0,spread-.2)):.3f}' for _,_,spread,_ in all_states]) if i<5 else ''
        out.append(f'<g opacity="{0 if i<5 else 1}">{alpha}{tr("translate",ys)}<g>{tr("rotate",angles)}<path d="{shape}" transform="matrix(.78 .35 -.78 .35 252 212)" fill="{color}" fill-rule="evenodd" stroke="{ink}" stroke-width="2.4" stroke-linejoin="round"/></g></g>')
    return svg(gradient+bg+''.join(out))

if __name__ == '__main__':
    Path('public/assets/stacked-r.svg').write_text(badge_motion()+'\n')
    Path('public/favicon.svg').write_text(svg(gradient+'<rect x="64" y="65" width="376" height="376" rx="72" fill="url(#emerald)"/>'+ '<g transform="translate(-22 -70) scale(1.09)">'+draw(*state(0))+'</g>')+'\n')
