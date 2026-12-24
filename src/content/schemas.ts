import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "badge": z.string(),
        "headline1": z.string(),
        "headline2": z.string(),
        "headline3": z.string(),
        "description": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string(),
        "stat1Number": z.string(),
        "stat1Label": z.string(),
        "stat2Number": z.string(),
        "stat2Label": z.string(),
        "stat3Number": z.string(),
        "stat3Label": z.string()
      }),
      "about": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "bio1": z.string(),
        "bio2": z.string(),
        "bio3": z.string(),
        "ctaYoutube": z.string(),
        "stat1Number": z.string(),
        "stat1Label": z.string(),
        "stat2Number": z.string(),
        "stat2Label": z.string(),
        "stat3Number": z.string(),
        "stat3Label": z.string(),
        "stat4Number": z.string(),
        "stat4Label": z.string()
      }),
      "explore": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string(),
        "topics": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "desc": z.string()
        }))
      }),
      "playground": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string()
      }),
      "promptOfDay": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "prompt": z.string(),
        "ctaCopy": z.string(),
        "ctaCopied": z.string(),
        "ctaTry": z.string()
      }),
      "videos": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "ctaWatchAll": z.string(),
        "video1Title": z.string(),
        "video1Views": z.string(),
        "video2Title": z.string(),
        "video2Views": z.string(),
        "video3Title": z.string(),
        "video3Views": z.string()
      }),
      "knowledge": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string(),
        "cards": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "explanation": z.string()
        }))
      }),
      "courses": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string(),
        "ctaWaitlist": z.string(),
        "dashboardLabel": z.string()
      }),
      "resources": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string()
      }),
      "contact": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "heading3": z.string(),
        "description": z.string(),
        "ctaYoutube": z.string(),
        "ctaCollaborate": z.string()
      })
    }),
    videos: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string(),
        "ctaSubscribe": z.string(),
        "channelUrl": z.string()
      }),
      "filters": z.object({
        "all": z.string(),
        "recent": z.string(),
        "popular": z.string()
      }),
      "empty": z.object({
        "heading": z.string(),
        "description": z.string()
      }),
      "loadMore": z.string(),
      "watchOn": z.string(),
      "views": z.string(),
      "likes": z.string()
    }),
    about: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "tagline": z.string(),
        "ctaYoutube": z.string(),
        "ctaVideos": z.string(),
        "youtubeUrl": z.string()
      }),
      "story": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "p1": z.string(),
        "p2": z.string(),
        "p3": z.string()
      }),
      "mission": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "cards": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "desc": z.string()
        }))
      }),
      "stats": z.object({
        "s1Number": z.string(),
        "s1Label": z.string(),
        "s2Number": z.string(),
        "s2Label": z.string(),
        "s3Number": z.string(),
        "s3Label": z.string(),
        "s4Number": z.string(),
        "s4Label": z.string()
      }),
      "social": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "description": z.string(),
        "links": z.array(z.object({
          "id": z.string(),
          "platform": z.string(),
          "handle": z.string(),
          "url": z.string(),
          "desc": z.string()
        }))
      }),
      "cta": z.object({
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string(),
        "ctaVideos": z.string(),
        "ctaExplore": z.string()
      })
    }),
    login: z.object({
      "brand": z.string(),
      "loginWelcome": z.string(),
      "signupWelcome": z.string(),
      "loginTab": z.string(),
      "signupTab": z.string(),
      "googleCta": z.string(),
      "dividerText": z.string(),
      "namePlaceholder": z.string(),
      "emailPlaceholder": z.string(),
      "passwordPlaceholder": z.string(),
      "loginSubmit": z.string(),
      "signupSubmit": z.string(),
      "footerText": z.string(),
      "termsLabel": z.string(),
      "privacyLabel": z.string(),
      "backLabel": z.string()
    }),
    explore: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string()
      }),
      "trending": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string()
        }))
      }),
      "categories": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "value": z.string()
      })),
      "topics": z.array(z.object({
        "id": z.string(),
        "category": z.string(),
        "title": z.string(),
        "description": z.string(),
        "level": z.string(),
        "tag": z.string(),
        "youtubeUrl": z.string(),
        "icon": z.string()
      })),
      "newsletter": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "description": z.string(),
        "placeholder": z.string(),
        "cta": z.string(),
        "disclaimer": z.string()
      })
    }),
    resources: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string()
      }),
      "categories": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "value": z.string()
      })),
      "resources": z.array(z.object({
        "id": z.string(),
        "category": z.string(),
        "name": z.string(),
        "description": z.string(),
        "url": z.string(),
        "badge": z.string(),
        "free": z.boolean()
      })),
      "cta": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "description": z.string(),
        "buttonLabel": z.string(),
        "buttonUrl": z.string()
      })
    }),
    courses: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string()
      }),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "courses": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "subtitle": z.string(),
        "description": z.string(),
        "level": z.string(),
        "lessons": z.number(),
        "duration": z.string(),
        "topics": z.array(z.string()),
        "status": z.string(),
        "featured": z.boolean(),
        "badge": z.string()
      })),
      "waitlist": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "description": z.string(),
        "placeholder": z.string(),
        "cta": z.string(),
        "disclaimer": z.string()
      })
    }),
    contact: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading1": z.string(),
        "heading2": z.string(),
        "description": z.string()
      }),
      "reasons": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "description": z.string()
      })),
      "form": z.object({
        "heading": z.string(),
        "description": z.string(),
        "namePlaceholder": z.string(),
        "emailPlaceholder": z.string(),
        "topicLabel": z.string(),
        "topics": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "label": z.string()
        })),
        "messagePlaceholder": z.string(),
        "cta": z.string(),
        "sending": z.string(),
        "successHeading": z.string(),
        "successBody": z.string(),
        "errorFallback": z.string()
      }),
      "social": z.object({
        "heading": z.string(),
        "links": z.array(z.object({
          "id": z.string(),
          "platform": z.string(),
          "handle": z.string(),
          "url": z.string()
        }))
      })
    })
  }
};
export type Schemas = typeof schemas;