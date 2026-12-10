
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://mehran-soufi.github.io/vaghtnegar-website";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: `${siteUrl}/`,
            changeFrequency: "monthly",
            priority: 1,
        },
    ];
}
