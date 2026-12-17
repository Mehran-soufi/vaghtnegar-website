import type { MetadataRoute } from "next";

const siteUrl = "https://vaght-negar.ir";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}