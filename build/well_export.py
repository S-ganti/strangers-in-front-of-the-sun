"""Take the approved Well out of its Blender file: galleries, walls, columns and iron. blender -b ../strangers-blender/Scenes/The-Well.blend --python build/well_export.py"""
import bpy,numpy as np,collections
V=[];N=[];F=[];M=[];n=0; pts={}; src={}
def tri(me):
    me.calc_loop_triangles(); v=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); t=np.empty(len(me.loop_triangles)*3,'i4'); me.loop_triangles.foreach_get('loops',t); li=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',li); cn=np.empty(len(me.loops)*3,'f4'); me.corner_normals.foreach_get('vector',cn); cn=cn.reshape(-1,3)
    key=np.c_[li,np.round(cn*50).astype('i4')]; _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); return v[li[ix]],cn[ix],inv.reshape(-1)[t].reshape(-1,3).astype('i4')
stats=collections.Counter()
for c in ('Galleries','Great Railing','Iron'):
    for o in bpy.data.collections[c].objects:
        me=o.data
        if ' x' in o.name and len(me.polygons)==0:
            k=len(me.vertices); a=np.empty(k*3,'f4'); me.vertices.foreach_get('co',a); t=np.empty(k*3,'f4'); me.attributes['turn'].data.foreach_get('vector',t); s=np.empty(k*3,'f4'); me.attributes['size'].data.foreach_get('vector',s)
            nm=o.name.split(':')[1].split(' x')[0].strip(); pts[c+'|'+nm]=np.c_[a.reshape(-1,3),t.reshape(-1,3)[:,2],s.reshape(-1,3)]; stats[c+'|'+nm]+=k; continue
        if o.name.startswith(('End wall','West side','East side','Back','Roof')): continue
        v,q,f=tri(me); mw=np.array(o.matrix_world); v=v@mw[:3,:3].T+mw[:3,3]; V.append(v); N.append(q); F.append(f+n); M.append(np.full(len(v),0 if me.materials[0].name.startswith('concrete') else 1 if me.materials[0].name.startswith('wall') else 3)); n+=len(v); stats[c+' '+o.name.split('.')[0].rstrip('0123456789 ')]+=len(f)
out=dict(V=np.concatenate(V),N=np.concatenate(N),F=np.concatenate(F),M=np.concatenate(M))
for k,a in pts.items(): out['pts|'+k]=a
for m in bpy.data.meshes:
    if m.name in ('Iron bay far','Great bay','Twisted post','Column','Iron bay near'):
        v,q,f=tri(m); out['src|'+m.name+'|V']=v; out['src|'+m.name+'|N']=q; out['src|'+m.name+'|F']=f; stats['src '+m.name]=len(f)
np.savez('build/well.npz',**out)
for k,v in stats.items(): print('STAT',k,v)
print('STAT total',len(out['V']),len(out['F']))
