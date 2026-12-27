#!/usr/bin/env node
/**
 * extract-docx-exam.mjs
 *
 * 解包高考真题 .docx 文件到指定临时输出目录，提取：
 * 1) word/media/* 全部嵌入图片
 * 2) 按文档出现顺序排列的段落文本与关联图片文件名 manifest.json
 *
 * 用法：
 *   node scripts/extract-docx-exam.mjs "<docxPath>" "<outDir>"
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
import { basename, join, resolve } from 'node:path'

function usageAndExit() {
  console.error('用法: node scripts/extract-docx-exam.mjs "<docxPath>" "<outDir>"')
  process.exit(1)
}

function decodeXmlEntities(str) {
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

function parseRelationships(relsXml) {
  const map = {}
  const relRegex = /<Relationship\b[^>]*>/g
  let m
  while ((m = relRegex.exec(relsXml)) !== null) {
    const tag = m[0]
    const idMatch = /\bId="([^"]+)"/.exec(tag)
    const targetMatch = /\bTarget="([^"]+)"/.exec(tag)
    if (idMatch && targetMatch) {
      map[idMatch[1]] = targetMatch[1].replace(/^\/+/, '')
    }
  }
  return map
}

function parseParagraphs(documentXml, relsMap) {
  const items = []
  const paraRegex = /<w:p\b[^>]*>([\s\S]*?)<\/w:p>/g
  let pm
  let index = 0
  while ((pm = paraRegex.exec(documentXml)) !== null) {
    const body = pm[1]
    const textParts = []
    const textRegex = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g
    let tm
    while ((tm = textRegex.exec(body)) !== null) {
      textParts.push(decodeXmlEntities(tm[1]))
    }

    const images = []
    const rIdRegex = /(?:r:embed|r:id)="(rId\d+)"/g
    let rm
    while ((rm = rIdRegex.exec(body)) !== null) {
      const target = relsMap[rm[1]]
      if (target && target.includes('media/')) {
        images.push({ rId: rm[1], target, file: basename(target) })
      }
    }

    const text = textParts.join('').trim()
    if (text || images.length > 0) {
      items.push({ index: index++, text, images })
    }
  }
  return items
}

function main() {
  const [, , rawDocxPath, rawOutDir] = process.argv
  if (!rawDocxPath || !rawOutDir) usageAndExit()

  const docxPath = resolve(rawDocxPath)
  const outDir = resolve(rawOutDir)
  if (!existsSync(docxPath)) {
    console.error(`❌ 找不到文件: ${docxPath}`)
    process.exit(1)
  }

  const zipCopy = join(outDir, '_source.zip')
  const unpackDir = join(outDir, '_unpacked')
  const mediaOutDir = join(outDir, 'media')

  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(unpackDir, { recursive: true })
  mkdirSync(mediaOutDir, { recursive: true })
  copyFileSync(docxPath, zipCopy)

  if (process.platform === 'win32') {
    execFileSync(
      'powershell.exe',
      [
        '-NoProfile',
        '-Command',
        `Expand-Archive -LiteralPath '${zipCopy.replace(/'/g, "''")}' -DestinationPath '${unpackDir.replace(/'/g, "''")}' -Force`,
      ],
      { stdio: 'inherit' },
    )
  } else {
    execFileSync('unzip', ['-q', '-o', zipCopy, '-d', unpackDir], { stdio: 'inherit' })
  }

  const docXmlPath = join(unpackDir, 'word', 'document.xml')
  const relsXmlPath = join(unpackDir, 'word', '_rels', 'document.xml.rels')
  if (!existsSync(docXmlPath)) {
    console.error('❌ 解包后未找到 word/document.xml，请确认输入为标准 .docx 文件')
    process.exit(1)
  }

  const relsMap = existsSync(relsXmlPath)
    ? parseRelationships(readFileSync(relsXmlPath, 'utf8'))
    : {}
  const documentXml = readFileSync(docXmlPath, 'utf8')
  const paragraphs = parseParagraphs(documentXml, relsMap)

  const unpackedMediaDir = join(unpackDir, 'word', 'media')
  const mediaFiles = []
  if (existsSync(unpackedMediaDir)) {
    for (const file of readdirSync(unpackedMediaDir).sort()) {
      copyFileSync(join(unpackedMediaDir, file), join(mediaOutDir, file))
      mediaFiles.push(file)
    }
  }

  const manifest = {
    sourceDocx: docxPath,
    extractedAt: new Date().toISOString(),
    mediaCount: mediaFiles.length,
    mediaFiles,
    paragraphCount: paragraphs.length,
    paragraphs,
  }

  const manifestPath = join(outDir, 'manifest.json')
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8')
  console.log(`✅ 提取完成: ${mediaFiles.length} 个媒体文件, ${paragraphs.length} 个段落 -> ${manifestPath}`)
}

main()
