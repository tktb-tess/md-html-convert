<script lang="ts">
  import { BASE_URL } from '$app/env/public';
  import { asset } from '$app/paths';

  interface Props {
    readonly title: string;
    readonly path: string;
    readonly description?: string;
  }

  const { title, path, description = title }: Props = $props();
  const pageURL = $derived(new URL(path, BASE_URL).href);
</script>

<svelte:head>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={pageURL} />
  <meta property="og:site_name" content={title} />
  <meta property="og:image" content={asset('link_card.png')} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={asset('link_card.png')} />
</svelte:head>
