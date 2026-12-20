// Prepara un .glb de EZ Dryfire para el configurador: quita meshopt, gira (boca hacia +x), escala a ~190, sube el raíl a y=39,
// cuantiza y pasa texturas a webp. Uso: node preparar-modelo.mjs entrada.glb salida.glb 1024
// Necesita: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, flatten, clearNodeTransform, textureCompress, quantize } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptDecoder.ready;
const [,, inp, out, size] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(inp); const root = doc.getRoot();
for (const e of root.listExtensionsUsed()) if (e.extensionName === 'EXT_meshopt_compression') e.dispose();
const s = 190 / 0.685;
const top = doc.createNode('ar15').setScale([s, s, s]).setTranslation([0, 22.35, 0]).setRotation([0, -Math.SQRT1_2, 0, Math.SQRT1_2]); // boca hacia +x
const scene = root.listScenes()[0];
for (const c of scene.listChildren()) { scene.removeChild(c); top.addChild(c); }
scene.addChild(top);
await doc.transform(flatten());
for (const n of root.listNodes()) if (n.getMesh()) { const nm = n.getName(); clearNodeTransform(n); n.getMesh().setName(nm); }
await doc.transform(prune({ keepLeaves: true }), quantize(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [+size, +size], quality: 88 }));
await io.write(out, doc);
