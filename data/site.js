// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "abbyliu app team",
      "en": "abbyliu app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "abbyliu1029@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": "https://apps.apple.com/cn/developer/guixiang-liu/id1464852911"
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": false,
      "status": "manual-from-saved-list",
      "note": "未在本机同步：v1 Mac 无 ~/.asc-api。应用列表来自 2026-12-14 保存的本账号 App Store Connect 列表 /workspace/abbyliu-asc-review/apps.json；图标、截图、描述、版本来自公开 iTunes Lookup（cn）。只收录公开商店可查到的 5 款。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": null
    }
  },
  "apps": [
    {
      "id": "clock",
      "order": 1,
      "isExample": false,
      "appleId": "1460215056",
      "bundleId": "li.feng.clock",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%97%B6%E9%97%B4%E7%BD%97%E7%9B%98-%E7%BD%91%E7%BA%A2%E6%96%87%E5%AD%97%E6%97%B6%E9%92%9F%E5%A3%81%E7%BA%B8/id1460215056",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/00/36/2e/00362e84-4932-92c4-c054-f260d10fab68/AppIcon-0-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-7.png/512x512bb.jpg",
      "platforms": [
        "iPhone",
        "iPad",
        "iPod touch"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "时间罗盘-网红文字时钟壁纸",
          "tagline": "最好看的网红文字时钟壁纸",
          "blurb": "",
          "highlights": []
        }
      },
      "siteUrl": "clock/",
      "screenshotUrls": [
        "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/21/90/ff/2190ffa9-ded6-7a87-e3df-8494e21b1170/mzl.purfjmwu.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/08/e8/7a/08e87adb-1c60-9acb-6cde-2946b88f47e2/mzl.uctymdca.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/e6/d8/ce/e6d8ce0c-9a13-d875-7c37-15fbcd66242a/mzl.twwsgglw.png/392x696bb.png"
      ]
    },
    {
      "id": "decibelmeter",
      "order": 2,
      "isExample": false,
      "appleId": "1569006442",
      "bundleId": "com.liuguixiang.DecibelMeter",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E5%88%86%E8%B4%9D%E6%B5%8B%E8%AF%95%E4%BB%AA-%E4%B8%93%E4%B8%9A%E5%99%AA%E9%9F%B3%E6%A3%80%E6%B5%8B%E5%B7%A5%E5%85%B7/id1569006442",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/d1/1f/6a/d11f6abe-cdb8-4b45-85ea-e2c71bd8bb52/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      "platforms": [
        "iPhone",
        "iPad",
        "iPod touch"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "分贝测试仪 - 专业噪音检测工具",
          "tagline": "噪音分贝检测神器",
          "blurb": "",
          "highlights": []
        }
      },
      "siteUrl": "decibelmeter/",
      "screenshotUrls": [
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/d0/77/b5/d077b539-7a0c-6bd2-c953-3f7b667fca73/4ad8977f-7678-44bd-908b-68b9053a5989_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-05-24_at_22.26.58.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/38/ae/5e/38ae5e48-e822-4a95-c578-9d08425fb2d1/9d808d55-3d1f-40a3-b675-27d3d52054eb_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-05-24_at_22.28.28.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/04/0b/32/040b3238-83aa-59ab-eaa2-1e42485887a9/1fa01cfa-4582-4328-b0d3-a9c700c77571_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-05-24_at_22.30.14.png/392x696bb.png"
      ]
    },
    {
      "id": "lgxwallpaper",
      "order": 3,
      "isExample": false,
      "appleId": "1569032769",
      "bundleId": "com.liuguixiang.LgxWallpaper",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%A8%E5%B1%80%E9%80%8F%E6%98%8E%E5%A3%81%E7%BA%B8/id1569032769",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/86/e0/5a/86e05ada-ce10-22c5-36ed-8553acd4ca4f/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      "platforms": [
        "iPhone",
        "iPad",
        "iPod touch"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "全局透明壁纸",
          "tagline": "",
          "blurb": "",
          "highlights": []
        }
      },
      "siteUrl": "lgxwallpaper/",
      "screenshotUrls": [
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/8c/f8/20/8cf820c3-bece-1156-12a0-aff5326690bf/3f18f55e-c86e-4f3f-94c2-17f2bcc80ffa_1.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/fa/08/b6/fa08b681-fdbd-6238-5e6a-af46207ff0ce/408fb4d6-577f-4edc-a186-2da5f4f6a8d1_2.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/4b/ba/f7/4bbaf70b-ace5-a845-bf26-a307c7b89642/30db2b01-88f0-4dfb-a6e3-94c60daecaa4_3.png/392x696bb.png"
      ]
    },
    {
      "id": "cam",
      "order": 4,
      "isExample": false,
      "appleId": "1466236535",
      "bundleId": "tool.pip.cam",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%BB%E4%B8%AD%E7%94%BB%E7%9B%B8%E6%9C%BA/id1466236535",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/ef/cd/06/efcd063a-1063-9335-a560-b3ee27683449/AppIcon-0-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-7.png/512x512bb.jpg",
      "platforms": [
        "iPhone",
        "iPad",
        "iPod touch"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "画中画相机",
          "tagline": "",
          "blurb": "",
          "highlights": []
        }
      },
      "siteUrl": "cam/",
      "screenshotUrls": [
        "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/4b/4b/33/4b4b33ed-c895-ad9e-2829-6a8da738c1b1/pr_source.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/71/33/1e/71331eb1-c412-b9fe-f964-ebc6b0fb4d92/pr_source.jpg/392x696bb.jpg",
        "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/6a/a6/27/6aa627a6-8371-2069-de0c-bea744eecbfd/pr_source.png/392x696bb.png"
      ]
    },
    {
      "id": "qrcode",
      "order": 5,
      "isExample": false,
      "appleId": "1468229423",
      "bundleId": "liu.tool.ai.qrcode",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%99%BA%E8%83%BD%E4%BA%8C%E7%BB%B4%E7%A0%81%E7%94%9F%E6%88%90%E5%99%A8-%E6%B4%BB%E7%A0%81%E7%94%9F%E6%88%90%E5%99%A8/id1468229423",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/2f/79/d9/2f79d9f4-6b06-7483-06d3-4202a0ba197e/AppIcon-0-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-7.png/512x512bb.jpg",
      "platforms": [
        "iPhone",
        "iPad",
        "iPod touch"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#0ea5e9",
        "to": "#14b8a6"
      },
      "locales": {
        "zh-Hans": {
          "name": "智能二维码生成器-活码生成器",
          "tagline": "",
          "blurb": "",
          "highlights": []
        }
      },
      "siteUrl": "qrcode/",
      "screenshotUrls": [
        "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/2c/60/fb/2c60fb05-d3ff-9562-4f71-bc5136193ec2/pr_source.png/392x696bb.png",
        "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/54/ed/71/54ed71b7-0a06-b129-5aee-c8c518e69511/pr_source.png/392x696bb.png"
      ]
    }
  ]
};
