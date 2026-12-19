const sources = [
    {
        "context": {
            "name": "sitemap:urls",
            "description": "Set with the `sitemap.urls` config."
        },
        "urls": [
            "/",
            "/services",
            "/pricing",
            "/about",
            "/contact"
        ],
        "sourceType": "user"
    },
    {
        "context": {
            "name": "nuxt:pages",
            "description": "Generated from your static page files.",
            "tips": [
                "Can be disabled with `{ excludeAppSources: ['nuxt:pages'] }`."
            ]
        },
        "urls": [
            {
                "loc": "/"
            },
            {
                "loc": "/order"
            },
            {
                "loc": "/pricing"
            },
            {
                "loc": "/about-us"
            },
            {
                "loc": "/contact-us"
            },
            {
                "loc": "/partnership"
            },
            {
                "loc": "/privacy-policy"
            },
            {
                "loc": "/terms-of-service"
            }
        ],
        "sourceType": "app"
    }
];

export { sources };
//# sourceMappingURL=global-sources.mjs.map
