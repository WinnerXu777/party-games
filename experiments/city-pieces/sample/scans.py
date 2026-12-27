import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
T=['white_rough_plaster','worn_brick_wall','rough_wood','wood_trunk_wall','brown_planks_03','rock_08','rock_surface','rock_boulder_dry','brown_mud_rocks_01','concrete_floor_02']
M=['ceramic_pot','jug_01','planter_pot_clay','chinese_stool','wicker_basket_01','wooden_bucket_01','weed_plant_02','painted_wooden_bench','ceramic_vase_01']
def api(p): return json.loads(subprocess.run(['curl','-sf','-A','asset-check','https://api.polyhaven.com/files/'+p],capture_output=True,text=True).stdout)
def dl(u,f):
    os.makedirs(os.path.dirname(f) or '.',exist_ok=True)
    if not os.path.exists(f): subprocess.run(['curl','-sf','-A','asset-check','-o',f,u],check=True)
jobs=[]
for t in T:
    a=api(t); 
    for k,s in (('Diffuse','diff'),('nor_gl','nor'),('arm','arm'),('Displacement','disp')):
        if k in a: jobs.append((a[k]['2k']['jpg']['url'],f'{t}_{s}.jpg'))
        else: print(t,'has no',k,list(a))
for m in M:
    try:
        g=api(m)['gltf']['2k' if m in('ceramic_pot','jug_01') else '1k']['gltf']; jobs.append((g['url'],f'models/{m}/{m}.gltf'))
        for p,i in g['include'].items(): jobs.append((i['url'],f'models/{m}/{p}'))
    except Exception as e: print(m,repr(e))
for h in ('kloofendal_48d_partly_cloudy_puresky','kloppenheim_06_puresky','qwantani_moonrise_puresky','belfast_sunset_puresky','qwantani_night_puresky'):
    try: jobs.append((api(h)['hdri']['2k']['hdr']['url'],h+'.hdr'))
    except Exception as e: print(h,repr(e))
with ThreadPoolExecutor(8) as p: list(p.map(lambda j:dl(*j),jobs))
