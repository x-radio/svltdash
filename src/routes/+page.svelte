<script lang="ts">
  import DarkToggler from "$lib/components/dark-mode-toggler.svelte";
  import { uiStore } from "$lib/stores/uiStore";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";

  let text = "";
</script>

<div class="flex flex-col gap-4 items-center justify-center min-h-full">
  <DarkToggler />
  <Input placeholder="Название пункта меню" bind:value={text} />
  <Button type="button" onclick={() => uiStore.addMenuItemCycled(text || "New item")}>Добавить</Button>
</div>