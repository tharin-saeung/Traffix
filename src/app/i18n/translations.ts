// Text dictionary for Thai and English
const translations = {
  appName: {
    th: 'TRAFFIX',
    en: 'TRAFFIX'
  },
  nav: {
    overview: {
      th: 'ภาพรวม',
      en: 'OVERVIEW'
    },
    accident: {
      th: 'อุบัติเหตุ',
      en: 'ACCIDENT'
    },
    home: {
      th: 'หน้าแรก',
      en: 'Home'
    },
    traffic: {
      th: 'แผนที่จราจร',
      en: 'Traffic Map'
    },
    analytics: {
      th: 'วิเคราะห์ข้อมูล',
      en: 'Analytics'
    }
  },
  feed: {
    feed: {
      th: 'กล้อง',
      en: 'Feed'
    },
    add: {
      th: 'เพิ่ม',
      en: 'Add'
    },
    naradhiwas: {
      th: 'นราธิวาส',
      en: 'Naradhiwas'
    },
    surasak: {
      th: 'สุรศักดิ์',
      en: 'Surasak'
    },
    convent: {
      th: 'คอนแวนต์',
      en: 'Convent'
    }
  },
  streetSelector: {
    select: {
      th: 'เลือกถนน',
      en: 'Select Street'
    },
    streets: {
      'select': {
        th: 'เลือกทางแยก',
        en: 'Select Intersection'
      },
      'North Sathon': {
        th: 'สาทรเหนือ',
        en: 'North Sathon'
      },
      'South Sathon': {
        th: 'สาทรใต้',
        en: 'South Sathon'
      },
      'Naradhiwas - Silom': {
        th: 'นราธิวาส - สีลม',
        en: 'Naradhiwas - Silom'
      },
      'Naradhiwas - Chan': {
        th: 'นราธิวาส - จันทน์',
        en: 'Naradhiwas - Chan'
      },
      'Sathon - Surasak': {
        th: 'สาทร - สุรศักดิ์',
        en: 'Sathon - Surasak'
      },
      'Saint Louis': {
        th: 'เซนต์หลุยส์',
        en: 'Saint Louis'
      },
      'Sathon - Convent': {
        th: 'สาทร - คอนแวนต์',
        en: 'Sathon - Convent'
      },
      'Witthayu': {
        th: 'วิทยุ',
        en: 'Witthayu'
      },
      'Sathon - Charoen Krung': {
        th: 'สาทร - เจริญกรุง',
        en: 'Sathon - Charoen Krung'
      },
      'Chan - Naradhiwas': {
        th: 'จันทน์ - นราธิวาส',
        en: 'Chan - Naradhiwas'
      },
      'Sala Daeng': {
        th: 'ศาลาแดง',
        en: 'Sala Daeng'
      },
      'Taksin Bridge Entrance': {
        th: 'ทางขึ้นสะพานตากสิน',
        en: 'Taksin Bridge Entrance'
      }
    }
  },  timers: {
    title: {
      th: 'นาฬิกาจับเวลา',
      en: 'Timers'
    },
    addTimer: {
      th: 'เพิ่มนาฬิกา',
      en: 'Add Timer'
    },
    noTimers: {
      th: 'ยังไม่มีนาฬิกาจับเวลา คลิก "เพิ่มนาฬิกา" เพื่อสร้าง',
      en: 'No timers yet. Click "Add Timer" to create one.'
    },
    start: {
      th: 'เริ่ม',
      en: 'Start'
    },
    stop: {
      th: 'หยุด',
      en: 'Stop'
    },
    reset: {
      th: 'รีเซ็ต',
      en: 'Reset'
    },    delete: {
      th: 'ลบนาฬิกาจับเวลา',
      en: 'Delete Timer'
    },
    timer: {
      th: 'นาฬิกาจับเวลา',
      en: 'Timer'
    }
  },
  suggestions: {
    title: {
      th: 'คำแนะนำจาก AI',
      en: 'AI Suggestions'
    },
    suggestions: [
      {
        th: 'ทางแยกสาทร - นราธิวาส ควรยืมช่องทางจากฝั่งขาออก 1 ช่อง',
        en: 'Sathon - Naradhiwas intersection should borrow 1 lane from westbound'
      },
      {
        th: 'ทางแยกสาทร - สุรศักดิ์ ควรเปลี่ยนเป็นไฟแดงใน 47 วินาที',
        en: 'Sathon - Surasak intersection should change to red light in 47 seconds.'
      },
      {
        th: 'ทางแยกเซนต์หลุยส์ ควรเปลี่ยนเป็นไฟเขียวใน 1 นาที 8 วินาที',
        en: 'Saint Louis should change to green light in 1 minute 8 seconds.'
      },
      {
        th: 'ทางแยกสาทร - คอนแวนต์ ควรเปลี่ยนเป็นไฟเขียวใน 19 วินาที',
        en: 'Sathon - Convent intersection should change to green light in 19 seconds.'
      }
    ]
  },
  signalStatus: {
    title: {
      th: 'สถานะสัญญาณจราจร',
      en: 'Signal Status'
    },
    status: {
      Light: {
        th: 'เบา',
        en: 'Light'
      },
      Moderate: {
        th: 'ปานกลาง',
        en: 'Moderate'
      },
      Heavy: {
        th: 'หนาแน่น',
        en: 'Heavy'
      }
    },
    intersections: {
      'North Sathon': {
        th: 'สาทรเหนือ',
        en: 'North Sathon'
      },
      'South Sathon': {
        th: 'สาทรใต้',
        en: 'South Sathon'
      },
      'Naradhiwas - Silom': {
        th: 'นราธิวาส - สีลม',
        en: 'Naradhiwas - Silom'
      },
      'Naradhiwas - Chan': {
        th: 'นราธิวาส - จันทน์',
        en: 'Naradhiwas - Chan'
      },
      'Saint Louis': {
        th: 'เซนต์หลุยส์',
        en: 'Saint Louis'
      },
      'Sathon - Pramuan': {
        th: 'สาทร - ประมวล',
        en: 'Sathon - Pramuan'
      },
      'Sathon - Surasak': {
        th: 'สาทร - สุรศักดิ์',
        en: 'Sathon - Surasak'
      },
      'Sathon - Charoen Krung': {
        th: 'สาทร - เจริญกรุง',
        en: 'Sathon - Charoen Krung'
      },
      'Sathon - Convent': {
        th: 'สาทร - คอนแวนต์',
        en: 'Sathon - Convent'
      },
      'Witthayu': {
        th: 'วิทยุ',
        en: 'Witthayu'
      },
      'Chan - Naradhiwas': {
        th: 'จันทน์ - นราธิวาส',
        en: 'Chan - Naradhiwas'
      },
      'Sala Daeng': {
        th: 'ศาลาแดง',
        en: 'Sala Daeng'
      },
      'Taksin Bridge Entrance': {
        th: 'ทางขึ้นสะพานตากสิน',
        en: 'Taksin Bridge Entrance'
      }
    }
  },
  map: {
    cctv: {
      th: 'จุดติดตั้งกล้องวงจรปิด',
      en: 'CCTV Monitoring Point'
    },
    location: {
      th: 'ตำแหน่งของคุณ',
      en: 'Your Location'
    },
    getCurrentLocation: {
      th: 'ดูตำแหน่งปัจจุบัน',
      en: 'Get Current Location'
    },
    goToMyLocation: {
      th: 'ไปยังตำแหน่งของฉัน',
      en: 'Go to My Location'
    },    locationErrors: {
      denied: {
        th: 'ผู้ใช้ปฏิเสธการเข้าถึงตำแหน่ง',
        en: 'Location access denied by user.'
      },
      unavailable: {
        th: 'ข้อมูลตำแหน่งไม่พร้อมใช้งาน',
        en: 'Location information is unavailable.'
      },
      timeout: {
        th: 'การร้องขอตำแหน่งหมดเวลา',
        en: 'Location request timed out.'
      },
      unknown: {
        th: 'เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ',
        en: 'An unknown error occurred.'
      },
      notSupported: {
        th: 'เบราว์เซอร์นี้ไม่รองรับการระบุตำแหน่ง',
        en: 'Geolocation is not supported by this browser.'
      }
    },
    allowLocation: {
      th: 'อนุญาตให้เข้าถึงตำแหน่ง',
      en: 'Allow Location Access'
    }
  },
  language: {
    switch: {
      th: 'Switch to English',
      en: 'เปลี่ยนเป็นภาษาไทย'
    }
  }
};

export default translations;
