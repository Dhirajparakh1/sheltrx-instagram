import bpy, sys, os, numpy as np, math, time, json
sys.path.insert(0,os.getcwd())
from human import *
from mathutils import Matrix
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; COL=S.collection
TB,DUR=3.35,13.5; TEX=AS+'textures/'
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
d2r=np.pi/180; X_,Y_,Z_=(1,0,0),(0,1,0),(0,0,1)
def tob(v): return np.stack([-v[:,0],v[:,2],v[:,1]],1)/10   # metres, z up, person looks along +Y (away from camera)
imgs={}
def img(f,cs='sRGB'):
    if f not in imgs: i=bpy.data.images.load(TEX+f); i.colorspace_settings.name=cs; imgs[f]=i
    return imgs[f]
def lin(h): h=h.lstrip('#'); c=np.array([int(h[i:i+2],16) for i in(0,2,4)])/255; return tuple(np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4))+(1,)
def mat(m,kind,color=None):
    M=bpy.data.materials.new(kind); M.use_nodes=True; nt=M.node_tree; N=nt.nodes; b=next(n for n in N if n.type=='BSDF_PRINCIPLED'); L=nt.links
    f=m.get('diffuse'); tint=None
    if color and m.get('dye'): f=m['dye']; tint=color
    t=N.new('ShaderNodeTexImage'); t.image=img(f); src=t.outputs[0]
    if kind=='hair': tint=color or '#3a2c26'
    if kind=='shoes': tint=color or '#4a4a50'
    if tint:
        x=N.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; L.new(src,x.inputs[6]); x.inputs[7].default_value=lin(tint); src=x.outputs[2]
    L.new(src,b.inputs['Base Color']); b.inputs['Roughness'].default_value={'hair':.42,'skin':.5,'eyes':.08}.get(kind,max(.6,m.get('roughness',.8)))
    if kind=='skin': b.inputs['Subsurface Weight'].default_value=.0
    if kind in('outfits',): b.inputs['Sheen Weight'].default_value=.25; b.inputs['Sheen Roughness'].default_value=.4
    if m.get('alpha')!='opaque': L.new(t.outputs[1],b.inputs['Alpha'])
    if m.get('normal'):
        n=N.new('ShaderNodeTexImage'); n.image=img(m['normal'],'Non-Color'); nm=N.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=1.; L.new(n.outputs[0],nm.inputs[1]); L.new(nm.outputs[0],b.inputs['Normal'])
    return M
def mesh(name,p,m,lv):
    me=bpy.data.meshes.new(name); sz=p['sizes'].astype(int); f=p['f'].reshape(-1).astype(int)
    used,inv=np.unique(f,return_inverse=True); p['used']=used
    me.vertices.add(len(used)); me.loops.add(len(f)); me.polygons.add(len(sz)); st=np.r_[0,np.cumsum(sz)[:-1]]
    me.vertices.foreach_set('co',tob(p['v'][used]).ravel()); me.loops.foreach_set('vertex_index',inv); me.polygons.foreach_set('loop_start',st); me.polygons.foreach_set('use_smooth',np.ones(len(sz),bool))
    u=me.uv_layers.new(name='UV'); u.data.foreach_set('uv',p['uvs'][p['uv'].reshape(-1).astype(int)].ravel()); me.update(calc_edges=True); me.validate(); me.materials.append(m)
    o=bpy.data.objects.new(name,me); COL.objects.link(o)
    if lv: q=o.modifiers.new('s','SUBSURF'); q.levels=q.render_levels=lv
    return o
PHONE=[]
def phone_obj(i):
    w,h,t=.074,.155,.009
    me=bpy.data.meshes.new('ph'); v=[(x*w/2,y*t/2,z*h/2) for x in(-1,1) for y in(-1,1) for z in(-1,1)]
    me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.update(); o=bpy.data.objects.new(f'phone{i}',me); COL.objects.link(o)
    M=bpy.data.materials.new('case'); M.use_nodes=True; b=next(n for n in M.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(.01,.01,.012,1); b.inputs['Roughness'].default_value=.25; me.materials.append(M)
    q=o.modifiers.new('b','BEVEL'); q.width=.0035; q.segments=3
    ms=bpy.data.meshes.new('scr'); sw,sh=w/2-.003,h/2-.004; ms.from_pydata([(-sw,-t/2-.0006,-sh),(sw,-t/2-.0006,-sh),(sw,-t/2-.0006,sh),(-sw,-t/2-.0006,sh)],[],[(0,1,2,3)]); ms.update(); so=bpy.data.objects.new(f'scr{i}',ms); COL.objects.link(so)
    E=bpy.data.materials.new('scr'); E.use_nodes=True; nt=E.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(1,1,1,1); e.inputs[1].default_value=1; ou=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],ou.inputs[0]); ms.materials.append(E)
    so.lightgroup='screen'; return o,so
SS={}
class Actor:
    def __init__(a,x,y,yaw,act,seed,tex=None,color=None,haircol=None,scale=1.,z=0,**kw):
        a.h=Human(**kw)
        if tex: next(p for p in a.h.parts if p['kind']=='outfits')['mat']=dict(next(p for p in a.h.parts if p['kind']=='outfits')['mat'],diffuse=tex)
        a.x,a.y,a.z,a.yaw,a.act,a.sc=x,y,z,yaw,act,scale; r=np.random.default_rng(seed); a.p=r.random(12)*6.283; a.q=r.random(12); a.f=.8+r.random()*.35
        lv={'skin':1,'outfits':1,'shoes':0,'hair':1}; a.obs=[mesh(p['kind'],p,mat(p['mat'],p['kind'],color if p['kind']=='outfits' else haircol if p['kind']=='hair' else ['#ffffff','#5a5a62','#c8c4bc','#6b5a50'][seed%4] if p['kind']=='shoes' else None),lv.get(p['kind'],0)) for p in a.h.parts]
        a.ph=phone_obj(len(PHONE)) if 'phone' in act else None
        if a.ph: PHONE.append(a)
        a.child=None
    def update(a,t):
        h=a.h; J=h.J; p=a.p; s=lambda f,k,amp=1: amp*np.sin(t*f*a.f+p[k])
        joy=sm(TB-.05,TB+.25,t)*(1-sm(TB+1.9+a.q[0],TB+3.0+a.q[0],t)); joy2=sm(7.2,7.6,t)*(1-sm(10.2+a.q[1]*2,11.2+a.q[1]*2,t))*.8; J_=max(joy,joy2)*(a.q[2]*.5+.6)
        breath=s(1.6,0,.012); sway=s(.75,1,.022); bounce=abs(np.sin(t*6.0+p[2]))*.55*J_ if 'calm' not in a.act else abs(np.sin(t*3.2+p[2]))*.12*J_
        look=s(.45,3,.10); up=.16+.05*np.sin(t*.6+p[4])
        loc={'spine04':rodr(Z_,sway*.8)@rodr(X_,-.03),'spine03':rodr(Y_,look*.35)@rodr(Z_,-sway*.4),'spine02':rodr(X_,-.02-breath),'neck01':rodr(X_,-up*.35)@rodr(Y_,look*.4)@rodr(Z_,a.act.get('lean',0)*sm(10.6,11.8,t)),'neck02':rodr(X_,-up*.25),'head':rodr(X_,-up*.55+.04*np.sin(t*2+p[5])*J_)@rodr(Y_,look*.6+a.act.get('turn',0)*sm(TB+.6+a.q[3]*.6,TB+1.2+a.q[3]*.6,t)*(1-sm(TB+2.3,TB+3.,t)))}
        glo={}; root=rodr(Y_,look*.12)@rodr(Z_,-sway*.5)
        k=bounce; bend=.16*J_*(1-min(1,bounce/.4))+.03
        for L_,sg in(('L',1),('R',-1)):
            wd=.05+.07*a.q[4]+(.05 if L_==('L' if a.q[5]>.5 else 'R') else 0); fwd=(.10 if a.q[6]>.5 else -.07)*sg; HL=h.T[IX['upperleg02.'+L_]]-h.H[IX['upperleg01.'+L_]]; LL=h.T[IX['lowerleg02.'+L_]]-h.H[IX['lowerleg01.'+L_]]
            glo['upperleg01.'+L_]=aim(HL,(sg*wd,-1,fwd+bend*1.1)); glo['upperleg02.'+L_]=glo['upperleg01.'+L_]; glo['lowerleg01.'+L_]=aim(LL,(sg*(wd*.6),-1,fwd-.05-bend*1.2)); glo['lowerleg02.'+L_]=glo['lowerleg01.'+L_]
            glo['foot.'+L_]=rodr(Y_,sg*.12)@rodr(X_,.5*bounce if bounce>.05 else 0)
            if 'sit' in a.act: glo['upperleg01.'+L_]=glo['upperleg02.'+L_]=aim(HL,(sg*.30,-.16,1)); glo['lowerleg01.'+L_]=glo['lowerleg02.'+L_]=aim(LL,(sg*.02,-1,.12)); glo['foot.'+L_]=rodr(X_,.35)
            mode=a.act.get(L_,'down'); arm=None
            if mode=='down': ud,fd,hf,hn=(sg*.20,-1,.02+s(.9,6,.04)),(sg*.06,-1,.22),(0,-1,.12),(-sg*1,0,.05)
            elif mode=='pocket': ud,fd,hf,hn=(sg*.42,-1,-.22),(-sg*.12,-1,.42),(-sg*.25,-1,.35),(-sg*1,0,-.2)
            elif mode=='rail': ud,fd,hf,hn=(sg*.35,-1,.25),(-sg*.1,-.25,1),(0,-.1,1),(0,-1,0)
            elif mode=='phone':
                w=np.array([s(1.1,7,.03),s(1.4,8,.02),0]); ud=np.array((sg*.46,.24,.80))+w; fd=np.array((-sg*.26,1,.20))+w; hf,hn=(-sg*.12,1,.02),(sg*.12,.03,-1)
            elif mode=='phone2': ud,fd,hf,hn=(sg*.34,-.42,.70),(-sg*.32,.95,.42),(-sg*.10,1,.05),(sg*.10,.05,-1)
            elif mode in('cheer','fist'):
                u=J_/1.0; u=min(1,u*1.3); wv=np.sin(t*7+p[8])*.18*u; A=np.array((sg*.20,-1,.05)); B=np.array((sg*(.62+wv),.62,.10)); C=np.array((sg*.06,-1,.22)); Dd=np.array((sg*(.14+wv),1,.12))
                th=ease_arc(A,B,u); ud=th; fd=ease_arc(C,Dd,u); hf=ease_arc(np.array((0,-1,.12)),np.array((sg*.05+wv,1,.05)),u); hn=np.array((-sg*(1-u),0,.05+u*1.0))
            elif mode=='hug': ud,fd,hf,hn=(sg*.75,-.62,-.12),(sg*.95,.02+.05*np.sin(t+p[1]),-.22),(sg*.9,-.45,.02),(-sg*.2,-.6,.6)
            elif mode in('hold','hold2'): ud,fd,hf,hn=(sg*.55,-.45,.62),(-sg*.35,.75,.35),(-sg*.6,.35,.5),(-sg*.6,.1,-.9)
            ud,fd=np.array(ud,float),np.array(fd,float); bod=root
            lift=np.clip(nrm(ud)[1]+.25,0,1); loc['clavicle.'+L_]=rodr(Z_,sg*.42*lift); loc['shoulder01.'+L_]=rodr(Z_,sg*.10*lift)
            glo['upperarm01.'+L_]=bod@aim(h.dirn('upperarm01.'+L_),ud); glo['upperarm02.'+L_]=glo['upperarm01.'+L_]
            F,Nn,Ac=h.handframe(L_); Rh=bod@frame(hf,hn)@frame(F,Nn).T; Rf=bod@aim(h.dirn('lowerarm01.'+L_),fd)
            glo['lowerarm01.'+L_]=Rf; 
            rel=Rf.T@Rh; tw=rel; ax=h.dirn('lowerarm02.'+L_); w0=np.array([rel[2,1]-rel[1,2],rel[0,2]-rel[2,0],rel[1,0]-rel[0,1]]); ang=math.atan2(w0@ax,1+np.trace(rel))*2; ang=(ang+np.pi)%(2*np.pi)-np.pi
            glo['lowerarm01.'+L_]=Rf@rodr(ax,ang*.3); glo['lowerarm02.'+L_]=Rf@rodr(ax,ang*.7); glo['wrist.'+L_]=Rh
            curl={'phone':.30,'phone2':.42,'fist':1.35,'rail':.5,'hug':.25,'hold':.7}.get(mode,.30)
            for fi in range(2,6):
                for sgm in(1,2,3): loc[f'finger{fi}-{sgm}.{L_}']=rodr(np.cross(F,Nn),curl*(1 if sgm<3 else .7)*(1+.08*(fi-3)))
            if mode in('phone','phone2'): loc[f'finger1-2.{L_}']=rodr(np.cross(F,Nn),.25); 
        ysh=0
        out=h.pose(loc,glo,root,(0,0,0)); feet=min(out[k][:,1].min() for k,q in enumerate(h.parts) if q['kind']=='shoes'); 
        hop=max(0,(bounce-.12))*2.4
        c,s_=np.cos(a.yaw),np.sin(a.yaw); T=np.array([0,-feet+hop,0])
        if 'sit' in a.act:
            par=a.act['sit']; nk=par.W_(par.h.P[[IX['neck01']]])[0]; a.x,a.y,a.yaw=nk[0]+.10*np.sin(a.yaw),nk[1]-.055,par.yaw; pel=h.H[IX['root']]; T=np.array([0,-pel[1]+.35,0]); a.z=nk[2]; c,s_=np.cos(a.yaw),np.sin(a.yaw)
        def W_(v): b=tob(v+T)*a.sc; return np.stack([b[:,0]*c-b[:,1]*s_+a.x,b[:,0]*s_+b[:,1]*c+a.y,b[:,2]+a.z],1)
        a.W_=W_
        for o,q,v in zip(a.obs,h.parts,out):
            o.data.vertices.foreach_set('co',W_(v[q['used']]).ravel().astype(np.float32)); o.data.update()
        if a.ph:
            L_='R' if a.act.get('R','').startswith('phone') else 'L'; i=IX['wrist.'+L_]; F,Nn,Ac=h.handframe(L_); f,n=h.R[i]@F,h.R[i]@Nn
            c0=h.P[IX['finger3-1.'+L_]]+f*.16+n*.50; tl=s(1.0,9,.03)
            up_=nrm(f+np.cross(n,f)*tl); fw=nrm(n-up_*(n@up_)); rt=np.cross(up_,fw)
            pts=W_(np.stack([c0,c0+rt,c0+up_,c0+fw])); ex=pts[1]-pts[0];ez=pts[2]-pts[0];ey=-(pts[3]-pts[0]); ex,ez,ey=[nrm(q) for q in(ex,ez,ey)]
            if np.linalg.det(np.stack([ex,ey,ez],1))<0: ex=-ex
            M=np.eye(4); M[:3,:3]=np.stack([ex,ey,ez],1); M[:3,3]=pts[0]; a.M=M
            for o in a.ph: o.matrix_world=Matrix(M.tolist())
def ease_arc(a,b,u): 
    v=nrm(a)*(1-u)+nrm(b)*u+np.array([np.sign(b[0])*.35,0,.95])*np.sin(u*np.pi)*.8; return v
# ---------- ground, parapet ----------
def pbr(name,col,rough): 
    M=bpy.data.materials.new(name); M.use_nodes=True; b=next(n for n in M.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; return M,b
def box(n,x0,x1,y0,y1,z0,z1,m,bev=.02):
    me=bpy.data.meshes.new(n); me.from_pydata([(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)],[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.update(); me.materials.append(m); o=bpy.data.objects.new(n,me); COL.objects.link(o)
    if bev: q=o.modifiers.new('b','BEVEL'); q.width=bev; q.segments=3
    return o
G,b=pbr('floor',(.075,.072,.078),.4); nt=G.node_tree; N,L=nt.nodes,nt.links
tc=N.new('ShaderNodeNewGeometry'); br=N.new('ShaderNodeTexBrick'); br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=.6; br.inputs['Row Height'].default_value=.6; br.inputs['Mortar Size'].default_value=.006; br.offset=.0
for k_,c_ in(('Color1',(.085,.080,.086,1)),('Color2',(.060,.058,.064,1)),('Mortar',(.012,.012,.014,1))): br.inputs[k_].default_value=c_
L.new(tc.outputs['Position'],br.inputs['Vector']); L.new(br.outputs['Color'],b.inputs['Base Color'])
nz=N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.1; nz.inputs['Detail'].default_value=5; L.new(tc.outputs['Position'],nz.inputs['Vector']); mr=N.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.42;mr.inputs[2].default_value=.62;mr.inputs[3].default_value=.10;mr.inputs[4].default_value=.46; L.new(nz.outputs[0],mr.inputs[0]); L.new(mr.outputs[0],b.inputs['Roughness'])
bp_=N.new('ShaderNodeBump'); bp_.inputs['Strength'].default_value=.25; bp_.inputs['Distance'].default_value=.004; L.new(br.outputs['Fac'],bp_.inputs['Height']); bp_.invert=True; L.new(bp_.outputs[0],b.inputs['Normal'])
me=bpy.data.meshes.new('g'); me.from_pydata([(-14,-6,0),(14,-6,0),(14,11.5,0),(-14,11.5,0)],[],[(0,1,2,3)]); me.update(); me.materials.append(G); COL.objects.link(bpy.data.objects.new('g',me))
C_,b=pbr('wall',(.20,.18,.17),.75); box('wall',-14,14,10.6,11.05,0,.62,C_); box('cap',-14,14,10.52,11.13,.62,.72,C_,.03)
# ---------- people: x, y(distance), yaw ----------
A=Actor
dad=A(1.10,8.75,.07,{'R':'hold','L':'hold','calm':1},5,tex='x_m04.jpg',outfit='male_casualsuit04',hair='short02',height=.5)
P=[ # near group
 A(-1.22,6.05,-.08,{'R':'phone','L':'down','phone':1},1,tex='x_m06.jpg',outfit='male_casualsuit06',hair='short04',height=.35),
 A(1.36,6.35,.10,{'L':'phone','R':'cheer','phone':1},2,sex='female',tex='x_f01.jpg',outfit='female_casualsuit01',hair='ponytail01',height=-.2),
 # couple in the gap
 A(-.52,8.5,.05,{'R':'hug','L':'cheer','turn':-.8,'lean':.18},3,outfit='male_casualsuit03',hair='short02',color='#6a6f7c',height=.4),
 A(.00,8.45,.02,{'L':'down','R':'cheer','turn':.8,'calm':1,'lean':-.40},4,sex='female',outfit='toigo_halter_dress_midi',hair='long01',color='#a83248'),
 dad, A(1.1,8.75,.07,{'L':'cheer','R':'fist','sit':dad},21,scale=.66,sex='female',age='child',outfit='male_casualsuit03',hair='toigo_curled_under_bob',color='#e8b040'),
 A(-2.02,8.6,-.16,{'L':'cheer','R':'fist'},6,outfit='male_casualsuit01',hair='afro01'),
 A(-1.42,9.75,-.05,{'R':'phone','L':'down','phone':1},7,sex='female',outfit='female_elegantsuit01',hair='bob02',color='#7d6aa8'),
 A(1.98,9.7,.10,{'R':'cheer','L':'cheer'},8,sex='female',outfit='toigo_dress_with_tiered_skirt',hair='braid01',color='#3f7f8f'),
 A(2.05,8.0,.18,{'R':'pocket','L':'fist','calm':1},11,outfit='male_worksuit01',hair='short01',haircol='#8c8a88',age='old',fat=.4,color='#53606e'),
 A(-2.2,10.0,-.12,{'R':'cheer','L':'down'},10,sex='female',tex='x_f02.jpg',outfit='female_casualsuit02',hair='toigo_curled_under_bob'),
 A(.52,10.0,.03,{'L':'rail','R':'phone','phone':1},13,outfit='male_elegantsuit01',hair='short04',height=.1),
 A(-.86,10.02,0,{'R':'rail','L':'fist','calm':1},14,outfit='male_casualsuit05',hair='culturalibre_hair_02',color='#7c7f55'),
]
# ---------- lights, one light group each ----------
S.render.engine='CYCLES'; vl=S.view_layers[0]
for g in('amb','drone','fwl','fwr','lamp','screen'): vl.lightgroups.add(name=g)
def area(n,loc,tgt,size,pw,col,g):
    l=bpy.data.lights.new(n,'AREA'); l.shape='DISK'; l.size=size; l.energy=pw; l.color=col; o=bpy.data.objects.new(n,l); COL.objects.link(o); d=np.array(tgt)-np.array(loc); o.location=loc
    from mathutils import Vector; o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler(); o.lightgroup=g; return o
area('drone',(0,48,24),(0,8,1),20,52000,(1,1,1),'drone')
area('fwl',(-17,46,13),(0,8,1),2.6,40000,(1,1,1),'fwl'); area('fwr',(17,46,13),(0,8,1),2.6,40000,(1,1,1),'fwr')
area('lampL',(-5.5,1.0,5.2),(-.5,8.6,.8),.7,430,(1,.66,.36),'lamp'); area('lampR',(7.5,3.5,5.0),(1.5,8.8,.8),.6,230,(1,.70,.42),'lamp')
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.25,.28,.55,1); w.node_tree.nodes['Background'].inputs[1].default_value=.35; w.lightgroup='amb'
# ---------- camera: horizon stays level, shift does the framing ----------
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); COL.objects.link(co); S.camera=co; cam.sensor_fit='VERTICAL'; cam.angle_y=2*math.atan(960/2059); co.rotation_euler=(math.pi/2,0,0); cam.shift_y=276/1920
cam.dof.use_dof=True; cam.dof.focus_distance=8.6; cam.dof.aperture_fstop=1.1
def camera(t): u=t/DUR; u=u*u*(3-2*u); co.location=(-.10+.20*u,-.35+1.0*u,2.62-.10*u); cam.shift_y=276/1920
r=S.render; r.resolution_x,r.resolution_y=1080,1920; r.film_transparent=True; r.use_border=True; r.use_crop_to_border=True; r.border_min_x=0;r.border_max_x=1;r.border_min_y=0;r.border_max_y=(1920-1200)/1920
r.use_persistent_data=True; r.threads_mode='FIXED'
cy=S.cycles; cy.device='CPU'; cy.max_bounces=2; cy.diffuse_bounces=1; cy.glossy_bounces=1; cy.transparent_max_bounces=6; cy.transmission_bounces=0; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.use_adaptive_sampling=False; cy.sample_clamp_indirect=2; cy.use_denoising=False
S.view_settings.view_transform='Standard'; r.image_settings.media_type='MULTI_LAYER_IMAGE'; r.image_settings.file_format='OPEN_EXR_MULTILAYER'; r.image_settings.color_depth='16'
vl.use_pass_combined=True; vl.use_pass_diffuse_color=True; vl.use_pass_normal=True
for a_ in P: a_.z0=a_.z
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector
def render(fr,t,path):
    camera(t); [a.update(t) for a in P]; bpy.context.view_layer.update()
    quads=[]
    for a in PHONE:
        so=a.ph[1]; quads.append([[c.x*1080,(1-c.y)*1920] for c in(world_to_camera_view(S,co,so.matrix_world@v.co) for v in so.data.vertices)])
    json.dump(quads,open(path+'.json','w')); r.filepath=path+'.exr'; cy.seed=fr; bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    pc=int(os.environ.get('PCT','100')); r.resolution_percentage=pc; cy.samples=int(os.environ.get('SPP','32')); r.threads=int(os.environ.get('THR','2'))
    if sys.argv[1]=='seq':
        os.makedirs(sys.argv[4],exist_ok=True)
        for fr in range(int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[5])):
            f=f'{sys.argv[4]}/{fr:04d}'
            if os.path.exists(f+'.ok'): continue
            render(fr,fr/30,f); open(f+'.ok','w').close()
        sys.exit()
    for a in sys.argv[1:]:
        t0=time.time(); fr=int(round(float(a)*30)); render(int(float(a)*30),float(a),f'cr_{a}'); print('T',a,round(time.time()-t0,1),flush=True)
