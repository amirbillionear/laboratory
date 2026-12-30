#!/usr/bin/env bash
# Run from the repository root to regenerate the self-hosted scene dependencies.
set -eu
dest="$PWD/public/scene"
mkdir -p "$dest"
work=$(mktemp -d)
cp index.html "$work"
cd "$work"
npm install --no-audit --no-fund --ignore-scripts three@0.187.0 @dimforge/rapier3d@0.21.0 esbuild@0.25.12
rapier=node_modules/@dimforge/rapier3d
cp "$rapier/rapier_wasm3d_bg.wasm" "$dest/physics.wasm"
cp "$rapier/LICENSE" "$dest/rapier-license.txt"
cp node_modules/three/LICENSE "$dest/three-license.txt"
# Bind the original WASM exports after loading the binary in parallel with JS.
sed -i '/^import /d;/^__wbg_set_wasm(wasm);/d' "$rapier/rapier_wasm3d.js"
names=$(grep -oE 'THREE\.[A-Za-z0-9_]+' index.html | cut -d. -f2 | sort -u | paste -sd, -)
echo "export {$names} from 'three';" > entry.js
for pass in EffectComposer RenderPass BokehPass UnrealBloomPass ShaderPass OutputPass; do
  echo "export {$pass} from 'three/addons/postprocessing/$pass.js';" >>entry.js
done
cat >>entry.js <<'JS'
import * as bindings from './node_modules/@dimforge/rapier3d/rapier_wasm3d_bg.js';
import { World, RigidBodyDesc, ColliderDesc, ActiveEvents, EventQueue } from '@dimforge/rapier3d';
export async function physics(response) {
  if (!response.ok) throw Error('Could not load physics');
  const imports = {'./rapier_wasm3d_bg.js':bindings};
  const result = WebAssembly.instantiateStreaming && response.headers.get('content-type')?.includes('application/wasm')
    ? await WebAssembly.instantiateStreaming(response,imports)
    : await WebAssembly.instantiate(await response.arrayBuffer(),imports);
  bindings.__wbg_set_wasm(result.instance.exports);
  return {World, RigidBodyDesc, ColliderDesc, ActiveEvents, EventQueue};
}
JS
node_modules/.bin/esbuild entry.js --bundle --format=esm --minify --outfile="$dest/scene.js"
