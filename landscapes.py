# Generate original vector diagrams for the portfolio
from math import sin,cos
import random
random.seed(7)
r=random.randint
def start(w,h,a,b):
 global parts
 parts=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient><filter id="light" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="100%" height="100%" fill="url(#sky)"/>']
def add(s):parts.append(s)
def finish(n):open('public/'+n+'.svg','w').write(''.join(parts)+'</svg>')
def path(d,c,s="none",w=1,o=1):add(f'<path d="{d}" fill="{c}" stroke="{s}" stroke-width="{w}" opacity="{o}"/>')
def dot(x,y,r,c,o=1):add(f'<circle cx="{int(x)}" cy="{int(y)}" r="{r}" fill="{c}" opacity="{o}"/>')
start(1000,660,'#060b1e','#101d37')
for i in range(-1000,1500,36):path(f'M{i} 0l1320 660M{i} 0l-1320 660','none','#395584',.6,.35)
def block(x,y,w,h,c,lit=True):
 add(f'<g transform="translate({x} {y})">')
 path(f'M{-w} 0L0 {w/2}L{w} 0v{-h}L0 {w/2-h}L{-w} {-h}Z','#142c51',c,1,.92)
 path(f'M0 {w/2}L{w} 0v{-h}L0 {w/2-h}Z','#030f25')
 path(f'M{-w} {-h}l{w} {-w/2}l{w} {w/2}l{-w} {w/2}Z','#183358',c)
 if lit:
  for i in range(5,h-3,7):
   path(f'M{-w+3} {-i}l{w-3} {w/2-1.5}l{w-3} {-w/2+1.5}','none',c,2 if i%3 else 3,random.choice([.2,.5,.85]))
  path(f'M0 {w/2}v{-h}','none',c,1.4)
 add('</g>')
for i in range(66):
 x,y=r(0,1000),r(0,660)
 if abs(x-500)+abs(y-330)*2>635:block(x,y,r(10,25),r(18,110),'#31547c',False)
for d in ['M30 324L510 564L960 339M80 286L535 59L970 276M206 441L778 155M264 133L824 413M160 364L694 631','M0 410L780 20M290 660L1000 305M10 190L920 645']:
 for c,w in [('#396c96',16),('#050a1c',14),('#146c96',2)]:path(d,'none',c,w)
towns=[(500,300,113,'#ff4b67'),(240,205,71,'#55ffb1'),(740,198,68,'#ceb1ff'),(500,515,44,'#ffbd58'),(780,396,55,'#36d9ff'),(190,396,61,'#ff4971'),(490,92,49,'#45baff'),(110,290,42,'#ff9f50'),(900,290,44,'#c19dff'),(310,528,39,'#5bffbc'),(700,528,39,'#b68aff')]
for i,(x,y,h,c) in sorted(enumerate(towns),key=lambda q:q[1][1]):
 y+=64
 block(x,y,79 if not i else 65,10,c,False)
 if i==4:
  for j in range(5):add(f'<ellipse cx="{x}" cy="{y-14-j*13}" rx="39" ry="16" stroke="{c}" stroke-width="3" fill="#112844"/>')
 elif i==10:
  path(f'M{x} {y-96}l40 30 -10 38 -60 0 -10 -38z','none',c,2)
  for j in range(8):dot(x+r(-28,28),y-r(23,80),3,c)
 elif i in [1,3,7,8]:
  for k in [-1,1]:block(x+k*22,y-12,19,h-(15 if k==1 else 0),c)
  path(f'M{x-22} {y-30}h44','none',c,4)
 else:
  block(x,y-12,41 if not i else 34,h,c)
  block(x,y-h-14,24,14,c)
  path(f'M{x} {y-h-29}v-24','none',c,2)
  dot(x,y-h-54,4,c)
finish('city')
start(1000,320,'#68426e','#ffbc6d')
for i in range(45):add(f'<ellipse cx="{r(0,1000)}" cy="{r(0,125)}" rx="{r(12,100)}" ry="{r(1,4)}" fill="#ffd192" opacity=".17"/>')
for i in [110,80,55]:dot(803,109,i,'#ffd67d',.16)
dot(803,109,43,'#ffedb0')
for i,c in enumerate(['#ac6973','#86596c','#524762','#294453','#173037']):
 d='M0 320'
 for x in range(0,1010,10):d+=f'L{x} {int(106+i*33+30*sin(i+x*.014)+15*sin(x*.027+i*.2)+r(-5,5))}'
 path(d+'V320Z',c)
for i in range(120):
 x=r(0,1000);y=r(200,255);h=r(14,55)
 if x<260 or x>780:path(f'M{x} {y}l9 0 -5 -{h}Z','#172d35')
path('M0 225H1000V320H0Z','#11222b')
for x in range(10,1000,100):path(f'M{x} 320v-40a40 40 0 0 1 80 0v40Z','#38555a')
path('M0 225H1000','none','#ffcf8e',4)
for x in [0,953]:path(f'M{x} 226v-50q19-67 50 0v50Z','#222237','#60596b',7)
finish('rail')
start(680,540,'#090a23','#201440')
for i in range(180):dot(r(0,680),r(0,540),random.choice([1,1,2]),'#d1dfff',.45)
def branch(x,y,angle,length,level):
 X,Y=int(x+cos(angle)*length),int(y+sin(angle)*length)
 c='#61ebff' if level>3 else '#bc8cff'
 path(f'M{x} {y}Q{x} {int((y+Y)/2)} {X} {Y}','none',c,max(.85,level*1.25),.8)
 dot(X,Y,level+1,c,.77)
 if level:
  for side in [-1,1]:branch(X,Y,angle+side*random.uniform(.25,.78),length*.73,level-1)
 else:dot(X,Y,6,c,.12)
for a in [-2.54,-1.94,-1.55,-1.19,-.6]:branch(340,344,a,91,5)
for j in range(-4,5):
 path(f'M{340+j*2} 344Q{310+j*7} 391 340 423Q{340+j*26} 450 {340+j*71} 489','none','#7fdaff',2,.7)
 dot(340+j*71,489,4,'#79e7fa')
finish('tree')
