<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { themeColors, fontSizes, radiusSizes, useTheme } from '@/composables/useTheme'
const { mode, color, fontSize, radius } = useTheme()
const modes = [{ value: 'light', label: '亮色' }, { value: 'dark', label: '暗色' }, { value: 'system', label: '跟随系统' }] as const
function updateFontSize(value: unknown) {
  const size = Number(value)
  if (fontSizes.includes(size)) fontSize.value = size
}
function updateRadius(value: unknown) {
  const size = Number(value)
  if (radiusSizes.includes(size)) radius.value = size
}
</script>

<template>
  <ScrollArea class="settings-scroll">
    <div class="space-y-6 pl-1 pr-3 py-4">
      <section aria-labelledby="settings-mode">
        <h3 id="settings-mode" class="mb-3 text-sm font-medium">主题模式</h3>
        <Tabs :model-value="mode" @update:model-value="value => { if (value === 'light' || value === 'dark' || value === 'system') mode = value }">
          <TabsList class="w-fit" aria-labelledby="settings-mode">
            <TabsTrigger v-for="item in modes" :key="item.value" :value="item.value" class="px-5">{{ item.label }}</TabsTrigger>
          </TabsList>
        </Tabs>
      </section>
      <section aria-labelledby="settings-color">
        <h3 id="settings-color" class="mb-3 text-sm font-medium">主题色</h3>
        <div class="flex flex-wrap gap-2">
          <Button v-for="item in themeColors" :key="item.value" variant="outline" :aria-pressed="color === item.value" :class="color === item.value ? 'border-primary ring-1 ring-primary' : ''" @click="color = item.value">
            <span class="size-3 rounded-full" :style="{ background: item.light }" aria-hidden="true" />
            {{ item.label }}
          </Button>
        </div>
      </section>
      <section aria-labelledby="settings-font">
        <h3 id="settings-font" class="mb-3 text-sm font-medium">全局字体大小</h3>
        <Select :model-value="String(fontSize)" @update:model-value="updateFontSize">
          <SelectTrigger class="w-40" aria-labelledby="settings-font">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" class="z-[110]">
            <SelectItem v-for="size in fontSizes" :key="size" :value="String(size)">{{ size }} px</SelectItem>
          </SelectContent>
        </Select>
      </section>
      <section aria-labelledby="settings-radius">
        <h3 id="settings-radius" class="mb-3 text-sm font-medium">全局圆角大小</h3>
        <Select :model-value="String(radius)" @update:model-value="updateRadius">
          <SelectTrigger class="w-40" aria-labelledby="settings-radius">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" class="z-[110]">
            <SelectItem v-for="size in radiusSizes" :key="size" :value="String(size)">{{ size }} px</SelectItem>
          </SelectContent>
        </Select>
      </section>
      <p class="text-xs text-muted-foreground">修改即时生效，自动保存在当前浏览器。</p>
    </div>
  </ScrollArea>
</template>
