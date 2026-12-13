import { computed, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import { skillsLoadError, skillsPayload } from '@/data/skills'
import type { Skill } from '@/types/skills'

export const useLibraryStore = defineStore('library', () => {
  // 数据在 payload 解析失败时可能为空；这里统一兜底为空列表，错误信息交给界面渲染。
  const categories = skillsPayload?.categories ?? []
  const allFiles = categories.flatMap((category) =>
    category.skills.flatMap((skill) => skill.files.map((file) => ({ category, skill, file }))),
  )
  const fileByPath = new Map(allFiles.map((entry) => [entry.file.path, entry]))

  function pathFromHash(): string | null {
    if (typeof window === 'undefined' || !window.location.hash) return null
    try {
      const candidate = decodeURIComponent(window.location.hash.slice(1))
      return fileByPath.has(candidate) ? candidate : null
    } catch {
      return null
    }
  }

  function defaultPath(): string | null {
    for (const category of categories) {
      for (const skill of category.skills) {
        const file = skill.files.find((item) => item.name === 'SKILL.md') ?? skill.files[0]
        if (file) return file.path
      }
    }
    return null
  }

  const selectedPath = shallowRef(skillsLoadError ? null : pathFromHash() ?? defaultPath())
  const mode = shallowRef<'render' | 'raw'>('render')
  const currentEntry = computed(() => selectedPath.value ? fileByPath.get(selectedPath.value) ?? null : null)
  const currentFile = computed(() => currentEntry.value?.file ?? null)
  const currentSkill = computed<Skill | null>(() => currentEntry.value?.skill ?? null)
  const currentIndex = computed(() => allFiles.findIndex((entry) => entry.file.path === selectedPath.value))
  const previousFile = computed(() => currentIndex.value > 0 ? allFiles[currentIndex.value - 1]?.file ?? null : null)
  const nextFile = computed(() => currentIndex.value >= 0 ? allFiles[currentIndex.value + 1]?.file ?? null : null)

  // 初始默认选中不产生历史记录；之后每次切换文件都 push 一条，让浏览器前进/后退可用。
  if (selectedPath.value && typeof window !== 'undefined' && !window.location.hash) {
    const initialHash = `#${encodeURIComponent(selectedPath.value)}`
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${initialHash}`)
  }

  function selectFile(path: string, updateHash = true) {
    if (!fileByPath.has(path)) return
    const isSwitch = selectedPath.value !== null && selectedPath.value !== path
    selectedPath.value = path
    const entry = fileByPath.get(path)
    if (entry?.file.binary || !entry?.file.name.endsWith('.md')) mode.value = 'raw'
    else mode.value = 'render'
    if (updateHash && typeof window !== 'undefined') {
      const hash = `#${encodeURIComponent(path)}`
      const url = `${window.location.pathname}${window.location.search}${hash}`
      if (isSwitch) window.history.pushState(null, '', url)
      else window.history.replaceState(null, '', url)
    }
  }

  function clearSelection() {
    selectedPath.value = null
  }

  function setMode(value: 'render' | 'raw') {
    if (value === 'render' && (!currentFile.value?.name.endsWith('.md') || currentFile.value.binary)) return
    mode.value = value
  }

  function selectAdjacent(direction: -1 | 1) {
    const target = direction < 0 ? previousFile.value : nextFile.value
    if (target) selectFile(target.path)
  }

  return {
    categories,
    stats: skillsPayload?.stats ?? { categories: 0, skills: 0, files: 0, templates: 0 },
    allFiles: allFiles.map((entry) => entry.file),
    loadError: skillsLoadError,
    selectedPath,
    mode,
    currentFile,
    currentSkill,
    previousFile,
    nextFile,
    selectFile,
    clearSelection,
    setMode,
    selectAdjacent,
  }
})
