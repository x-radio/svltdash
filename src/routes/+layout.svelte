<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import * as Sidebar from "$lib/components/ui/sidebar/index.js";
	import AppSidebar from "$lib/components/app-sidebar.svelte";
	import DarkToggler from "$lib/components/dark-mode-toggler.svelte";
	import { ModeWatcher } from "mode-watcher";

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<ModeWatcher />

<Sidebar.Provider>
 <AppSidebar />

	<div class="flex flex-col flex-1 overflow-hidden">
		<header class="border-b p-4 flex items-center gap-4">
			<Sidebar.Trigger />
			<h1 class="text-xl font-semibold">ESP Dashboard</h1>
			<div class="ml-auto"><DarkToggler /></div>
		</header>

		<main class="flex-1 overflow-auto p-6">
			{@render children?.()}
		</main>
	</div>
</Sidebar.Provider>