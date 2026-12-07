import axios from "axios";

export const getMediumPosts = async (blogLink: string) => {
  const rssEndpoint = process.env.NEXT_PUBLIC_MEDIUM_RSS_JSON;

  if (!rssEndpoint) {
    console.warn("NEXT_PUBLIC_MEDIUM_RSS_JSON is not configured; skipping blog fetch.");
    return [];
  }

  try {
    const response = await axios.get(`${rssEndpoint}?rss_url=${encodeURIComponent(blogLink)}`);
    return response.data?.items ?? [];
  } catch (error) {
    // Log a plain message so Next.js dev overlay does not treat this as a hard console Error.
    const status = axios.isAxiosError(error) ? error.response?.status : undefined;
    console.warn(
      `Failed to fetch Medium posts${status ? ` (HTTP ${status})` : ""}. Showing empty blog list.`
    );
    return [];
  }
};
