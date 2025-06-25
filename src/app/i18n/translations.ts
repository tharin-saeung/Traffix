// Text dictionary for Thai and English
const translations = {
  appName: {
    th: 'BKK TRAFFIX',
    en: 'BKK TRAFFIX'
  },
  nav: {
    overview: {
      th: 'ภาพรวม',
      en: 'OVERVIEW'
    },
    accident: {
      th: 'อุบัติเหตุ',
      en: 'ACCIDENT'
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
      'Sathon - Naradhiwas': {
        th: 'สาทร - นราธิวาส',
        en: 'Sathon - Naradhiwas'
      },
      'Sathon - Surasak': {
        th: 'สาทร - สุรศักดิ์',
        en: 'Sathon - Surasak'
      },
      'Sathon - Saint Louis': {
        th: 'สาทร - เซนต์หลุยส์',
        en: 'Sathon - Saint Louis'
      },
      'Sathon - Suan Phlu': {
        th: 'สาทร - สวนพลู',
        en: 'Sathon - Suan Phlu'
      },
      'Sathon - Convent': {
        th: 'สาทร - คอนแวนต์',
        en: 'Sathon - Convent'
      },
      'Sathon - Witthayu': {
        th: 'สาทร - วิทยุ',
        en: 'Sathon - Witthayu'
      },
      'Sathon - Chan': {
        th: 'สาทร - จันทน์',
        en: 'Sathon - Chan'
      }
    }
  },  timers: {
    title: {
      th: 'นาฬิกาจับเวลา',
      en: 'Timers'
    },
    addTimer: {
      th: 'เพิ่มนาฬิกาจับเวลา',
      en: 'Add Timer'
    },
    noTimers: {
      th: 'ยังไม่มีนาฬิกาจับเวลา คลิก "เพิ่มนาฬิกาจับเวลา" เพื่อสร้าง',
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
      th: 'คำแนะนำแบบเรียลไทม์',
      en: 'Live Suggestions'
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
        th: 'ทางแยกสาทร - เซนต์หลุยส์ ควรเปลี่ยนเป็นไฟเขียวใน 1 นาที 8 วินาที',
        en: 'Sathon - Saint Louis should change to green light in 1 minute 8 seconds.'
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
      'Sathon - Naradhiwas': {
        th: 'สาทร - นราธิวาส',
        en: 'Sathon - Naradhiwas'
      },
      'Sathon - Saint Louis': {
        th: 'สาทร - เซนต์หลุยส์',
        en: 'Sathon - Saint Louis'
      },
      'Sathon - Pramuan': {
        th: 'สาทร - ประมวล',
        en: 'Sathon - Pramuan'
      },
      'Suan Phlu': {
        th: 'สวนพลู',
        en: 'Suan Phlu'
      },
      'Sathon - Surasak': {
        th: 'สาทร - สุรศักดิ์',
        en: 'Sathon - Surasak'
      },
      'Sathu - Chan': {
        th: 'สาทร - จันทน์',
        en: 'Sathu - Chan'
      },
      'Sathon - Convent': {
        th: 'สาทร - คอนแวนต์',
        en: 'Sathon - Convent'
      },
      'Sathon - Suan Phlu': {
        th: 'สาทร - สวนพลู',
        en: 'Sathon - Suan Phlu'
      },
      'Sathon - Witthayu': {
        th: 'สาทร - วิทยุ',
        en: 'Sathon - Witthayu'
      },
      'Sathon - Chan': {
        th: 'สาทร - จันทน์',
        en: 'Sathon - Chan'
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
