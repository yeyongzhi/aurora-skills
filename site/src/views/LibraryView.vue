<script setup lang="ts">
import { computed, onMounted, onUnmounted, shallowRef, watch } from 'vue'
import { toast } from 'vue-sonner'
import CategoryTree from '@/components/library/CategoryTree.vue'
import LibraryHeader from '@/components/library/LibraryHeader.vue'
import ReaderPanel from '@/components/library/ReaderPanel.vue'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useFavorites } from '@/composables/useFavorites'
import { useLibrarySearch } from '@/composables/useLibrarySearch'
import { useTheme } from '@/composables/useTheme'
import { copyText } from '@/composables/useClipboard'
import { useLibraryStore } from '@/stores/library'

const sidebarCollapsed = shallowRef(false)
const library = useLibraryStore()
const { favorites, toggleFavorite } = useFavorites()
const { query, favoritesOnly, visibleCategories, resultSummary, highlightTerm } = useLibrarySearch(library.categories, favorites)
const { theme, toggleTheme } = useTheme()
const currentIsFavorite = computed(() => Boolean(library.selectedPath && favorites.value.includes(library.selectedPath)))

function onHashChange() {
  if (!window.location.hash) {
    // 前进/后退清掉了 hash：回到欢迎页，避免残留过期选中。
    library.clearSelection()
    return
  }
  try {
    const path = decodeURIComponent(window.location.hash.slice(1))
    library.selectFile(path, false)
  } catch {
    // Ignore malformed hash fragments.
  }
}

function onKeyDown(event: KeyboardEvent) {
  const target = event.target
  const isTyping = target instanceof HTMLElement && (
    target.matches('input, textarea, [contenteditable="true"]')
  )

  if (event.key === '/' && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault()
    document.getElementById('library-search')?.focus()
  } else if (event.key === 'Escape' && document.activeElement?.id === 'library-search') {
    query.value = ''
    document.getElementById('library-search')?.blur()
  } else if (event.altKey && event.key === 'ArrowLeft') {
    event.preventDefault()
    library.selectAdjacent(-1)
  } else if (event.altKey && event.key === 'ArrowRight') {
    event.preventDefault()
    library.selectAdjacent(1)
  }
}

function changeTheme() {
  toggleTheme()
  toast.info(`已切换到${theme.value === 'dark' ? '深色' : '浅色'}模式`)
}

function toggleFavoritesFilter() {
  favoritesOnly.value = !favoritesOnly.value
  toast.info(favoritesOnly.value ? `已筛选收藏 · ${favorites.value.length} 项` : '已显示全部文件')
}

function toggleCurrentFavorite() {
  if (!library.selectedPath) return
  const wasFavorite = currentIsFavorite.value
  toggleFavorite(library.selectedPath)
  toast[wasFavorite ? 'info' : 'success'](wasFavorite ? '已取消收藏' : '已加入收藏')
}

let copyTimer: ReturnType<typeof setTimeout> | undefined
let nameCopyTimer: ReturnType<typeof setTimeout> | undefined
const isCopied = shallowRef(false)
const isNameCopied = shallowRef(false)

async function copyCurrentFile() {
  if (!library.currentFile || !await copyText(library.currentFile.content)) return
  isCopied.value = true
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => { isCopied.value = false }, 1500)
  toast.success('复制成功', { description: '文件内容已复制到剪贴板。' })
}

async function copyCurrentSkillName() {
  const name = library.currentSkill?.dir.split('/').filter(Boolean).pop()?.toLowerCase()
  if (!name || !await copyText(name)) return
  isNameCopied.value = true
  if (nameCopyTimer) clearTimeout(nameCopyTimer)
  nameCopyTimer = setTimeout(() => { isNameCopied.value = false }, 1500)
  toast.success('名称已复制', { description: name })
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  document.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', onHashChange)
  document.removeEventListener('keydown', onKeyDown)
  if (copyTimer) clearTimeout(copyTimer)
  if (nameCopyTimer) clearTimeout(nameCopyTimer)
})

watch(() => library.currentFile?.path, (path) => {
  isCopied.value = false
  isNameCopied.value = false
  document.title = path
    ? `${library.currentSkill?.name ?? 'Skill'} · aurora-skills`
    : 'aurora-skills · Skill 浏览器'
}, { immediate: true })

function reloadPage() {
  window.location.reload()
}
</script>

<template>
  <TooltipProvider>
  <div v-if="library.loadError" class="data-error" role="alert">
    <h2>站点数据加载失败</h2>
    <p>{{ library.loadError }}</p>
    <p>本地预览请先运行 <code>python scripts/build-site.py</code>，再刷新页面；如在线上站点出现此错误，请在 GitHub 反馈。</p>
    <Button variant="outline" @click="reloadPage">刷新页面</Button>
  </div>
  <div v-else class="library-shell">
    <LibraryHeader v-model:query="query" :stats="library.stats" :theme="theme" :current-skill="library.currentSkill" :result-summary="resultSummary" @toggle-theme="changeTheme" />
    <div class="workspace" :class="{ 'workspace-sidebar-collapsed': sidebarCollapsed }">
      <CategoryTree
        :collapsed="sidebarCollapsed"
        @toggle-sidebar="sidebarCollapsed = !sidebarCollapsed"
        :categories="visibleCategories"
        :selected-path="library.selectedPath"
        :favorites="favorites"
        :favorites-only="favoritesOnly"
        :filtering="Boolean(query.trim() || favoritesOnly)"
        :highlight-term="highlightTerm"
        @select-file="library.selectFile"
        @toggle-favorites="toggleFavoritesFilter"
      />
      <main class="workspace-main">
        <ReaderPanel
          :sidebar-collapsed="sidebarCollapsed"
          @expand-sidebar="sidebarCollapsed = false"
          :file="library.currentFile"
          :skill="library.currentSkill"
          :mode="library.mode"
          :is-favorite="currentIsFavorite"
          :copied="isCopied"
          :name-copied="isNameCopied"
          :previous-file="library.previousFile"
          :next-file="library.nextFile"
          @change-mode="library.setMode"
          @toggle-favorite="toggleCurrentFavorite"
          @copy="copyCurrentFile"
          @copy-name="copyCurrentSkillName"
          @navigate="library.selectFile"
        />
      </main>
    </div>
    <Toaster :theme="theme" position="top-center" />
  </div>
  </TooltipProvider>
</template>
