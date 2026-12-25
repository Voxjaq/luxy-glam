"""Original makeup still lifes for Luxy Glam. Usage: python art.py <scene> <out.png> [scale%] [samples]"""
import bpy, sys, math, random
from mathutils import Vector, noise
name,out=sys.argv[1],sys.argv[2]; pct=int(sys.argv[3]) if len(sys.argv)>3 else 100; spp=int(sys.argv[4]) if len(sys.argv)>4 else 96
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=bpy.context.collection
def lin(h):
    r=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return tuple(((c+.055)/1.055)**2.4 if c>.04045 else c/12.92 for c in r)+(1,)
ESP,NUDE,IVORY,BRONZE,ROSE='#211C1B','#E9D8CA','#F9F5F0','#B58A68','#A66D76'
def mat(col,rough=.5,metal=0,**k):
    m=bpy.data.materials.new('m'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    for n,v in k.items(): b.inputs[n.replace('_',' ')].default_value=v
    return m
def bump(m,scale,strength,detail=6):
    t=m.node_tree; b=t.nodes['Principled BSDF']; n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail
    u=t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=strength; u.inputs['Distance'].default_value=.02
    g=t.nodes.new('ShaderNodeTexCoord'); t.links.new(g.outputs['Object'],n.inputs['Vector'])
    t.links.new(n.outputs[0],u.inputs['Height']); t.links.new(u.outputs[0],b.inputs['Normal']); return m
GOLD=mat('#DDBB98',.2,1); GOLDM=mat('#D3B08C',.36,1)
def add(verts,faces,m,smooth=True):
    d=bpy.data.meshes.new('d'); d.from_pydata(verts,[],faces); d.materials.append(m)
    if smooth:
        for p in d.polygons:p.use_smooth=True
    o=bpy.data.objects.new('o',d); C.objects.link(o); return o
def lathe(prof,m,n=96,loc=(0,0,0),rot=(0,0,0)):
    """prof: (radius,z) points"""
    v=[];f=[]
    for r,z in prof:
        for i in range(n):
            a=2*math.pi*i/n; v.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(prof)-1):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    o=add(v,f,m); o.location=loc; o.rotation_euler=rot
    e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=math.radians(38); return o
def cyl(r,h,m,b=.02,**k): return lathe([(0,0),(r-b,0),(r-b*.3,b*.3),(r,b),(r,h-b),(r-b*.3,h-b*.3),(r-b,h),(0,h)],m,**k)
def box(sx,sy,sz,m,loc=(0,0,0),rot=(0,0,0),bev=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=(sx,sy,sz)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(m)
    x=o.modifiers.new('b','BEVEL'); x.width=bev; x.segments=5
    for p in o.data.polygons:p.use_smooth=True
    return o
def ball(r,loc,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=loc,segments=32,ring_count=16); o=bpy.context.object; o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def sheet(w,h,n,fn,m,loc=(0,0,0),rot=(0,0,0)):
    nx=n; ny=int(n*h/w); v=[];f=[]
    for j in range(ny+1):
        for i in range(nx+1):
            x=(i/nx-.5)*w; y=(j/ny-.5)*h; v.append((x,y,fn(x,y)))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    o=add(v,f,m); o.location=loc; o.rotation_euler=rot; return o
def backdrop(col,rough=.9):
    m=bump(mat(col,rough),3,.12); R=2.2; p=[]
    p.append((-8,0))
    for i in range(17): a=math.pi/2*i/16; p.append((4+R*math.sin(a),R-R*math.cos(a)))
    p.append((4+R,12)); v=[];f=[]
    for y,z in p: v+=[(-14,y,z),(14,y,z)]
    for i in range(len(p)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    return add(v,f,m)
def area(loc,to,size,power,col='#FFF1E2'):
    l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=power; l.color=lin(col)[:3]; o=bpy.data.objects.new('l',l); C.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def world(col,s):
    w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=lin(col); b.inputs[1].default_value=s
def cam(loc,to,lens=70,f=None,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; o=bpy.data.objects.new('c',c); C.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); S.camera=o
    if f: c.dof.use_dof=True; c.dof.aperture_fstop=f; c.dof.focus_distance=(Vector(focus or to)-Vector(loc)).length
def window():
    """slatted hard light: the long shadow across the wall"""
    k=area((-6,-5,7),(0,.5,.8),.5,1500)
    return k
def lipstick(loc,col,h=1.0,rot=(0,0,0),case=GOLD,base=None):
    e=bpy.data.objects.new('e',None); C.objects.link(e); e.location=loc; e.rotation_euler=rot
    ps=[cyl(.36,.95,base or mat(ESP,.25,0,Coat_Weight=1),.02),cyl(.31,.42,case,.02,loc=(0,0,.93)),cyl(.27,.2,GOLDM,.015,loc=(0,0,1.33))]
    m=mat(col,.32,0,Coat_Weight=.35,Coat_Roughness=.25,Subsurface_Weight=.08); r=.235; n=96; rings=40; v=[];f=[]
    for j in range(rings+1):
        t=j/rings
        for i in range(n):
            a=2*math.pi*i/n; x,y=math.cos(a),math.sin(a)
            top=h-.42*(1-y)/2*1.05        # slanted cut
            q=min(1,(t-.0)/1); z=top*q
            d=max(0,(z-(top-.13))/.13); rr=r*math.sqrt(max(0,1-d*d*.55))
            v.append((x*rr,y*rr,z))
    for j in range(rings):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    f.append([rings*n+i for i in range(n)])
    b=add(v,f,m); b.location=(0,0,1.5); b.rotation_euler=(0,0,rot[2]+.5); ps.append(b)
    for p in ps:p.parent=e
    return e
def brush(loc,rot,L=1.0,R=.34,n=5200,hair='#3A2A25',tip='#C99A8E',flat=1):
    e=bpy.data.objects.new('e',None); C.objects.link(e); e.location=loc; e.rotation_euler=rot
    h=lathe([(0,-3.1),(.05,-3.08),(.085,-2.9),(.12,-2),(.15,-1.0),(.17,-.62)],mat(ESP,.2,0,Coat_Weight=1)); fe=lathe([(.175,-.68),(.185,-.66),(.185,-.4),(.172,-.38),(.185,-.36),(.21,0),(.2,.02),(0,.02)],GOLD)
    cu=bpy.data.curves.new('h','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.0042; cu.bevel_resolution=1
    m=mat(hair,.45); t=m.node_tree; co=t.nodes.new('ShaderNodeTexCoord'); sx=t.nodes.new('ShaderNodeSeparateXYZ'); ra=t.nodes.new('ShaderNodeValToRGB')
    t.links.new(co.outputs['Object'],sx.inputs[0]); mp=t.nodes.new('ShaderNodeMath'); mp.operation='DIVIDE'; mp.inputs[1].default_value=L; t.links.new(sx.outputs[2],mp.inputs[0]); t.links.new(mp.outputs[0],ra.inputs[0])
    ra.color_ramp.elements[0].position=.45; ra.color_ramp.elements[0].color=lin(hair); ra.color_ramp.elements[1].position=.95; ra.color_ramp.elements[1].color=lin(tip)
    t.links.new(ra.outputs[0],t.nodes['Principled BSDF'].inputs['Base Color']); cu.materials.append(m)
    for i in range(n):
        u=math.sqrt(random.random()); a=random.random()*6.283; x,y=u*math.cos(a),u*math.sin(a)
        ln=L*(1-.42*u*u)*random.uniform(.94,1.0); s=cu.splines.new('BEZIER'); s.bezier_points.add(2)
        sp=[(x*.19,y*.19,0),(x*R*1.02,y*R*1.02*flat,ln*.55),(x*R*.93+random.gauss(0,.008),y*R*.93*flat,ln)]
        for p,q in zip(s.bezier_points,sp): p.co=q; p.handle_left_type=p.handle_right_type='AUTO'
        s.bezier_points[2].radius=.35
    o=bpy.data.objects.new('h',cu); C.objects.link(o)
    for p in(h,fe,o):p.parent=e
    return e
def satin(col,seed=0,amp=1.0,rough=.26):
    m=mat(col,rough,0,Sheen_Weight=.5,Anisotropic=.5,Specular_IOR_Level=.8)
    def fn(x,y):
        w=noise.noise(Vector((x*.35+seed,y*.35,0)))*1.6
        a=x*.8+y*.55+w*1.7
        return amp*(.34*math.sin(a*2.1)+.13*math.sin(a*4.7+w*3+y)+.2*noise.noise(Vector((x*.6,y*.6,seed))))
    return sheet(11,13,420,fn,m)

world('#FFF6EC',.35)
if name=='lipstick':
    backdrop(NUDE); lipstick((0,0,0),ROSE); cyl(.37,1.5,mat(ESP,.25,0,Coat_Weight=1),.03,loc=(1.05,.5,.37),rot=(0,math.pi/2,.5))
    window(); area((4,-3,4),(0,0,1),4,60); cam((.4,-8.6,2.1),(.35,0,1.45),75,2.8,(0,-.2,2))
elif name=='trio':
    backdrop('#C9A48E')
    for i,(x,y,c,h) in enumerate([(-.95,.35,'#7A3A3C',.8),(0,-.1,'#B4695F',1.05),(.95,.45,'#5A2A2B',.9)]): lipstick((x,y,0),c,h,(0,0,i*.6),base=GOLDM)
    window(); area((5,-4,4),(0,0,1),4,90); cam((-1.2,-8.8,2.5),(0,0,1.35),72,3.2,(0,-.1,2))
elif name=='compact':
    backdrop('#DCC2AE'); shell=mat(ESP,.18,0,Coat_Weight=1)
    lathe([(0,0),(1.4,0),(1.5,.06),(1.5,.24),(1.45,.3),(1.28,.3),(1.27,.22),(0,.22)],shell); lathe([(1.27,.3),(1.31,.325),(1.35,.3)],GOLD)
    pw=bump(mat('#B9826A',.85),60,.25)
    def fn(x,y):
        r=math.hypot(x,y); a=math.atan2(y,x)
        return .012*math.cos(a*12+0*r)*min(1,r*1.6)*(1 if r<1.0 else 0)+.01*math.cos(r*26)*(r<1.05)
    o=sheet(2.52,2.52,260,fn,pw,loc=(0,0,.275)); 
    d=o.data; import bmesh; b=bmesh.new(); b.from_mesh(d); bmesh.ops.delete(b,geom=[v for v in b.verts if math.hypot(v.co.x,v.co.y)>1.262],context='VERTS'); b.to_mesh(d)
    a=math.radians(72); lid=lathe([(0,0),(1.4,0),(1.5,.05),(1.5,.14),(1.4,.16),(1.33,.16),(1.32,.12)],shell); mir=lathe([(0,.125),(1.325,.125)],mat('#FFFFFF',.02,1)); e=bpy.data.objects.new('e',None); C.objects.link(e)
    e.location=(0,1.5,.32); e.rotation_euler=(math.radians(105),0,0)
    for p in(lid,mir): p.parent=e; p.location=(0,1.5,0)
    for i in range(170):
        q=random.random()*6.28; r=1.75+abs(random.gauss(0,.45)); ball(random.uniform(.008,.03),(r*math.cos(q)*.9+.2,r*math.sin(q)*.6-1.0,.012),pw)
    window(); area((4,-2,5),(0,0,0),3,80); cam((1.6,-7.2,5.2),(0,.35,.75),62,4,(0,-.3,.3))
elif name=='brush':
    backdrop('#D9BCA9'); brush((0,0,3.12),(0,math.radians(5),0),1.25,.62,9000); brush((1.1,.8,2.9),(0,math.radians(13),0),.85,.33,3000,'#241A18','#8D5A50'); brush((-1.15,1.0,2.6),(0,math.radians(-10),0),.7,.26,2400,'#EADFD4','#C98F86')
    window(); area((4,-3,5),(0,0,3),4,80); cam((0,-8.4,4.1),(0,0,2.75),62,2.8,(0,-.3,3.6))
elif name=='satinrose':
    satin('#A66D76',1.3,1.15); area((-6,-3,4),(0,0,0),1.6,900); area((5,5,5),(0,0,0),3,160); cam((0,-3.5,7.5),(0,0,0),60)
elif name=='bridal':
    satin('#F3EAE0',4.2,.8,.32); pearl=mat('#F6EDE4',.16,0,Coat_Weight=1,Sheen_Weight=.3,Subsurface_Weight=.15)
    # pearls laid on the cloth
    dg=bpy.context.evaluated_depsgraph_get(); sat=C.objects[0]
    def z(x,y): 
        h=sat.ray_cast(Vector((x,y,5)),Vector((0,0,-1))); return h[1].z if h[0] else 0
    for i in range(46):
        t=i/45; x=-2.2+4.3*t+.25*math.sin(t*7); y=-1.0+1.5*math.sin(t*4.4)+.5*t; ball(.105,(x,y,z(x,y)+.095),pearl)
    for i in range(34):
        t=i/33; x=-1.9+4.4*t; y=.7+1.0*math.cos(t*5.2); ball(.075,(x,y,z(x,y)+.07),pearl)
    area((-6,-3,4),(0,0,0),1.2,620); area((5,5,5),(0,0,0),3,130); cam((0,-3.2,6.6),(0,0,0),62,4)
elif name=='palette':
    backdrop('#E3CDBB'); box(3.3,4.3,.2,mat(ESP,.3,0,Coat_Weight=.6),(0,0,.1),(0,0,.16),.08)
    cols=['#F0DCC8','#D9A98A','#B58A68','#A66D76','#8A4B45','#6B3A33','#C98F86','#D6AE74','#3B2723','#E4BFA6','#7B2F3A','#4B2C2A']; k=0
    for r in range(4):
        for c in range(3):
            x=(c-1)*1.0; y=(1.5-r)*1.0; ca,sa=math.cos(.16),math.sin(.16); X,Y=x*ca-y*sa,x*sa+y*ca
            lathe([(.4,.2),(.43,.215),(.45,.2)],GOLD,loc=(X,Y,0)); sh=k in(2,7,9,4)
            pm=bump(mat(cols[k],.38 if sh else .9,.55 if sh else 0),45,.3); cr=lathe([(0,.2),(.395,.2)],pm,loc=(X,Y,.004)); k+=1
            if k in(4,7,11):
                for i in range(60): q=random.random()*6.28; d=abs(random.gauss(.3,.2)); ball(random.uniform(.006,.022),(X+d*math.cos(q),Y+d*math.sin(q),.215),pm)
    window(); area((4,3,6),(0,0,0),4,90); cam((.3,-3.4,8.6),(0,-.05,0),60,5.6)
elif name=='foundation':
    backdrop('#EFE3D8',.6)
    for i,(c,x) in enumerate([('#5A3524',-1.35),('#8A5638',-.45),('#B67E57',.45),('#DDB08A',1.35)]):
        m=mat(c,.22,0,Coat_Weight=.7,Coat_Roughness=.12,Subsurface_Weight=.12)
        def fn(X,Y,i=i):
            u=abs(X)/.40; e=.02*noise.noise(Vector((X*6,Y*3,i*9))); y=(Y+2)/4
            ridge=.72+.28*math.cos(X*21+1.4*noise.noise(Vector((0,Y*.7,i*3))))*(1-math.exp(-y*9))
            pool=1+.9*math.exp(-((y-.05)/.06)**2)
            edge=max(0,1-u**3.2)**.6; wob=.10*noise.noise(Vector((X*5,i*5,0))); tail=min(1,max(0,(.97+wob-y)/.35))**.7
            end=math.sqrt(min(1,max(0,(y-.004-.05*u*u)/.05)))
            return .13*ridge*pool*edge*tail*end+e*.4-.012
        sheet(.82,4,110,fn,m,loc=(x,(i%2)*.35-.2,.01),rot=(0,0,.05*(-1)**i))
    window(); area((4,2,6),(0,0,0),3,110); cam((0,-3.6,8),(0,0,0),62,5.6)
elif name=='beads':
    satin('#4A2C2A',8,.45,.55); sat=C.objects[0]; bpy.context.evaluated_depsgraph_get()
    def z(x,y): 
        h=sat.ray_cast(Vector((x,y,5)),Vector((0,0,-1))); return h[1].z if h[0] else 0
    CO=mat('#B4493A',.22,0,Coat_Weight=.8); IV=mat('#F1E4D3',.25,0,Coat_Weight=.6)
    for s in range(5):
        i=0;t=0
        while t<1:
            g=[(GOLD,.1),(GOLD,.1),(CO,.15),(GOLD,.07),(IV,.12),(GOLD,.07),(CO,.15)] if s%2 else [(GOLD,.09)]*4+[(GOLDM,.16)]
            m,r=g[i%len(g)]; x=-2.7+5.4*t; y=-1.7+s*.72+.75*math.sin(t*3.1+s*.35)-.3; ball(r,(x,y,z(x,y)+r*.9),m); i+=1; nr=g[i%len(g)][1]; t+=(r+nr)*1.02/math.hypot(5.4,2.3*math.cos(t*3.1+s*.35),2.2*(z(x+.05,y)-z(x-.05,y))*27)
    area((-5,-3,4),(0,0,0),1.2,700); area((5,4,5),(0,0,0),3,160); cam((0,-3.4,6.6),(0,-.1,0),60,4)
elif name=='bottle':
    backdrop('#B98F7A'); gl=mat('#FFFFFF',.02,0,Transmission_Weight=1,IOR=1.45); liq=mat('#B97F5B',.35,0,Subsurface_Weight=.1)
    box(1.5,.85,2.1,gl,(0,0,1.06),bev=.14); box(1.28,.62,1.72,liq,(0,0,.98),bev=.1); cyl(.24,.2,GOLD,.02,loc=(0,0,2.1)); cyl(.36,.95,mat(ESP,.2,0,Coat_Weight=1),.03,loc=(0,0,2.28))
    box(3.2,2.2,.5,bump(mat('#D7B7A2',.9),8,.2),(1.4,1.3,.25),(0,0,.2),.05); cyl(.5,.45,mat('#E9D8CA',.3),.05,loc=(1.35,.75,.5)); cyl(.52,.18,GOLD,.03,loc=(1.35,.75,.95))
    window(); area((4,-3,5),(0,0,1),4,110); area((0,3.5,3),(0,0,1.2),2,70); cam((-.9,-8.8,2.6),(.35,0,1.5),68,4,(0,-.4,1.4))
r=S.render; r.engine='CYCLES'; r.resolution_x=960; r.resolution_y=1280; r.resolution_percentage=pct; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.max_bounces=8
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.35
r.image_settings.file_format='PNG'; r.filepath=out; bpy.ops.render.render(write_still=True)
