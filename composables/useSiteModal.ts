import type { HeritageSite } from '~/data/heritageSites'

export function useSiteModal() {
  const selectedSite = useState<HeritageSite | null>('selected-heritage-site', () => null)

  function openSiteStory(site: HeritageSite) {
    selectedSite.value = site
  }

  function closeSiteStory() {
    selectedSite.value = null
  }

  return {
    selectedSite,
    openSiteStory,
    closeSiteStory,
  }
}
