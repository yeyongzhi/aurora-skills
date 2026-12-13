import { computed, shallowRef, type Ref } from 'vue'
import type { Skill, SkillCategory, SkillFile, VisibleCategory } from '@/types/skills'

// 每个文件/技能的搜索文本只计算一次（WeakMap 以对象身份缓存），避免每次按键都重新拼接全部内容。
const skillTextCache = new WeakMap<Skill, string>()
function skillSearchText(category: SkillCategory, skill: Skill): string {
  let text = skillTextCache.get(skill)
  if (text === undefined) {
    text = [category.name, category.title, skill.name, skill.title, skill.description, ...skill.tags]
      .join(' ').toLocaleLowerCase()
    skillTextCache.set(skill, text)
  }
  return text
}

const fileTextCache = new WeakMap<SkillFile, string>()
function fileSearchText(file: SkillFile): string {
  let text = fileTextCache.get(file)
  if (text === undefined) {
    text = [file.name, file.path, file.content].join(' ').toLocaleLowerCase()
    fileTextCache.set(file, text)
  }
  return text
}

function skillScore(category: SkillCategory, skill: Skill, term: string): number {
  if (skill.name.toLocaleLowerCase().includes(term)) return 3
  if (skill.title.toLocaleLowerCase().includes(term)) return 2
  if (skillSearchText(category, skill).includes(term)) return 1
  return 0
}

function fileScore(file: SkillFile, term: string): number {
  if (file.name.toLocaleLowerCase().includes(term)) return 3
  if (file.path.toLocaleLowerCase().includes(term)) return 2
  if (fileSearchText(file).includes(term)) return 1
  return 0
}

/** 无子串命中时的模糊兜底：按字符顺序匹配，容忍跳字与笔误。 */
function isSubsequence(term: string, text: string): boolean {
  let index = 0
  for (const char of text) {
    if (char === term[index]) index++
    if (index === term.length) return true
  }
  return index === term.length
}

export interface TextSegment {
  text: string
  hit: boolean
}

/** 把文本按命中位置切段，供目录树高亮渲染；term 为空或未命中时返回整段原文。 */
export function highlightSegments(text: string, term: string): TextSegment[] {
  if (!term) return [{ text, hit: false }]
  const segments: TextSegment[] = []
  const lower = text.toLocaleLowerCase()
  let cursor = 0
  for (;;) {
    const index = lower.indexOf(term, cursor)
    if (index < 0) {
      segments.push({ text: text.slice(cursor), hit: false })
      break
    }
    if (index > cursor) segments.push({ text: text.slice(cursor, index), hit: false })
    segments.push({ text: text.slice(index, index + term.length), hit: true })
    cursor = index + term.length
  }
  return segments
}

export function useLibrarySearch(categories: SkillCategory[], favorites: Ref<string[]>) {
  const query = shallowRef('')
  const favoritesOnly = shallowRef(false)
  const isFuzzy = shallowRef(false)

  const visibleCategories = computed<VisibleCategory[]>(() => {
    const term = query.value.trim().toLocaleLowerCase()
    const favoritePaths = new Set(favorites.value)
    isFuzzy.value = false
    if (!term) {
      return categories.map((category) => ({
        category,
        skills: category.skills
          .map((skill) => ({ skill, files: skill.files.filter((file) => !favoritesOnly.value || favoritePaths.has(file.path)) }))
          .filter(({ files }) => files.length > 0),
      })).filter(({ skills }) => skills.length > 0)
    }

    const matched = categories.flatMap((category) => {
      const skills = category.skills.flatMap((skill) => {
        const score = skillScore(category, skill, term)
        const skillMatches = score > 0
        const files = skill.files
          .filter((file) => {
            if (favoritesOnly.value && !favoritePaths.has(file.path)) return false
            if (skillMatches) return true
            return fileScore(file, term) > 0
          })
        if (!files.length) return []
        // 技能未直接命中时按文件命中强度排序，让更相关的文件排在前面。
        const ranked = skillMatches ? files : [...files].sort((a, b) => fileScore(b, term) - fileScore(a, term))
        return [{ skill, files: ranked, score }]
      })
      if (!skills.length) return []
      skills.sort((a, b) => b.score - a.score)
      return [{ category, skills }]
    })

    if (matched.reduce((sum, entry) => sum + entry.skills.reduce((count, { files }) => count + files.length, 0), 0) > 0) {
      return matched
    }

    // 模糊兜底：只在名称与标题上做次序匹配，避免整库内容扫描。
    isFuzzy.value = true
    return categories.flatMap((category) => {
      const skills = category.skills.flatMap((skill) => {
        const skillMatches = isSubsequence(term, skill.name.toLocaleLowerCase()) || isSubsequence(term, skill.title.toLocaleLowerCase())
        const files = skill.files.filter((file) => {
          if (favoritesOnly.value && !favoritePaths.has(file.path)) return false
          if (skillMatches) return true
          return isSubsequence(term, file.name.toLocaleLowerCase())
        })
        return files.length ? [{ skill, files, score: 0 }] : []
      })
      return skills.length ? [{ category, skills }] : []
    })
  })

  const matchedFileCount = computed(() => visibleCategories.value.reduce(
    (sum, entry) => sum + entry.skills.reduce((count, { files }) => count + files.length, 0),
    0,
  ))

  const resultSummary = computed(() => {
    const term = query.value.trim()
    if (!term) return null
    const count = matchedFileCount.value
    if (!count) return '无匹配结果'
    return isFuzzy.value ? `模糊匹配到 ${count} 个文件` : `${count} 个文件匹配`
  })

  const highlightTerm = computed(() => query.value.trim())

  return { query, favoritesOnly, visibleCategories, resultSummary, highlightTerm }
}
