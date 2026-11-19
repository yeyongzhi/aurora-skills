<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown, ChevronRight, ChevronUp, ListTree } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export interface OutlineHeading {
  id: string
  text: string
  level: number
  ancestors: string[]
}

const props = defineProps<{ headings: OutlineHeading[]; activeId: string }>()
const emit = defineEmits<{ select: [id: string] }>()
const open = ref(true)
const collapsed = ref(new Set<string>())
const parents = computed(() => new Set(props.headings.flatMap((heading) => heading.ancestors)))
const visible = computed(() => props.headings.filter((heading) => !heading.ancestors.some((id) => collapsed.value.has(id))))
function toggle(id: string) {
  const next = new Set(collapsed.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  collapsed.value = next
}
</script>

<template>
  <Card size="sm" class="document-outline" role="complementary" aria-label="文档目录">
    <CardHeader class="shrink-0">
    <CardTitle class="outline-header">
      <Button variant="ghost" size="sm" class="aria-expanded:bg-transparent aria-expanded:hover:bg-muted dark:aria-expanded:hover:bg-muted/50" :aria-expanded="open" aria-controls="document-outline-items" @click="open = !open">
        <ListTree data-icon="inline-start" /> 文档目录
        <ChevronDown v-if="open" data-icon="inline-end" />
        <ChevronRight v-else data-icon="inline-end" />
      </Button>
      <Tooltip v-if="open && parents.size">
        <TooltipTrigger as-child>
          <Button variant="ghost" size="icon-sm" :aria-label="collapsed.size ? '全部展开' : '全部收起'" @click="collapsed = collapsed.size ? new Set() : new Set(parents)">
            <ChevronDown v-if="collapsed.size" aria-hidden="true" />
            <ChevronUp v-else aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{{ collapsed.size ? '全部展开' : '全部收起' }}</TooltipContent>
      </Tooltip>
    </CardTitle>
    </CardHeader>
    <CardContent v-show="open" class="flex min-h-0 flex-col">
    <ScrollArea v-show="open" class="outline-items">
    <nav id="document-outline-items" aria-label="章节导航">
      <div v-for="heading in visible" :key="heading.id" class="outline-row" :style="{ paddingLeft: `${heading.ancestors.length * 12}px` }">
        <Button v-if="parents.has(heading.id)" variant="ghost" size="icon" class="outline-toggle aria-expanded:bg-transparent aria-expanded:hover:bg-muted dark:aria-expanded:hover:bg-muted/50" :aria-label="`${collapsed.has(heading.id) ? '展开' : '收起'}${heading.text}`" :aria-expanded="!collapsed.has(heading.id)" @click="toggle(heading.id)">
          <ChevronRight v-if="collapsed.has(heading.id)" />
          <ChevronDown v-else />
        </Button>
        <span v-else class="outline-spacer" />
        <Button :variant="activeId === heading.id ? 'secondary' : 'ghost'" size="sm" class="outline-link justify-start" :aria-current="activeId === heading.id ? 'location' : undefined" :title="heading.text" @click="emit('select', heading.id)">
          <span class="truncate">{{ heading.text }}</span>
        </Button>
      </div>
    </nav>
    </ScrollArea>
    </CardContent>
  </Card>
</template>
