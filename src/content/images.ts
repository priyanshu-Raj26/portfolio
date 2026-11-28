import type { ContentValue } from "./types";

export type PhotoName = "hero" | "about" | "contact" | ProjectImageName;

export type ProjectImageName = "buildtrack" | "stocksence" | "travelstay" | "userbase" | "yarron-chat";

export type ResponsiveImageSource = {
  src: string;
  width: number;
};

export type ProcessedImage = {
  width: number;
  height: number;
  alt: ContentValue<string>;
  sources: {
    avif: ResponsiveImageSource[];
    webp: ResponsiveImageSource[];
  };
  blurDataURL: string;
};

export const images = {
  "hero": {
    "width": 1920,
    "height": 2560,
    "alt": {
      "value": "Priyanshu Raj, portrait",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/hero-480.avif",
          "width": 480
        },
        {
          "src": "/images/hero-960.avif",
          "width": 960
        },
        {
          "src": "/images/hero-1440.avif",
          "width": 1440
        },
        {
          "src": "/images/hero-1920.avif",
          "width": 1920
        }
      ],
      "webp": [
        {
          "src": "/images/hero-480.webp",
          "width": 480
        },
        {
          "src": "/images/hero-960.webp",
          "width": 960
        },
        {
          "src": "/images/hero-1440.webp",
          "width": 1440
        },
        {
          "src": "/images/hero-1920.webp",
          "width": 1920
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAABwBACdASoYACAAPxF8tFIsPKUisBgIA5AiCWUAygAMS5yKEnFFNofRkJIh0AD+ryA9l++u9iOurnH0M+VIw4IXfjnAdflWF3f3xjehagvjAsNAKeAAAAAA"
  },
  "about": {
    "width": 1920,
    "height": 2560,
    "alt": {
      "value": "Priyanshu Raj, portrait",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/about-480.avif",
          "width": 480
        },
        {
          "src": "/images/about-960.avif",
          "width": 960
        },
        {
          "src": "/images/about-1440.avif",
          "width": 1440
        },
        {
          "src": "/images/about-1920.avif",
          "width": 1920
        }
      ],
      "webp": [
        {
          "src": "/images/about-480.webp",
          "width": 480
        },
        {
          "src": "/images/about-960.webp",
          "width": 960
        },
        {
          "src": "/images/about-1440.webp",
          "width": 1440
        },
        {
          "src": "/images/about-1920.webp",
          "width": 1920
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAwBACdASoYACAAPxGCu1IsKacisAgBgCIJZwC7AC0Hceew8CMpXXF78kIA/uTmCnZTEzAJivFYcrykI8dW5P8e72j0001k+sX3Hvi2WAAAAA=="
  },
  "contact": {
    "width": 1920,
    "height": 2560,
    "alt": {
      "value": "Priyanshu Raj, portrait",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/contact-480.avif",
          "width": 480
        },
        {
          "src": "/images/contact-960.avif",
          "width": 960
        },
        {
          "src": "/images/contact-1440.avif",
          "width": 1440
        },
        {
          "src": "/images/contact-1920.avif",
          "width": 1920
        }
      ],
      "webp": [
        {
          "src": "/images/contact-480.webp",
          "width": 480
        },
        {
          "src": "/images/contact-960.webp",
          "width": 960
        },
        {
          "src": "/images/contact-1440.webp",
          "width": 1440
        },
        {
          "src": "/images/contact-1920.webp",
          "width": 1920
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwBACdASoYACAAPvVoqlAqpiQit+gBUB6JZQDLLCZ+8ltMuOdw3TxD1kja3vazXgAA/oz0YUqXmSXgW7WF3SECnknhbRYqKpUiS2pN8deZDJwef8LdoAAA"
  },
  "buildtrack": {
    "width": 1600,
    "height": 1000,
    "alt": {
      "value": "BuildTrack admin dashboard with summary cards, status charts, and project category charts.",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/projects/buildtrack-640.avif",
          "width": 640
        },
        {
          "src": "/images/projects/buildtrack-1024.avif",
          "width": 1024
        },
        {
          "src": "/images/projects/buildtrack-1600.avif",
          "width": 1600
        }
      ],
      "webp": [
        {
          "src": "/images/projects/buildtrack-640.webp",
          "width": 640
        },
        {
          "src": "/images/projects/buildtrack-1024.webp",
          "width": 1024
        },
        {
          "src": "/images/projects/buildtrack-1600.webp",
          "width": 1600
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAwCdASogABQAPwlyqlArpy0jMAwBoCEJZQDKABuicmxxMKArwAAA/r97n15G5yocBaORI54CQ7WeD73MlILu8zcAAA=="
  },
  "stocksence": {
    "width": 1600,
    "height": 1000,
    "alt": {
      "value": "StockSense dashboard showing top movers and a selected company's price trend.",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/projects/stocksence-640.avif",
          "width": 640
        },
        {
          "src": "/images/projects/stocksence-1024.avif",
          "width": 1024
        },
        {
          "src": "/images/projects/stocksence-1600.avif",
          "width": 1600
        }
      ],
      "webp": [
        {
          "src": "/images/projects/stocksence-640.webp",
          "width": 640
        },
        {
          "src": "/images/projects/stocksence-1024.webp",
          "width": 1024
        },
        {
          "src": "/images/projects/stocksence-1600.webp",
          "width": 1600
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAAAQAwCdASogABQAPxGAt1WsJ6UjKAgBgCIJZwDHMBhxRQAA/u6u6KD2MDtUSZtxHIAAAA=="
  },
  "travelstay": {
    "width": 1600,
    "height": 1000,
    "alt": {
      "value": "TravelStay rental search page with category filters and a grid of property listings.",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/projects/travelstay-640.avif",
          "width": 640
        },
        {
          "src": "/images/projects/travelstay-1024.avif",
          "width": 1024
        },
        {
          "src": "/images/projects/travelstay-1600.avif",
          "width": 1600
        }
      ],
      "webp": [
        {
          "src": "/images/projects/travelstay-640.webp",
          "width": 640
        },
        {
          "src": "/images/projects/travelstay-1024.webp",
          "width": 1024
        },
        {
          "src": "/images/projects/travelstay-1600.webp",
          "width": 1600
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAQBQCdASogABQAPxF6sVAsKCSisAgBgCIJZQDE2CHhmxDyqElbzPZwsy5n7b5GBw3AAP7qjmp9QSCNKaAZ27UIBT3/RdDWf/dsBSUaoF0ZfuC4MUTLeAAA"
  },
  "userbase": {
    "width": 1600,
    "height": 1000,
    "alt": {
      "value": "UserBase admin page listing user accounts in a table with edit and delete controls.",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/projects/userbase-640.avif",
          "width": 640
        },
        {
          "src": "/images/projects/userbase-1024.avif",
          "width": 1024
        },
        {
          "src": "/images/projects/userbase-1600.avif",
          "width": 1600
        }
      ],
      "webp": [
        {
          "src": "/images/projects/userbase-640.webp",
          "width": 640
        },
        {
          "src": "/images/projects/userbase-1024.webp",
          "width": 1024
        },
        {
          "src": "/images/projects/userbase-1600.webp",
          "width": 1600
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAAAwAwCdASogABQAPxFwrVAsJiQisAgBgCIJaQAAW9N7oHfgAPfTnzcMwgov+7V83YQAAA=="
  },
  "yarron-chat": {
    "width": 1600,
    "height": 1000,
    "alt": {
      "value": "Yarron Chat conversation list with message previews and a New Chat button.",
      "isTodo": false
    },
    "sources": {
      "avif": [
        {
          "src": "/images/projects/yarron-chat-640.avif",
          "width": 640
        },
        {
          "src": "/images/projects/yarron-chat-1024.avif",
          "width": 1024
        },
        {
          "src": "/images/projects/yarron-chat-1600.avif",
          "width": 1600
        }
      ],
      "webp": [
        {
          "src": "/images/projects/yarron-chat-640.webp",
          "width": 640
        },
        {
          "src": "/images/projects/yarron-chat-1024.webp",
          "width": 1024
        },
        {
          "src": "/images/projects/yarron-chat-1600.webp",
          "width": 1600
        }
      ]
    },
    "blurDataURL": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAABwAwCdASogABQAPxFysFAsJqSisAgBgCIJaQDKACHXYKAYIAAA/eKOaE9BSvnMCBjAAA=="
  }
} satisfies Partial<Record<PhotoName, ProcessedImage>>;
