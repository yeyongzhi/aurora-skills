<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import AppearanceSettings from './AppearanceSettings.vue'
import { History, Moon, Settings, Sun } from '@lucide/vue'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
} from 'reka-ui'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ScrollBar } from '@/components/ui/scroll-area'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { skillsPayload } from '@/data/skills'
import { REPO_URL } from '@/lib/repo'
import type { ThemeMode } from '@/composables/useTheme'
import type { Skill, SkillStats } from '@/types/skills'

const baseUrl = import.meta.env.BASE_URL

defineProps<{
  stats: SkillStats
  theme: ThemeMode
  currentSkill: Skill | null
  resultSummary: string | null
}>()

const query = defineModel<string>('query', { required: true })
const emit = defineEmits<{ toggleTheme: [] }>()
const isChangelogOpen = shallowRef(false)
const isSettingsOpen = shallowRef(false)

const skillEntries = computed(() => (skillsPayload?.categories ?? [])
  .filter((category) => !category.meta)
  .flatMap((category) => category.skills.map((skill) => ({
    ...skill,
    categoryTitle: category.title,
  }))))
</script>

<template>
  <DialogRoot v-model:open="isChangelogOpen">
  <header class="topbar">
    <a class="brand" :href="baseUrl" aria-label="aurora-skills 首页">
      <span class="brand-mark" aria-hidden="true">A</span>
      <span>
        <span class="brand-name">aurora-skills</span>
        <span class="brand-caption">Curated skill library</span>
      </span>
    </a>

    <div class="topbar-search">
      <Input id="library-search" v-model="query" placeholder="搜索名称、标签或内容…" aria-label="搜索技能库" />
    <div class="topbar-stats" aria-live="polite">
      <span v-if="resultSummary">{{ resultSummary }}</span>
      <template v-else>
        {{ stats.categories }} 个分类 <span aria-hidden="true">·</span>
        {{ stats.skills }} 个 skill <span aria-hidden="true">·</span>
        {{ stats.files }} 个文件<span v-if="stats.templates"> <span aria-hidden="true">·</span> {{ stats.templates }} 个模板</span>
      </template>
    </div>
      <kbd class="shortcut-key">/</kbd>
    </div>



    <div class="topbar-actions">
    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="outline" size="icon" aria-label="更新日志" @click="isChangelogOpen = true">
          <History :size="16" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>更新日志</TooltipContent>
    </Tooltip>

    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="outline" size="icon" class="icon-control" :aria-label="theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'" @click="emit('toggleTheme')">
          <Sun v-if="theme === 'dark'" :size="16" />
          <Moon v-else :size="16" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{{ theme === 'dark' ? '切换到浅色模式' : '切换到深色模式' }}</TooltipContent>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="outline" size="icon" aria-label="设置" @click="isSettingsOpen = true">
          <Settings :size="16" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>设置</TooltipContent>
    </Tooltip>

    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="outline" size="icon" as-child>
          <a
            :href="REPO_URL"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="前往 GitHub"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
          </a>
        </Button>
      </TooltipTrigger>
      <TooltipContent>前往 GitHub</TooltipContent>
    </Tooltip>
    </div>
  </header>
  <DialogPortal>
    <DialogOverlay class="changelog-overlay" />
    <DialogContent class="changelog-dialog">
      <div class="changelog-dialog-header">
        <div>
          <DialogTitle class="changelog-title">更新日志</DialogTitle>
          <DialogDescription class="changelog-description">全部 {{ skillEntries.length }} 个 Skill 的创建、更新与用途</DialogDescription>
        </div>
        <DialogClose as-child>
          <Button variant="ghost" size="icon" aria-label="关闭更新日志">×</Button>
        </DialogClose>
      </div>
      <ScrollArea class="changelog-scroll">
        <table class="changelog-table">
          <thead>
            <tr>
              <th scope="col">序号</th>
              <th scope="col">标题</th>
              <th scope="col">作用</th>
              <th scope="col">创建日期</th>
              <th scope="col">更新日期</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(skill, index) in skillEntries" :key="skill.dir" :class="{ 'is-current-skill': skill.dir === currentSkill?.dir }">
              <td>{{ index + 1 }}</td>
              <td>
                <strong>{{ skill.title }}</strong>
                <span class="changelog-skill-category">{{ skill.categoryTitle }} · {{ skill.name }}</span>
              </td>
              <td>{{ skill.description }}</td>
              <td>{{ skill.createdAt || '—' }}</td>
              <td>{{ skill.updatedAt || '—' }}</td>
            </tr>
          </tbody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </DialogContent>
  </DialogPortal>
  </DialogRoot>
  <DialogRoot v-model:open="isSettingsOpen">
    <DialogPortal>
      <DialogOverlay class="changelog-overlay" />
      <DialogContent class="changelog-dialog appearance-dialog">
        <div class="changelog-dialog-header">
          <div>
            <DialogTitle class="changelog-title">设置</DialogTitle>
            <DialogDescription class="changelog-description">调整技能库的显示偏好</DialogDescription>
          </div>
          <DialogClose as-child>
            <Button variant="ghost" size="icon" aria-label="关闭设置">×</Button>
          </DialogClose>
        </div>
        <AppearanceSettings />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
