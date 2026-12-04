#!/usr/bin/env node
/**
 * Rassemble les licences jointes à l'installateur (dossier `licences/` des ressources,
 * ouvert par Réglages › À propos › « Licences ») :
 * - LICENSE et NOTICE de Sargo Clip, docs/LICENCES-TIERS.md ;
 * - la licence GPL de FFmpeg et l'offre de code source ;
 * - les avis tiers d'ONNX Runtime ;
 * - le texte de licence de chaque dépendance npm de production.
 *
 * Usage : node scripts/licences.mjs (depuis apps/desktop). Sortie : build/licences/.
 */
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'

const app = resolve(import.meta.dirname, '..')
const root = resolve(app, '..', '..')
const out = join(app, 'build', 'licences')
const require = createRequire(join(app, 'package.json'))

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

copyFileSync(join(root, 'LICENSE'), join(out, 'LICENSE.txt'))
copyFileSync(join(root, 'NOTICE'), join(out, 'NOTICE.txt'))
copyFileSync(join(root, 'docs', 'LICENCES-TIERS.md'), join(out, 'LICENCES-TIERS.md'))

// FFmpeg (GPL v3) : licence du binaire embarqué et offre de code source.
const ffmpegDir = dirname(require.resolve('ffmpeg-static/package.json'))
const ffmpegPkg = JSON.parse(readFileSync(join(ffmpegDir, 'package.json'), 'utf8'))
const ffmpegTag = ffmpegPkg['ffmpeg-static']?.['binary-release-tag'] ?? ''
// Version réelle du binaire téléchargé pour ce système (peut différer de l'étiquette :
// 7.0.2 sous Linux pour l'étiquette b6.1.1).
const ffmpegBin = require('ffmpeg-static')
const versionLine = execFileSync(ffmpegBin, ['-version'], { encoding: 'utf8' }).split('\n')[0]
const ffmpegVersion = /^ffmpeg version n?(\d+(?:\.\d+)*)/.exec(versionLine)?.[1]
if (!ffmpegVersion) throw new Error(`Version de FFmpeg illisible : ${versionLine}`)
for (const f of ['ffmpeg.LICENSE', 'ffmpeg.README']) {
  if (existsSync(join(ffmpegDir, f)))
    copyFileSync(join(ffmpegDir, f), join(out, `FFMPEG-${f.split('.')[1]}.txt`))
}
writeFileSync(
  join(out, 'FFMPEG-SOURCE.txt'),
  `FFmpeg ${ffmpegVersion} — code source

Sargo Clip embarque le programme FFmpeg ${ffmpegVersion} (paquet npm ffmpeg-static ${ffmpegPkg.version},
version des binaires ${ffmpegTag}), distribué sous la licence GNU GPL version 3 (voir FFMPEG-LICENSE.txt).
FFmpeg est un programme séparé, lancé par Sargo Clip en ligne de commande.

Le code source correspondant est publié à côté de chaque installateur, dans la même
version (« release ») GitHub de Sargo Clip :
  https://github.com/https-sargo-app/sargo-clip/releases
fichier ffmpeg-${ffmpegVersion}.tar.xz.

Il est aussi disponible sur le site du projet FFmpeg :
  https://ffmpeg.org/releases/ffmpeg-${ffmpegVersion}.tar.xz

Binaire : ${versionLine}
Origine et options de compilation : voir FFMPEG-README.txt et
  https://github.com/eugeneware/ffmpeg-static/releases/tag/${ffmpegTag}
`,
)

// ONNX Runtime (dépendance de transformers.js) : avis des composants tiers.
let ortNotice = null
try {
  const hf = dirname(require.resolve('@huggingface/transformers/package.json'))
  const ort = dirname(
    createRequire(join(hf, 'package.json')).resolve('onnxruntime-node/package.json'),
  )
  const name = readdirSync(ort).find((f) => /^ThirdPartyNotices/i.test(f))
  if (name) ortNotice = join(ort, name)
} catch {
  // Module introuvable : on renvoie vers l'avis publié par le projet.
}
if (ortNotice) copyFileSync(ortNotice, join(out, 'ONNXRUNTIME-ThirdPartyNotices.txt'))
else
  writeFileSync(
    join(out, 'ONNXRUNTIME-ThirdPartyNotices.txt'),
    `ONNX Runtime (MIT) — avis des composants tiers :
  https://github.com/microsoft/onnxruntime/blob/main/ThirdPartyNotices.txt
`,
  )

// MediaPipe Tasks Vision (détourage de la bulle caméra) : intégré au code de l'interface par
// le bundler, il n'apparaît pas parmi les dépendances de production.
const mediapipePkg = JSON.parse(
  readFileSync(join(app, 'node_modules', '@mediapipe', 'tasks-vision', 'package.json'), 'utf8'),
)
writeFileSync(
  join(out, 'MEDIAPIPE.txt'),
  `MediaPipe Tasks Vision ${mediapipePkg.version} et modèle « Selfie Segmenter »
Copyright The MediaPipe Authors — licence Apache 2.0 (texte : LICENSE.txt).

Sargo Clip intègre le module WebAssembly de MediaPipe Tasks Vision (paquet npm
@mediapipe/tasks-vision ${mediapipePkg.version}) et le modèle « selfie_segmenter » (float16),
pour détourer la personne filmée dans la bulle caméra. Tout s'exécute sur l'ordinateur.

Code source : https://github.com/google-ai-edge/mediapipe
Avis des composants tiers du module WebAssembly (TensorFlow Lite, XNNPACK…) :
  https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE
Fiche du modèle : https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter
`,
)

// uiohook-napi (clics surlignés) : liaison MIT autour de libuiohook (LGPL v3), compilée dans
// le module natif livré hors de l'archive asar.
const uiohookPkg = JSON.parse(
  readFileSync(join(app, 'node_modules', 'uiohook-napi', 'package.json'), 'utf8'),
)
writeFileSync(
  join(out, 'UIOHOOK.txt'),
  `uiohook-napi ${uiohookPkg.version} et libuiohook — clics surlignés

Sargo Clip utilise le module natif uiohook-napi ${uiohookPkg.version} (licence MIT, texte dans
LICENCES-NPM.txt) pour repérer les clics de souris pendant un enregistrement. Ce module contient
la bibliothèque libuiohook (Copyright (C) 2006-2023 Alexander Barker), distribuée sous la licence
GNU LGPL version 3 : https://www.gnu.org/licenses/lgpl-3.0.html

Le module est livré hors de l'archive de l'application (dossier app.asar.unpacked/node_modules/
uiohook-napi) : il peut être remplacé par une version recompilée de libuiohook.

Code source :
  uiohook-napi : https://github.com/SnosMe/uiohook-napi (dossier libuiohook inclus)
  libuiohook : https://github.com/kwhat/libuiohook
`,
)

// Dépendances npm de production.
// Lancé par `pnpm …` : npm_execpath désigne pnpm (script Node). Sous Windows, « pnpm » seul
// est un pnpm.cmd qu'execFileSync ne sait pas lancer sans shell.
const pnpmScript = process.env['npm_execpath']
const licenseArgs = ['licenses', 'list', '--prod', '--json']
const [pnpmCmd, pnpmArgs] =
  pnpmScript && /\.[cm]?js$/.test(pnpmScript)
    ? [process.execPath, [pnpmScript, ...licenseArgs]]
    : [pnpmScript || 'pnpm', licenseArgs]
const raw = execFileSync(pnpmCmd, pnpmArgs, {
  cwd: app,
  shell: process.platform === 'win32' && pnpmCmd === 'pnpm',
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
})
const byLicense = JSON.parse(raw)
const packages = Object.values(byLicense)
  .flat()
  .sort((a, b) => a.name.localeCompare(b.name))
const parts = []
for (const p of packages) {
  const dir = p.paths?.[0]
  const file =
    dir && existsSync(dir) ? readdirSync(dir).find((f) => /^(licen[cs]e|copying)/i.test(f)) : null
  const text = file ? readFileSync(join(dir, file), 'utf8').trim() : `Licence : ${p.license}`
  parts.push(
    `${'='.repeat(78)}\n${p.name} ${p.versions.join(', ')} — ${p.license}\n${p.homepage ?? ''}\n${'='.repeat(78)}\n\n${text}\n`,
  )
}
writeFileSync(
  join(out, 'LICENCES-NPM.txt'),
  `Licences des modules npm inclus dans Sargo Clip (${packages.length} modules)\n\n${parts.join('\n')}`,
)
console.log(`Licences rassemblées dans ${out} (${packages.length} modules npm).`)
