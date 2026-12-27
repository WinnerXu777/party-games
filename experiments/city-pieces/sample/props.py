"""The small free models as single files: python props.py SCANS/models SITE/props   (needs bpy). weed_plant_02 keeps its see-through leaves"""
import bpy, sys, os
S, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True)
for n in ('ceramic_pot', 'chinese_stool', 'planter_pot_clay', 'weed_plant_02', 'wicker_basket_01', 'wooden_bucket_01'):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{S}/{n}/{n}.gltf')
    for i in bpy.data.images:
        if i.size[0] > 1024: i.scale(1024, 1024)
    bpy.ops.export_scene.gltf(filepath=f'{O}/{n}.glb', export_format='GLB', export_image_format='AUTO' if n == 'weed_plant_02' else 'JPEG', export_jpeg_quality=85); os.replace(f'{O}/{n}.glb', f'{O}/{n}.bin')
