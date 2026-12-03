  // 新增 Trip 短鏈前比對官方跳轉的目的地、本人 Allianceid／SID 和預期 trip_sub1。
  // 追蹤碼方案（2026-12-03，待本人用官方工具產生；這裡只是建議鍵名，值還沒改）：
  // 現況：quickFlights／quickHotels／quickTickets／quickPackages 同時用在首頁、destinations、search 三處；
  //       japanEsim 用在首頁與 search，而且帶的是 Threads 貼文的 trip_sub1；
  //       travelpayouts.* 同一條連結散在首頁、klook、kkday、itineraries、guides。後台看不出哪個位置被點。
  // 做法：每個位置一條連結，Trip.com 用 trip_sub1、Travelpayouts 用 SubID，名稱就是下面的鍵名。
  // 換好後改 HTML 的 data-link="site.鍵名"（site.js 已支援「類別.項目」格式），例如：
  //   site: {
  //     home_trip_flights: '', home_trip_hotels: '', home_trip_tickets: '', home_trip_packages: '', home_trip_esim: '',
  //     dest_flights: '', dest_hotels: '', dest_tickets: '', dest_packages: '',
  //     search_flights: '', search_hotels: '', search_tickets: '', search_packages: '', search_esim: '',
  //     home_klook_tokyosubway: '', klook_tokyosubway: '', itin_tokyosubway: '', guide_tokyosubway: '',
  //     ...（完整清單見知識庫 04_分析/分身-網站轉換與追蹤-20261203.md）
  //   },
  const LINKS = {
    japanEsim: 'https://tw.trip.com/things-to-do/detail/45999298/?Allianceid=11074281&SID=333979549&trip_sub1=threads_x03_japan_esim&trip_sub3=D21579497',
    quickFlights: 'https://www.trip.com/t/s3BnPQgqKX2',
    quickHotels: 'https://www.trip.com/t/gUG3BzhqKX2',
    quickTickets: 'https://www.trip.com/t/s5GPyQlqKX2',
    quickPackages: 'https://www.trip.com/t/1VyacimqKX2',
    featured: 'https://www.trip.com/t/d17hXyLLKX2',
    featuredTransport: 'https://www.trip.com/t/oXRJ1rOMKX2',
    featuredSim: 'https://www.trip.com/t/3qfycDPMKX2',
    nagoya: { hotel: 'https://www.trip.com/t/66QKkdELKX2', transport: 'https://www.trip.com/t/lSR2m2FLKX2', tickets: 'https://www.trip.com/t/hB0quSFLKX2' },
    takayama: { hotel: 'https://www.trip.com/t/HVw4KsFLKX2', transport: 'https://www.trip.com/t/y0lU3JGLKX2', tickets: 'https://www.trip.com/t/JaAiAiGLKX2' },
    kyoto: { hotel: 'https://www.trip.com/t/KbRhq7HLKX2', transport: 'https://www.trip.com/t/W8iYMbHLKX2', tickets: 'https://www.trip.com/t/9xUl40ILKX2' },
    osaka: { hotel: 'https://www.trip.com/t/NyvY6TILKX2', transport: 'https://www.trip.com/t/RaqtcsILKX2', tickets: 'https://www.trip.com/t/4cteDJJLKX2' },
    christmas: 'https://www.trip.com/t/s9SZlkJLKX2',
    newYear: 'https://www.trip.com/t/Bax2HGKLKX2',
    skiing: 'https://www.trip.com/t/wTUuFgKLKX2',
    lunarNewYear: 'https://www.trip.com/t/PWVS48LLKX2',
    tokyoOnsen: 'https://www.trip.com/t/AZYbjWLLKX2',
    singaporeStay: 'https://www.trip.com/t/iZepd41x5X2',
    hongKongPackage: 'https://www.trip.com/t/hgnHRlRmFX2',
    travelpayouts: {
      osakaStudio: 'https://klook.tpx.lu/vAwUxlKs',
      hkDisney: 'https://klook.tpx.lu/s3JadJXU',
      northCoast: 'https://kkday.tpx.lu/6jEbJoxk',
      ayutthaya: 'https://kkday.tpx.lu/EdTjnDxW',
      tokyoSubway: 'https://klook.tpx.lu/u3kTwVy8',
      singaporeGardens: 'https://klook.tpx.lu/DHz2yPpY',
      klookDeals: 'https://klook.tpx.lu/vQhTFf2w',
      shirakawago: 'https://kkday.tpx.lu/b1KSOcu2',
      seoulArex: 'https://kkday.tpx.lu/ZriZsk2V',
      kkdayHome: 'https://kkday.tpx.lu/JO8JWync',
    },
    threads: 'https://www.threads.com/@xiaoyang.travel',
    instagram: 'https://www.instagram.com/xiaoyang.travel/',
    facebook: 'https://www.facebook.com/profile.php?id=61596301937461'
  };
