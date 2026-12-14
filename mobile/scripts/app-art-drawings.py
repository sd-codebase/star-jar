P=dict(red=("#ff6b78","#ff9ca4","#e04656"),orange=("#ffab5e","#ffc995","#ef8a35"),yellow=("#ffd35c","#ffe596","#f5b82e"),green=("#5cc98d","#8fe0b2","#3aa86e"),teal=("#4cc9c4","#86e0dc","#2ea6a1"),blue=("#6aa8ff","#a3c9ff","#4683e0"),navy=("#4f6bd8","#7f95ea","#3a50b0"),purple=("#a98bfa","#c8b6fd","#8463e8"),pink=("#ff9ec4","#ffc2da","#f075a6"),brown=("#b07a4f","#cf9d73","#8a5a33"),tan=("#f3c99a","#fbe0c0","#dba574"),skin=("#f5c29a","#fcdcc0","#df9f72"),grey=("#c6cbd6","#e2e6ee","#a5abb8"),white=("#f7f8fb","#ffffff","#dde2ec"),black=("#4a4458","#6b6580","#2f2a3a"))
INK="#3a2e39"
F=lambda c:f'url(#k{c})'
def C(x,y,r,c): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{F(c)}"/>'
def O(x,y,rx,ry,c,rot=0): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{F(c)}" transform="rotate({rot} {x} {y})"/>'
def B(x,y,w,h,r,c,rot=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{F(c)}" transform="rotate({rot} {x+w/2} {y+h/2})"/>'
def D(d,c,extra=''): return f'<path d="{d}" fill="{F(c)}" {extra}/>'
def L(d,col=INK,w=4): return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def dot(x,y,r,col): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}"/>'
def eyes(x,y,g=22,s=1): return ''.join(f'<ellipse cx="{x+d}" cy="{y}" rx="{3.4*s}" ry="{4.4*s}" fill="{INK}"/>' for d in (-g/2,g/2))
def star(x,y,r,c='yellow'):
    import math
    p=[(x+(r if i%2==0 else r*.48)*math.sin(i*math.pi/5), y-(r if i%2==0 else r*.48)*math.cos(i*math.pi/5)) for i in range(10)]
    return D('M'+' L'.join(f'{a:.1f} {b:.1f}' for a,b in p)+'Z',c,f'stroke="{P[c][0]}" stroke-width="3" stroke-linejoin="round"')
def spark(x,y,r,c='yellow'): return D(f'M{x} {y-r}Q{x+r*.18} {y-r*.18} {x+r} {y}Q{x+r*.18} {y+r*.18} {x} {y+r}Q{x-r*.18} {y+r*.18} {x-r} {y}Q{x-r*.18} {y-r*.18} {x} {y-r}Z',c)
def heart(x,y,s,c): return D(f'M{x} {y+s}C{x-s*1.6} {y} {x-s} {y-s*1.3} {x} {y-s*.45}C{x+s} {y-s*1.3} {x+s*1.6} {y} {x} {y+s}Z',c)
def monkey(extra): return C(20,40,13,'brown')+C(80,40,13,'brown')+C(20,40,7,'tan')+C(80,40,7,'tan')+C(50,44,32,'brown')+O(50,56,23,20,'tan')+O(39,42,11,12,'tan')+O(61,42,11,12,'tan')+extra
def face(c,extra): return C(50,48,38,c)+extra
I={}
I['party']=D('M12 88L32 38L62 68Z','purple')+L('M24 58L42 78M31 42L57 69','#ffe596',5)+L('M52 36Q54 18 70 14',P['teal'][0],5)+L('M64 52Q76 40 88 46',P['pink'][0],5)+C(70,30,5,'red')+C(84,24,4,'blue')+B(78,58,9,9,2,'orange',20)+B(40,12,9,9,2,'yellow',-15)+spark(60,40,9)
I['medal']=D('M24 8H44L58 42L40 48Z','red')+D('M76 8H56L42 42L60 48Z','blue')+C(50,62,26,'yellow')+C(50,62,18,'orange')+star(50,62,12)
I['family']=O(24,74,16,15,'blue')+O(76,74,16,15,'pink')+C(24,44,15,'skin')+C(76,44,15,'skin')+D('M9 44a15 15 0 0 1 30 0q-15-10-30 0Z','brown')+D('M61 46a15 17 0 0 1 30 0q-15-12-30 0Z','black')+eyes(24,46,11,.65)+eyes(76,46,11,.65)+O(50,79,13,10,'yellow')+C(50,60,12,'skin')+D('M38 60a12 12 0 0 1 24 0q-12-8-24 0Z','brown')+eyes(50,62,9,.55)
I['clapper']=B(12,38,76,48,8,'black')+B(12,22,76,16,4,'black',-9)+''.join(f'<path d="M{x} 31l9-17h9l-9 17Z" fill="#fff" transform="rotate(-9 50 30) translate(0 3)"/>' for x in (18,38,58))+D('M42 50L64 62L42 74Z','yellow')
I['hide-eyes']=monkey(dot(45,58,2,INK)+dot(55,58,2,INK)+L('M44 67q6 4 12 0',w=3)+O(35,43,14,10,'brown',-25)+O(65,43,14,10,'brown',25)+L('M28 40l8 4M31 35l8 5M72 40l-8 4M69 35l-8 5',P['brown'][2],2.5))
I['not-listening']=monkey(eyes(50,43,22)+dot(45,58,2,INK)+dot(55,58,2,INK)+L('M43 68h14',w=3)+O(17,48,11,17,'brown',15)+O(83,48,11,17,'brown',-15))
I['sparkles']=spark(40,52,34)+spark(74,24,18,'orange')+spark(76,72,13,'purple')
I['party-face']=face('yellow',L('M29 46l9 4l-9 4M71 46l-9 4l9 4')+D('M38 64q12 16 24 0Z','black'))+D('M58 16L78 4L80 40Z','purple')+C(58,15,5,'red')+L('M20 70L8 80',P['teal'][0],6)+C(84,70,5,'pink')+C(16,26,4,'blue')
I['scroll']=B(22,16,56,66,4,'tan')+B(14,10,72,13,6,'brown')+B(14,75,72,13,6,'brown')+L('M32 36h36M32 48h36M32 60h24',P['brown'][2],4)
I['chat']=D('M20 14H80Q92 14 92 28V54Q92 68 80 68H46L24 86L28 68H20Q8 68 8 54V28Q8 14 20 14Z','blue')+''.join(dot(x,41,6,'#fff') for x in (30,50,70))
I['lunchbox']=B(30,12,40,24,10,'grey')+B(37,19,26,20,6,'white')+B(10,30,80,56,12,'teal')+B(10,30,80,16,8,'blue')+B(42,40,16,13,4,'yellow')+O(50,68,20,9,'white')
I['curry']=O(50,66,42,22,'white')+O(50,62,33,15,'grey')+D('M20 62Q22 34 42 36Q54 38 52 62Q36 72 20 62Z','white')+D('M50 60Q56 42 74 50Q86 58 76 68Q60 74 50 60Z','orange')+C(63,56,5,'red')+C(73,62,4,'green')+L('M34 26q-6-7 0-14M50 26q-6-7 0-14',P['grey'][2],3.5)
I['tools']=B(44,24,11,62,5,'brown',-40)+B(22,14,36,20,6,'grey',-40)+B(46,26,11,60,5,'orange',40)+D('M62 12a18 18 0 1 0 22 22L72 34L62 24Z','teal')
I['angel']=face('yellow',eyes(50,48,26)+L('M40 64q10 8 20 0'))+f'<ellipse cx="50" cy="10" rx="24" ry="6" fill="none" stroke="{P["orange"][0]}" stroke-width="5"/>'+O(10,62,8,15,'white',30)+O(90,62,8,15,'white',-30)
I['memo']=B(18,10,56,76,7,'white')+L('M29 28h34M29 42h34M29 56h20',P['blue'][0],5)+B(58,44,13,42,4,'yellow',38)+D('M52 80L48 92L60 88Z','tan')+B(70,38,13,10,3,'pink',38)
I['no-phone']=B(32,16,36,66,8,'black')+B(37,24,26,48,3,'blue')+f'<circle cx="50" cy="49" r="37" fill="none" stroke="{P["red"][0]}" stroke-width="8"/>'+L('M24 23L76 75',P['red'][0],8)
I['huffy']=face('orange',L('M28 36l14 7M72 36l-14 7')+eyes(50,52,24,.9)+L('M38 72q12-9 24 0'))+C(14,74,10,'white')+C(7,66,6,'white')+C(86,74,10,'white')+C(93,66,6,'white')
I['yelling']=face('red',L('M26 30l15 8M74 30l-15 8')+eyes(50,45,24,.9)+O(50,68,14,14,'black')+O(50,75,8,5,'pink'))+L('M9 70L4 80M14 82L11 92M91 70l5 10M86 82l3 10',P['orange'][0],4.5)
import math
pts=[(50+32*math.cos(i*math.pi/4),44+32*math.sin(i*math.pi/4)) for i in range(8)]
I['ferris-wheel']=D('M50 44L28 88H40L50 62L60 88H72Z','navy')+f'<circle cx="50" cy="44" r="32" fill="none" stroke="{P["purple"][0]}" stroke-width="5"/>'+''.join(L(f'M50 44L{x:.1f} {y:.1f}',P['grey'][2],2.5) for x,y in pts)+''.join(C(f'{x:.1f}',f'{y:.1f}',8,['red','yellow','teal','orange'][i%4]) for i,(x,y) in enumerate(pts))+C(50,44,7,'purple')
I['popcorn']=''.join(C(x,y,r,'yellow' if i%3==0 else 'white') for i,(x,y,r) in enumerate([(30,36,13),(50,24,15),(70,36,13),(40,38,12),(62,38,12),(22,44,9),(78,44,9),(50,42,12)]))+D('M18 46H82L72 88H28Z','red')+''.join(f'<path d="M{a} 46H{a+9}L{b+7} 88H{b}Z" fill="#fff"/>' for a,b in ((30,37),(61,56)))
I['coaster']=L('M8 78Q30 6 52 50T94 34',P['purple'][0],7)+L('M24 46V88M52 52V88M78 52V88',P['grey'][2],5)+B(24,18,34,20,8,'red',14)+C(34,16,7,'skin')+C(50,20,7,'skin')+C(32,39,5,'black')+C(50,44,5,'black')
I['wave']=B(33,44,38,40,16,'skin')+''.join(B(x,y,10,44,5,'skin',r) for x,y,r in ((30,18,-14),(42,10,-3),(54,12,8),(65,22,20)))+B(20,48,11,30,5,'skin',-48)+L('M14 26q-8 10-6 22M84 58q6 10 1 22',P['blue'][0],4.5)
I['bell-off']=D('M50 14Q74 16 74 46Q74 62 86 72H14Q26 62 26 46Q26 16 50 14Z','grey')+C(50,11,6,'grey')+C(50,80,8,'grey')+L('M16 14L84 84',P['red'][0],8)
I['lock-key']=L('M24 46V30a18 18 0 0 1 36 0v16',P['grey'][0],9)+B(12,42,60,44,10,'yellow')+C(42,60,7,'black')+B(39,62,6,14,3,'black')+C(76,30,14,'orange')+dot(76,30,5,'#fff')+B(72,40,8,38,3,'orange')+B(78,62,12,7,3,'orange')+B(78,72,9,6,3,'orange')
I['backup']=B(14,14,72,72,12,'navy')+B(28,14,40,26,4,'grey')+B(52,18,10,18,3,'navy')+B(26,52,48,34,6,'white')+L('M36 64h28M36 75h20',P['blue'][0],4)
I['love']=heart(42,52,30,'pink')+heart(74,26,14,'red')+spark(78,72,11)+spark(14,20,9)
def svg(k,size,uid=''):
    body=I[k]; used={c for c in P if f'url(#k{c})' in body}
    defs=''.join(f'<linearGradient id="{uid}{c}" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="{P[c][1]}"/><stop offset=".55" stop-color="{P[c][0]}"/><stop offset="1" stop-color="{P[c][2]}"/></linearGradient>' for c in sorted(used))
    for c in used: body=body.replace(f'url(#k{c})',f'url(#{uid}{c})')
    return f'<svg viewBox="0 0 100 100" width="{size}" height="{size}" role="img" aria-label="{k.replace("-"," ")}"><defs>{defs}</defs><ellipse cx="50" cy="95" rx="30" ry="4" fill="#000" opacity="0.08"/>{body}</svg>'
def T(x,y,t,s=24): return f'<text x="{x}" y="{y}" font-family="PlaypenSans_800ExtraBold" font-size="{s}" fill="#fff" text-anchor="middle">{t}</text>'
I['number']=B(8,46,40,40,9,'red')+T(28,75,'1')+B(52,46,40,40,9,'blue')+T(72,75,'2')+B(30,8,40,40,9,'green')+T(50,37,'3')
I['word']=B(8,46,40,40,9,'purple')+T(28,75,'A')+B(52,46,40,40,9,'orange')+T(72,75,'B')+B(30,8,40,40,9,'teal')+T(50,37,'C')
I['eight-ball']=C(50,48,38,'black')+dot(50,40,17,'#fff')+f'<text x="50" y="48" font-family="PlaypenSans_800ExtraBold" font-size="24" fill="{INK}" text-anchor="middle">8</text>'+'<ellipse cx="31" cy="24" rx="9" ry="5" fill="#fff" opacity="0.35" transform="rotate(-35 31 24)"/>'
I['first']=D('M32 50L20 88L34 82L42 90L50 58Z','blue')+D('M68 50L80 88L66 82L58 90L50 58Z','blue')+C(50,38,30,'yellow')+C(50,38,21,'orange')+T(50,49,'1',32)
I['stop']=D('M34 10H66L88 32V64L66 86H34L12 64V32Z','red')+T(50,57,'STOP',23)
I['ten']=B(12,14,76,70,16,'purple')+T(50,63,'10',42)
I['jar']=B(28,8,44,14,6,'orange')+D('M32 22H68V28Q84 36 84 54V74Q84 88 70 88H30Q16 88 16 74V54Q16 36 32 28Z','white')+D('M20 60Q35 52 50 60T80 60V74Q80 84 70 84H30Q20 84 20 74Z','blue')+star(38,70,9)+star(62,72,8)+star(52,48,8)
