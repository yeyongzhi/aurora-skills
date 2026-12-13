import bundleSource from '../../data/skills.js?raw'
import type { SkillsPayload } from '@/types/skills'

const bundlePrefix = 'window.__SKILLS__ = '
const bundleContent = bundleSource.trim()

// 数据异常时不让模块顶层 throw（那会白屏），而是捕获后交给界面渲染友好错误。
let parsed: SkillsPayload | null = null
let loadError: string | null = null

try {
  if (!bundleContent.startsWith(bundlePrefix) || !bundleContent.endsWith(';')) {
    throw new Error('站点技能数据格式无效。')
  }
  const candidate = JSON.parse(bundleContent.slice(bundlePrefix.length, -1)) as SkillsPayload
  if (candidate.schemaVersion !== 1 || !Array.isArray(candidate.categories)) {
    throw new Error('站点技能数据版本不受支持。')
  }
  parsed = candidate
} catch (error) {
  loadError = error instanceof Error ? error.message : '站点技能数据无法加载。'
  console.error('[aurora-skills] 站点数据加载失败：', loadError)
}

export const skillsPayload = parsed
export const skillsLoadError = loadError
