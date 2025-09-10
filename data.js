var APP_DATA = {
  "scenes": [
    {
      "id": "0-",
      "name": "الفيو",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1536,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.6663116288194004,
          "pitch": 0.2856696048057952,
          "rotation": 0,
          "target": "1-"
        },
        {
          "yaw": 2.2294803230827736,
          "pitch": 0.1957752995679627,
          "rotation": 1.5707963267948966,
          "target": "2-"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.9665750116373815,
          "pitch": -0.106849871975367,
          "title": "Facebook",
          "text": "Text",
          "icon": "facebook.png" // <-- هل هذه موجودة؟
        },
        {
          "yaw": -0.966441971365807,
          "pitch": 0.24244389861880222,
          "title": "Insta",
          "text": "Text",
          "icon": "instagram.png" // <-- هل هذه موجودة؟
        },
        {
          "yaw": -0.9678503745849252,
          "pitch": 0.06751224056642968,
          "title": "TikTok",
          "text": "Text",
          "icon": "tik-tok.png" // <-- هل هذه موجودة؟
        },
        {
          "yaw": 0.7198907660742666,
          "pitch": 0.08958467958002103,
          "title": "Location",
          "text": "Text",
          "icon": "location.png" // <-- هل هذه موجودة؟
        }
      ]
    },
    {
      "id": "1-",
      "name": "النوم",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1536,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.67397180228868,
          "pitch": 0.010848382700192616,
          "rotation": 0,
          "target": "0-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-",
      "name": "الانتريه",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1536,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.5817554620389416,
          "pitch": 0.12040274910694393,
          "rotation": 0,
          "target": "1-"
        },
        {
          "yaw": 0.7048997845136444,
          "pitch": 0.010452424784977765,
          "rotation": 0,
          "target": "0-"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "home",
  "settings": {
    "mouseViewMode": "qtvr",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
