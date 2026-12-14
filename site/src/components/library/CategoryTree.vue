<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { BookOpen, ChevronDown, ChevronRight, ChevronUp, FileCode2, FileText, Folder, PanelLeftClose, PanelLeftOpen, Star } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { highlightSegments } from '@/composables/useLibrarySearch'
import type { SkillFile, VisibleCategory } from '@/types/skills'

const props = defineProps<{
  collapsed: boolean
  categories: VisibleCategory[]
  selectedPath: string | null
  favorites: string[]
  favoritesOnly: boolean
  filtering: boolean
  highlightTerm: string
}>()

const emit = defineEmits<{
  selectFile: [path: string]
  toggleSidebar: []
  toggleFavorites: []
}>()

const expandedCategories = shallowRef(new Set<string>())
const expandedSkills = shallowRef(new Set<string>())
const closedFolders = shallowRef(new Set<string>())

type FileTreeNode = { kind: 'folder'; path: string; name: string; depth: number } | { kind: 'file'; file: SkillFile; depth: number }

function fileTree(dir: string, files: SkillFile[]): FileTreeNode[] {
  type Branch = { folders: Map<string, Branch>; files: SkillFile[] }
  const root: Branch = { folders: new Map(), files: [] }
  for (const file of files) {
    const parts = file.path.slice(dir.length + 1).split('/')
    let branch = root
    for (const part of parts.slice(0, -1)) {
      if (!branch.folders.has(part)) branch.folders.set(part, { folders: new Map(), files: [] })
      branch = branch.folders.get(part)!
    }
    branch.files.push(file)
  }
  const nodes: FileTreeNode[] = []
  function visit(branch: Branch, parent: string, depth: number) {
    for (const file of branch.files) nodes.push({ kind: 'file', file, depth })
    for (const [name, child] of branch.folders) {
      const path = `${parent}/${name}`
      nodes.push({ kind: 'folder', path, name, depth })
      if (!closedFolders.value.has(path)) visit(child, path, depth + 1)
    }
  }
  visit(root, dir, 0)
  return nodes
}

function toggleFolder(path: string) {
  const next = new Set(closedFolders.value)
  if (next.has(path)) next.delete(path)
  else next.add(path)
  closedFolders.value = next
}
const allExpanded = computed(() => closedFolders.value.size === 0 && props.categories.length > 0 && props.categories.every((item) =>
  expandedCategories.value.has(item.category.name)
  && item.skills.every(({ skill }) => expandedSkills.value.has(skill.dir)),
))

watch(() => props.selectedPath, (path) => {
  if (!path) return
  const match = props.categories.flatMap((category) => category.skills.map((item) => ({ category, ...item })))
    .find((item) => item.files.some((file) => file.path === path))
  if (!match) return
  expandedCategories.value = new Set(expandedCategories.value).add(match.category.category.name)
  expandedSkills.value = new Set(expandedSkills.value).add(match.skill.dir)
  closedFolders.value = new Set([...closedFolders.value].filter((folder) => !path.startsWith(`${folder}/`)))
}, { immediate: true })

watch(() => [props.categories, props.filtering] as const, ([categories, filtering]) => {
  if (!filtering) return
  closedFolders.value = new Set()
  expandedCategories.value = new Set([
    ...expandedCategories.value,
    ...categories.map(({ category }) => category.name),
  ])
  expandedSkills.value = new Set([
    ...expandedSkills.value,
    ...categories.flatMap(({ skills }) => skills.map(({ skill }) => skill.dir)),
  ])
}, { immediate: true })

function toggleCategory(name: string) {
  const next = new Set(expandedCategories.value)
  if (next.has(name)) next.delete(name)
  else next.add(name)
  expandedCategories.value = next
}

function toggleSkill(dir: string) {
  const next = new Set(expandedSkills.value)
  if (next.has(dir)) next.delete(dir)
  else next.add(dir)
  expandedSkills.value = next
}

function toggleAll() {
  const collapse = allExpanded.value
  expandedCategories.value = collapse
    ? new Set()
    : new Set(props.categories.map((item) => item.category.name))
  expandedSkills.value = collapse
    ? new Set()
    : new Set(props.categories.flatMap((item) => item.skills.map(({ skill }) => skill.dir)))
  closedFolders.value = new Set()
}
</script>

<template>
  <aside class="sidebar" :class="{ 'sidebar-collapsed': collapsed }" aria-label="Skill 目录">
    <div v-show="!collapsed" class="sidebar-head">
      <h1 class="sidebar-title">资源目录</h1>
      <div class="sidebar-subtitle">按场景探索可复用的能力与参考资料。</div>
      <div class="sidebar-actions">
        <Tooltip>
          <TooltipTrigger as-child>
            <Button
              size="icon"
              :variant="favoritesOnly ? 'default' : 'outline'"
              class="icon-control favorite-filter"
              :aria-label="favoritesOnly ? '显示全部文件' : '只显示收藏文件'"
              :aria-pressed="favoritesOnly"
              @click="emit('toggleFavorites')"
            >
              <Star :size="15" :fill="favoritesOnly ? 'currentColor' : 'none'" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">{{ favoritesOnly ? '显示全部文件' : `查看收藏（${favorites.length}）` }}</TooltipContent>
        </Tooltip>
        <span class="favorite-count">{{ favorites.length }} 项收藏</span>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button size="icon-sm" variant="ghost" class="ml-auto" :aria-label="allExpanded ? '全部收起' : '全部展开'" @click="toggleAll">
              <ChevronDown v-if="!allExpanded" aria-hidden="true" />
              <ChevronUp v-else aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{{ allExpanded ? '全部收起' : '全部展开' }}</TooltipContent>
        </Tooltip>
      </div>
    </div>

    <ScrollArea v-show="!collapsed" class="tree-scroll">
      <div v-if="categories.length" class="tree-list">
        <section v-for="{ category, skills } in categories" :key="category.name" class="tree-category">
          <Button
            variant="ghost"
            class="tree-row tree-category-button"
            :aria-expanded="expandedCategories.has(category.name)"
            @click="toggleCategory(category.name)"
          >
            <ChevronDown v-if="expandedCategories.has(category.name)" :size="14" />
            <ChevronRight v-else :size="14" />
            <Folder :size="14" class="category-icon" aria-hidden="true" />
            <span class="tree-label">{{ category.title || category.name }}</span>
            <span class="tree-count">{{ skills.length }}</span>
          </Button>

          <div v-if="expandedCategories.has(category.name)" class="tree-category-content">
            <div v-for="{ skill, files } in skills" :key="skill.dir" class="tree-skill">
              <Tooltip>
                <TooltipTrigger as-child>
                  <Button
                    variant="ghost"
                    class="tree-row tree-skill-button"
                    :aria-expanded="expandedSkills.has(skill.dir)"
                    @click="() => { toggleSkill(skill.dir); const main = skill.files.find((file) => file.name === 'SKILL.md') ?? skill.files[0]; if (main) emit('selectFile', main.path) }"
                  >
                    <ChevronDown v-if="expandedSkills.has(skill.dir)" :size="13" />
                    <ChevronRight v-else :size="13" />
                    <BookOpen :size="14" class="skill-icon" />
                    <span class="tree-label"><template v-for="(segment, index) in highlightSegments(skill.name, highlightTerm)" :key="index"><mark v-if="segment.hit">{{ segment.text }}</mark><template v-else>{{ segment.text }}</template></template></span>
                    <Badge v-if="skill.platform && skill.platform !== 'all'" variant="outline" class="tree-platform-badge">{{ skill.platform === 'windows' ? 'win' : skill.platform }}</Badge>
                    <span class="tree-count">{{ files.length }}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right"><span class="break-all">{{ skill.name }}</span></TooltipContent>
              </Tooltip>

              <div v-if="expandedSkills.has(skill.dir)" class="tree-files">
                <template v-for="node in fileTree(skill.dir, files)" :key="node.kind === 'file' ? node.file.path : node.path">
                <Button
                  v-if="node.kind === 'folder'"
                  variant="ghost"
                  class="tree-row tree-folder-button !justify-start"
                  :style="{ paddingLeft: `${24 + node.depth * 16}px` }"
                  :aria-expanded="!closedFolders.has(node.path)"
                  :title="node.path"
                  @click="toggleFolder(node.path)"
                >
                  <ChevronDown v-if="!closedFolders.has(node.path)" :size="13" />
                  <ChevronRight v-else :size="13" />
                  <Folder :size="13" aria-hidden="true" />
                  <span class="tree-label">{{ node.name }}</span>
                </Button>
                <Button
                  v-else
                  variant="ghost"
                  class="tree-row tree-file-button !justify-start"
                  :style="{ paddingLeft: `${24 + node.depth * 16}px` }"
                  :class="{ 'tree-file-active': selectedPath === node.file.path }"
                  :aria-current="selectedPath === node.file.path ? 'page' : undefined"
                  :title="node.file.path"
                  @click="emit('selectFile', node.file.path)"
                >
                  <FileText v-if="node.file.lang === 'markdown'" :size="13" />
                  <FileCode2 v-else :size="13" />
                  <span class="tree-label"><template v-for="(segment, index) in highlightSegments(node.file.name, highlightTerm)" :key="index"><mark v-if="segment.hit">{{ segment.text }}</mark><template v-else>{{ segment.text }}</template></template></span>
                  <Star v-if="favorites.includes(node.file.path)" :size="12" class="tree-favorite" fill="currentColor" />
                </Button>
                </template>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div v-else class="empty-tree" role="status">
        <Folder :size="20" class="mx-auto mb-2 opacity-50" />
        {{ favoritesOnly && !favorites.length ? '还没有收藏内容' : '没有找到匹配内容' }}
      </div>
    </ScrollArea>
    <div class="sidebar-footer">
      <Tooltip>
        <TooltipTrigger as-child>
          <Button variant="ghost" size="icon" :aria-label="collapsed ? '展开侧边栏' : '收起侧边栏'" :aria-expanded="!collapsed" @click="emit('toggleSidebar')">
            <PanelLeftOpen v-if="collapsed" />
            <PanelLeftClose v-else />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">{{ collapsed ? '展开侧边栏' : '收起侧边栏' }}</TooltipContent>
      </Tooltip>
    </div>
  </aside>
</template>
