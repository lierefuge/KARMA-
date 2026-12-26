/* ============================================================
   KARMA — data/release-intel.js  (OTOMATİK ÜRETİLDİ)
   Son 30 günde çıkan GERÇEK parçalar + AI zenginleştirme alanı.

   Üretici : node tools/fetch-new-releases.js
   Kaynak  : iTunes Lookup API (country=TR) — albüm → parça
   Tarih   : 2026-12-26  ·  25 kayıt (25 tanesi depoda yok)

   ŞEMA (kayıt başına)
   -------------------
     title        gerçek parça adı
     artistId     oyundaki sanatçı kimliği (js/data/artists.js)
     artistName   oyundaki sahne adı
     album        albüm/single adı
     art          600x600 kapak
     releaseDate  YYYY-MM-DD (iTunes, TR)
     ms           süre (milisaniye)
     url          iTunes sayfası
     preview      30 sn ses önizlemesi (iTunes previewUrl) — yeni çıkışın
                  oyunda ÇALINABİLMESİNİ sağlar; yoksa null
     trackArtist  iTunes'un tam sanatçı dizesi ("Şehinşah & Hidra")
     isNew        real-songs.js'te YOK mu?
     intel        AI zenginleştirmesi — null ise henüz işlenmedi.
                  tools/ai-enrich.js doldurur; fetch bu alanı KORUR.
                  { genre, mood, energy, tempo, fit{playlistId:0..1},
                    note, tags[], model, v }

   DÜZENLEMEYİN — bir sonraki çalıştırmada üzerine yazılır.
   ============================================================ */
(function (K) {
  "use strict";
  K.RELEASE_INTEL = {
 "meta": {
  "asof": "2026-12-26",
  "window": 30,
  "source": "itunes-lookup-tr",
  "count": 25,
  "newCount": 25,
  "artistIds": {
   "sehinsah": 736313630,
   "weghrumi": 1564584641,
   "ceza": 127389488,
   "sagopa": 263633866,
   "ezhel": 1015463016,
   "benfero": 1363775273,
   "motive": 4626272,
   "uzi": 1448922098,
   "mavi": 1497144416,
   "lvbelc5": 1476999072,
   "saniser": 489573996,
   "normender": 1191518485,
   "gazapizm": 717795073,
   "khontkar": 651327571,
   "blok3": 1633245914,
   "reckol": 1505714059,
   "cakal": 322671226,
   "lilzey": 1478762401,
   "heijan": 1207443885,
   "muti": 1465923211,
   "era7capone": 1607891883,
   "ati242": 1422539373,
   "murda": 112316898,
   "patron": 159184160,
   "defkhan": 342309550,
   "contra": 1256287829,
   "hidra": 262372325,
   "joker": 1123499757,
   "sila": 268848049,
   "edis": 1359176380,
   "hadise": 171489403,
   "aleynatilki": 1141391002,
   "simge": 450650075,
   "melekmosso": 1274469906,
   "lierefuge": 1632511355,
   "deryaulug": 1118978883,
   "liashine": 1486825049
  },
  "generated": "2026-12-26T01:01:55.716Z"
 },
 "releases": {
  "mavi::kıyamet": {
   "title": "KIYAMET",
   "artistId": "mavi",
   "artistName": "Mavi",
   "album": "ØMEN",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/bf/3c/1bbf3c1c-888b-909b-e054-2cdb7ff600a9/711641611042.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-25",
   "ms": 153429,
   "url": "https://music.apple.com/tr/album/kiyamet/6851209244?i=6851209260&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/63/c3/1d/63c31dcc-84e3-3eee-5103-984523052287/mzaf_5547085565197767218.plus.aac.p.m4a",
   "trackArtist": "Mavi",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "dark",
    "energy": 10,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.8,
     "drilltr": 0.2,
     "newmusic": 0.9,
     "nightmode": 0.7,
     "popturkiye": 0.1
    },
    "note": "Karanlik ve kasvetli altyapisiyla dikkat ceken melankolik bir trap parcasi.",
    "tags": [
     "trap",
     "melankolik",
     "karanlik"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "mavi::manson": {
   "title": "MANSON",
   "artistId": "mavi",
   "artistName": "Mavi",
   "album": "ØMEN",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/bf/3c/1bbf3c1c-888b-909b-e054-2cdb7ff600a9/711641611042.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-25",
   "ms": 125373,
   "url": "https://music.apple.com/tr/album/manson/6851209244?i=6851209250&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/25/cd/b9/25cdb978-99c2-4274-c412-d573866e1e24/mzaf_14699546427792809245.plus.aac.p.m4a",
   "trackArtist": "Mavi",
   "isNew": true,
   "intel": {
    "genre": "rap",
    "mood": "aggressive",
    "energy": 10,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.9,
     "traptr": 0.85,
     "drilltr": 0.4,
     "newmusic": 0.9,
     "nightmode": 0.3,
     "popturkiye": 0.1
    },
    "note": "Manson göndermeleriyle dolu, sert ve agresif bir rap parçası.",
    "tags": [
     "sert rap",
     "agresif",
     "trap"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "mavi::omen": {
   "title": "OMEN",
   "artistId": "mavi",
   "artistName": "Mavi",
   "album": "ØMEN",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/bf/3c/1bbf3c1c-888b-909b-e054-2cdb7ff600a9/711641611042.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-25",
   "ms": 119184,
   "url": "https://music.apple.com/tr/album/omen/6851209244?i=6851209257&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e6/ec/d8/e6ecd864-d39a-d3f7-98cf-fec8d158b206/mzaf_10477237295832325277.plus.aac.p.m4a",
   "trackArtist": "Mavi",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "dark",
    "energy": 10,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.75,
     "drilltr": 0.2,
     "newmusic": 0.9,
     "nightmode": 0.8,
     "popturkiye": 0.1
    },
    "note": "Albümün konseptini yansıtan gizemli ve tempolu bir açılış tonu.",
    "tags": [
     "karanlik",
     "trap",
     "hiphop"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "mavi::rockstar": {
   "title": "ROCKSTAR",
   "artistId": "mavi",
   "artistName": "Mavi",
   "album": "ØMEN",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/bf/3c/1bbf3c1c-888b-909b-e054-2cdb7ff600a9/711641611042.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-25",
   "ms": 101726,
   "url": "https://music.apple.com/tr/album/rockstar/6851209244?i=6851209265&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8b/6b/94/8b6b9434-0676-f6b2-11ab-e1a72a57b7eb/mzaf_4599470043729616431.plus.aac.p.m4a",
   "trackArtist": "Mavi",
   "isNew": true,
   "intel": {
    "genre": "rap",
    "mood": "energetic",
    "energy": 10,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.9,
     "traptr": 0.85,
     "drilltr": 0.3,
     "newmusic": 0.9,
     "nightmode": 0.3,
     "popturkiye": 0.2
    },
    "note": "Yüksek enerjili vuruşlar ve iddialı sözlerle harmanlanmış dinamik yapı.",
    "tags": [
     "enerjik",
     "rockstar",
     "trap"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "mavi::tepecıksoundmafıa": {
   "title": "TEPECIKSOUNDMAFIA",
   "artistId": "mavi",
   "artistName": "Mavi",
   "album": "ØMEN",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/bf/3c/1bbf3c1c-888b-909b-e054-2cdb7ff600a9/711641611042.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-25",
   "ms": 134667,
   "url": "https://music.apple.com/tr/album/tepeciksoundmafia/6851209244?i=6851209252&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/59/2d/3b/592d3ba8-afa7-e3b2-592b-2d10262b7953/mzaf_7655145071126975743.plus.aac.p.m4a",
   "trackArtist": "Mavi & OsmanCello",
   "isNew": true,
   "intel": {
    "genre": "rap",
    "mood": "hyped",
    "energy": 10,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.8,
     "drilltr": 0.3,
     "newmusic": 0.85,
     "nightmode": 0.2,
     "popturkiye": 0.1
    },
    "note": "Çello dokunuşları ve sokak kültürünü birleştiren özgün bir iş birliği.",
    "tags": [
     "sokak",
     "etnik",
     "rap"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "patron::ti amo": {
   "title": "Ti Amo",
   "artistId": "patron",
   "artistName": "Patron",
   "album": "Ti Amo - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/4c/37/504c372d-53cc-6de3-7ac2-6b51dbb43d65/711641397267.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-25",
   "ms": 150234,
   "url": "https://music.apple.com/tr/album/ti-amo/6839963659?i=6839963661&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/aa/2b/16/aa2b1661-3cec-b033-b725-b315e604fe9f/mzaf_15315428537448814180.plus.aac.p.m4a",
   "trackArtist": "Patron",
   "isNew": true,
   "intel": {
    "genre": "rap",
    "mood": "chill",
    "energy": 10,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.5,
     "drilltr": 0.1,
     "newmusic": 0.9,
     "nightmode": 0.75,
     "popturkiye": 0.3
    },
    "note": "Patron'un romantik ve ritmik ögeleri ön plana çıkardığı akıcı şarkı.",
    "tags": [
     "melodik rap",
     "romantik",
     "hiphop"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "mavi::yenıcerı": {
   "title": "YENICERI",
   "artistId": "mavi",
   "artistName": "Mavi",
   "album": "ØMEN",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/bf/3c/1bbf3c1c-888b-909b-e054-2cdb7ff600a9/711641611042.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-25",
   "ms": 167172,
   "url": "https://music.apple.com/tr/album/yeniceri/6851209244?i=6851209247&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/91/d5/d2/91d5d282-1955-0330-ea84-f1ce975988ee/mzaf_11496629017305384529.plus.aac.p.m4a",
   "trackArtist": "Mavi",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "karanlık ve agresif",
    "energy": 7,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.8,
     "traptr": 0.8,
     "drilltr": 0.3,
     "newmusic": 0.6,
     "nightmode": 0.5,
     "popturkiye": 0.1
    },
    "note": "Sert trap altyapıları ve karanlık atmosferiyle öne çıkan hip-hop parçası.",
    "tags": [
     "trap",
     "hip-hop",
     "karanlık"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "motive::kimin umrunda ?": {
   "title": "Kimin Umrunda ?",
   "artistId": "motive",
   "artistName": "Motive",
   "album": "Kimin Umrunda ? - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c0/ec/17/c0ec1775-fb3d-7928-8ac8-f6fef5076b8d/0.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-18",
   "ms": 188444,
   "url": "https://music.apple.com/tr/album/kimin-umrunda/6846167673?i=6846167674&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fc/87/19/fc8719a1-dc57-da92-422f-d99ab78b6fa7/mzaf_3635189316716316561.plus.aac.p.m4a",
   "trackArtist": "Motive",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "karanlık, iddialı",
    "energy": 8,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.9,
     "traptr": 0.9,
     "drilltr": 0.3,
     "newmusic": 0.8,
     "nightmode": 0.6,
     "popturkiye": 0.1
    },
    "note": "Motive'nin vurucu trap beat'leri ve sert rhyme'larıyla öne çıkan dinamik parçası.",
    "tags": [
     "trap",
     "hip-hop",
     "motive"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "motive::kimin umrunda?": {
   "title": "Kimin Umrunda?",
   "artistId": "motive",
   "artistName": "Motive",
   "album": "Kimin Umrunda? - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c0/ec/17/c0ec1775-fb3d-7928-8ac8-f6fef5076b8d/0.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-18",
   "ms": 188444,
   "url": "https://music.apple.com/tr/album/kimin-umrunda/6846167673?i=6846167674&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fc/87/19/fc8719a1-dc57-da92-422f-d99ab78b6fa7/mzaf_3635189316716316561.plus.aac.p.m4a",
   "trackArtist": "Motive",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "karanlık",
    "energy": 8,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.9,
     "traptr": 0.85,
     "drilltr": 0.3,
     "newmusic": 0.9,
     "nightmode": 0.6,
     "popturkiye": 0.1
    },
    "note": "Motive'nin dinamik ve sert trap altyapısıyla öne çıkan enerjik parçası.",
    "tags": [
     "rap",
     "trap",
     "motive"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "contra::ulan bana mı diyor?": {
   "title": "Ulan bana mı diyor?",
   "artistId": "contra",
   "artistName": "Contra",
   "album": "Ulan bana mı diyor? - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a0/46/e4/a046e40c-a692-3c99-48ae-4bd88c3dc033/711641597933.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-17",
   "ms": 121236,
   "url": "https://music.apple.com/tr/album/ulan-bana-m%C4%B1-diyor/6848685749?i=6848685754&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/59/8f/ba/598fbaf8-f94c-5f62-c641-a1d8974c7f86/mzaf_2733638295358187623.plus.aac.p.m4a",
   "trackArtist": "Contra",
   "isNew": true,
   "intel": {
    "genre": "rap",
    "mood": "aggressive",
    "energy": 8,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.95,
     "traptr": 0.7,
     "drilltr": 0.2,
     "newmusic": 0.9,
     "nightmode": 0.1,
     "popturkiye": 0.1
    },
    "note": "Contra'nın kendine has agresif vokali ve dinamik altyapısıyla öne çıkan rap parçası.",
    "tags": [
     "türkçe rap",
     "agresif",
     "hip hop"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "khontkar::bıg boy flex (sengun)": {
   "title": "BIG BOY FLEX (SENGUN)",
   "artistId": "khontkar",
   "artistName": "Khontkar",
   "album": "BIG BOY FLEX (SENGUN) - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/69/13/d9/6913d9dc-f796-030f-f1b2-812905d355d5/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-15",
   "ms": 109056,
   "url": "https://music.apple.com/tr/album/big-boy-flex-sengun/6843041059?i=6843041435&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bd/21/a3/bd21a385-aa51-13f1-fed7-952f3c7c5e12/mzaf_17945004149105521920.plus.aac.p.m4a",
   "trackArtist": "Khontkar",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "energetic",
    "energy": 9,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.95,
     "drilltr": 0.3,
     "newmusic": 0.9,
     "nightmode": 0.2,
     "popturkiye": 0.1
    },
    "note": "Khontkar'dan sert bass'lar ve baskın ritimlerle dolu modern bir trap örneği.",
    "tags": [
     "trap",
     "banger",
     "flex"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "sila::bazen (elektra)": {
   "title": "Bazen (Elektra)",
   "artistId": "sila",
   "artistName": "Sıla",
   "album": "Elektra",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/5c/f9/685cf9c6-3923-db7f-8a2e-ffcf5dab5e0a/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-11",
   "ms": 200250,
   "url": "https://music.apple.com/tr/album/bazen-elektra/6832953276?i=6832953785&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ec/04/0d/ec040dbb-3564-3b6a-02d4-c8136a93c3c5/mzaf_14235161166518712238.plus.aac.p.m4a",
   "trackArtist": "Sıla & Tolga Şanlı",
   "isNew": true,
   "intel": {
    "genre": "pop",
    "mood": "melancholic",
    "energy": 4,
    "tempo": "slow",
    "fit": {
     "rapturkiye": 0.1,
     "traptr": 0,
     "drilltr": 0,
     "newmusic": 0.85,
     "nightmode": 0.8,
     "popturkiye": 0.9
    },
    "note": "Sıla ve Tolga Şanlı ortaklığından duygusal, akustik hissi yüksek zarif bir pop eser.",
    "tags": [
     "türkçe pop",
     "duygusal",
     "akustik"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "sehinsah::canım anam": {
   "title": "Canım Anam",
   "artistId": "sehinsah",
   "artistName": "Şehinşah",
   "album": "Canım Anam - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8b/55/fd/8b55fd58-2a4f-18d2-1f10-ed3122037040/0.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-11",
   "ms": 165017,
   "url": "https://music.apple.com/tr/album/can%C4%B1m-anam/6839239589?i=6839239590&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/76/71/e0/7671e032-0c44-e6be-73e0-ffbf41b90c66/mzaf_11246736038895075004.plus.aac.p.m4a",
   "trackArtist": "Şehinşah",
   "isNew": true,
   "intel": {
    "genre": "rap",
    "mood": "emotional",
    "energy": 6,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.9,
     "traptr": 0.5,
     "drilltr": 0.2,
     "newmusic": 0.85,
     "nightmode": 0.7,
     "popturkiye": 0.2
    },
    "note": "Şehinşah'ın özgün lirikalitesi ve melankolik melodileri birleştirdiği duygusal rap çalışma",
    "tags": [
     "türkçe rap",
     "melankolik",
     "lirikal"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "sila::evvel ezel (elektra)": {
   "title": "Evvel Ezel (Elektra)",
   "artistId": "sila",
   "artistName": "Sıla",
   "album": "Elektra",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/5c/f9/685cf9c6-3923-db7f-8a2e-ffcf5dab5e0a/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-11",
   "ms": 182016,
   "url": "https://music.apple.com/tr/album/evvel-ezel-elektra/6832953276?i=6832953493&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dd/59/f8/dd59f891-5434-7d80-0fd3-d942f93ad849/mzaf_9387045842991271515.plus.aac.p.m4a",
   "trackArtist": "Sıla & Tolga Şanlı",
   "isNew": true,
   "intel": {
    "genre": "pop",
    "mood": "calm",
    "energy": 3,
    "tempo": "slow",
    "fit": {
     "rapturkiye": 0.1,
     "traptr": 0,
     "drilltr": 0,
     "newmusic": 0.85,
     "nightmode": 0.85,
     "popturkiye": 0.85
    },
    "note": "Sakin atmosferi ve derin vokal icrasıyla öne çıkan gece dinlemelik pop düzenlemesi.",
    "tags": [
     "türkçe pop",
     "sakin",
     "gece"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "khontkar::gelmez": {
   "title": "GELMEZ",
   "artistId": "khontkar",
   "artistName": "Khontkar",
   "album": "GELMEZ - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/55/fb/d6/55fbd6e2-4fe6-9632-0a22-11b8a8942f17/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-10",
   "ms": 137500,
   "url": "https://music.apple.com/tr/album/gelmez/6844993334?i=6844993345&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/75/e3/9975e3c0-2a24-dbcc-a72f-2a438fcc3526/mzaf_1697247387723766882.plus.aac.p.m4a",
   "trackArtist": "Khontkar, Tuby & Keskin",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "dark",
    "energy": 8,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.9,
     "drilltr": 0.4,
     "newmusic": 0.85,
     "nightmode": 0.4,
     "popturkiye": 0.1
    },
    "note": "Khontkar, Tuby ve Keskin iş birliğiyle karanlık atmosferli sert bir trap parçası.",
    "tags": [
     "trap",
     "karanlık",
     "düet"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "sehinsah::istemiyorum": {
   "title": "İstemiyorum",
   "artistId": "sehinsah",
   "artistName": "Şehinşah",
   "album": "İstemiyorum - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dc/54/05/dc54051b-210e-a98f-6f13-7227ac83e7bf/0.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-04",
   "ms": 162989,
   "url": "https://music.apple.com/tr/album/i-stemiyorum/6835952966?i=6835952967&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/62/58/a2/6258a2a5-954a-be2b-b5a2-503d84def4fd/mzaf_9534373443400149970.plus.aac.p.m4a",
   "trackArtist": "Şehinşah",
   "isNew": true,
   "intel": {
    "genre": "rap",
    "mood": "aggressive",
    "energy": 8,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.95,
     "traptr": 0.8,
     "drilltr": 0.2,
     "newmusic": 0.9,
     "nightmode": 0.3,
     "popturkiye": 0.1
    },
    "note": "Şehinşah'ın kendine has vokal üslubu ve dinamik altyapısıyla öne çıkan yüksek enerjili rap",
    "tags": [
     "rap",
     "türkçe rap",
     "hip-hop"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "mavi::øutro": {
   "title": "øutro",
   "artistId": "mavi",
   "artistName": "Mavi",
   "album": "øutro - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/aa/23/91/aa2391e7-2a0f-897d-bed6-c98979d80804/711641439622.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-04",
   "ms": 128000,
   "url": "https://music.apple.com/tr/album/%C3%B8utro/6842419919?i=6842420108&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/51/e1/67/51e167ff-a508-2e5e-ab72-8ff8d812a09d/mzaf_15882237589547604748.plus.aac.p.m4a",
   "trackArtist": "Mavi",
   "isNew": true,
   "intel": {
    "genre": "rnb",
    "mood": "melancholic",
    "energy": 4,
    "tempo": "slow",
    "fit": {
     "rapturkiye": 0.5,
     "traptr": 0.4,
     "drilltr": 0.1,
     "newmusic": 0.85,
     "nightmode": 0.9,
     "popturkiye": 0.3
    },
    "note": "Mavi'nin duygusal vokalleri ve atmosferik altyapısıyla geceye uygun melankolik bir R&B kap",
    "tags": [
     "r&b",
     "melankolik",
     "gece"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "deryaulug::yansıma (senfonik versiyon)": {
   "title": "Yansıma (Senfonik Versiyon)",
   "artistId": "deryaulug",
   "artistName": "Derya Uluğ",
   "album": "Yansıma (Senfonik Versiyon) - Single",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5c/48/8f/5c488fdf-2263-9c99-a974-4dbaa35500b5/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-12-03",
   "ms": 171356,
   "url": "https://music.apple.com/tr/album/yans%C4%B1ma-senfonik-versiyon/6842608129?i=6842608138&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e1/37/0d/e1370da4-bade-511f-0368-d715647942af/mzaf_13154726862796346314.plus.aac.p.m4a",
   "trackArtist": "Derya Uluğ & Asil Gök",
   "isNew": true,
   "intel": {
    "genre": "pop",
    "mood": "dramatic",
    "energy": 6,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0,
     "traptr": 0,
     "drilltr": 0,
     "newmusic": 0.8,
     "nightmode": 0.5,
     "popturkiye": 0.9
    },
    "note": "Derya Uluğ ve Asil Gök düetinin senfonik düzenlemelerle zenginleştirilmiş görkemli versiyo",
    "tags": [
     "pop",
     "senfonik",
     "düet"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "lvbelc5::askımı supurduler": {
   "title": "ASKIMI SUPURDULER",
   "artistId": "lvbelc5",
   "artistName": "Lvbel C5",
   "album": "HER ŞEYE RAĞMEN GÜLÜMSE",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1a/86/29/1a8629aa-e37e-e15d-de89-63256213ec23/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-11-27",
   "ms": 115500,
   "url": "https://music.apple.com/tr/album/askimi-supurduler/6839169118?i=6839169226&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c4/44/3b/c4443b7b-b3a4-a358-7f23-4c5963e438ba/mzaf_8547106759515468002.plus.aac.p.m4a",
   "trackArtist": "Lvbel C5 & AKDO",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "energetic",
    "energy": 9,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.9,
     "traptr": 0.95,
     "drilltr": 0.3,
     "newmusic": 0.8,
     "nightmode": 0.2,
     "popturkiye": 0.2
    },
    "note": "Lvbel C5 ve AKDO'dan kulüp atmosferine uygun, hareketli ve sert beat'lere sahip bir trap p",
    "tags": [
     "trap",
     "türkçe trap",
     "enerjik"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "lvbelc5::ayşe fatma": {
   "title": "AYŞE FATMA",
   "artistId": "lvbelc5",
   "artistName": "Lvbel C5",
   "album": "HER ŞEYE RAĞMEN GÜLÜMSE",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1a/86/29/1a8629aa-e37e-e15d-de89-63256213ec23/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-11-27",
   "ms": 97431,
   "url": "https://music.apple.com/tr/album/ays-e-fatma/6839169118?i=6839169444&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/06/d7/db06d702-4d9a-bfcf-9682-6b908c64599c/mzaf_12037563429899065206.plus.aac.p.m4a",
   "trackArtist": "Lvbel C5 & AKDO",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "playful",
    "energy": 8,
    "tempo": "mid",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.9,
     "drilltr": 0.2,
     "newmusic": 0.8,
     "nightmode": 0.2,
     "popturkiye": 0.3
    },
    "note": "Akılda kalıcı nakaratı ve bass ağırlıklı prodüksiyonuyla öne çıkan eğlenceli bir trap çalı",
    "tags": [
     "trap",
     "eğlenceli",
     "bass"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "lvbelc5::bı̇znıs mı̇znıs": {
   "title": "BİZNIS MİZNIS",
   "artistId": "lvbelc5",
   "artistName": "Lvbel C5",
   "album": "HER ŞEYE RAĞMEN GÜLÜMSE",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1a/86/29/1a8629aa-e37e-e15d-de89-63256213ec23/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-11-27",
   "ms": 106466,
   "url": "https://music.apple.com/tr/album/bi-znis-mi-znis/6839169118?i=6839169122&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0e/0c/5b/0e0c5bb6-5d59-1435-cdf2-483df391d2e6/mzaf_4469146491607456851.plus.aac.p.m4a",
   "trackArtist": "Lvbel C5, AKDO & Artz",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "confident",
    "energy": 9,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.9,
     "traptr": 0.95,
     "drilltr": 0.4,
     "newmusic": 0.8,
     "nightmode": 0.2,
     "popturkiye": 0.1
    },
    "note": "Artz, AKDO ve Lvbel C5 ortaklığından çıkan, yüksek tempolu ve iddialı bir trap marşı.",
    "tags": [
     "trap",
     "hip-hop",
     "yüksek tempo"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "lvbelc5::dı̇sko partı̇zane": {
   "title": "DİSKO PARTİZANE",
   "artistId": "lvbelc5",
   "artistName": "Lvbel C5",
   "album": "HER ŞEYE RAĞMEN GÜLÜMSE",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1a/86/29/1a8629aa-e37e-e15d-de89-63256213ec23/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-11-27",
   "ms": 110715,
   "url": "https://music.apple.com/tr/album/di-sko-parti-zane/6839169118?i=6839169218&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ab/3e/34/ab3e34d7-b7ba-4148-5c2e-6dc753c16014/mzaf_16708739908366675032.plus.aac.p.m4a",
   "trackArtist": "Lvbel C5 & AKDO",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "hareketli, eğlenceli",
    "energy": 9,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.8,
     "traptr": 0.9,
     "drilltr": 0.2,
     "newmusic": 0.85,
     "nightmode": 0.2,
     "popturkiye": 0.4
    },
    "note": "AKDO prodüksiyonlu yüksek enerjili club ve kulüp odaklı eğlenceli trap ritimleri.",
    "tags": [
     "lvbel c5",
     "akdo",
     "club trap"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "sila::makaslı film (elektra)": {
   "title": "Makaslı Film (Elektra)",
   "artistId": "sila",
   "artistName": "Sıla",
   "album": "Elektra",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/5c/f9/685cf9c6-3923-db7f-8a2e-ffcf5dab5e0a/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-11-27",
   "ms": 215317,
   "url": "https://music.apple.com/tr/album/makasl%C4%B1-film-elektra/6832953276?i=6832953502&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/ff/b8/54ffb892-c91b-ea3e-4c6b-335a5691a344/mzaf_11653312509461044663.plus.aac.p.m4a",
   "trackArtist": "Sıla & Tolga Şanlı",
   "isNew": true,
   "intel": {
    "genre": "pop",
    "mood": "melankolik, duygusal",
    "energy": 4,
    "tempo": "slow",
    "fit": {
     "rapturkiye": 0,
     "traptr": 0,
     "drilltr": 0,
     "newmusic": 0.75,
     "nightmode": 0.8,
     "popturkiye": 0.9
    },
    "note": "Sıla'nın güçlü vokaline eşlik eden akustik ağırlıklı, derin ve duygusal bir pop eseri.",
    "tags": [
     "sıla",
     "akustik pop",
     "melankoli"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "lvbelc5::saldır saldır": {
   "title": "SALDIR SALDIR",
   "artistId": "lvbelc5",
   "artistName": "Lvbel C5",
   "album": "HER ŞEYE RAĞMEN GÜLÜMSE",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1a/86/29/1a8629aa-e37e-e15d-de89-63256213ec23/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-11-27",
   "ms": 154024,
   "url": "https://music.apple.com/tr/album/saldir-saldir/6839169118?i=6839169134&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9c/ab/ac/9cabacd5-d993-7a0e-d636-f130b668fbdc/mzaf_8127212374914544265.plus.aac.p.m4a",
   "trackArtist": "Lvbel C5, AKDO & İsmail YK",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "coşkulu, yüksek enerji",
    "energy": 10,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.8,
     "traptr": 0.85,
     "drilltr": 0.2,
     "newmusic": 0.9,
     "nightmode": 0.1,
     "popturkiye": 0.7
    },
    "note": "İsmail YK dokunuşuyla pop-trap füzyonu oluşturan son derece hareketli bir parti parçası.",
    "tags": [
     "lvbel c5",
     "ismail yk",
     "party trap"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  },
  "lvbelc5::spotıfy yemeğı̇": {
   "title": "SPOTIFY YEMEĞİ",
   "artistId": "lvbelc5",
   "artistName": "Lvbel C5",
   "album": "HER ŞEYE RAĞMEN GÜLÜMSE",
   "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1a/86/29/1a8629aa-e37e-e15d-de89-63256213ec23/cover.jpg/600x600bb.jpg",
   "releaseDate": "2026-11-27",
   "ms": 126583,
   "url": "https://music.apple.com/tr/album/spotify-yemeg-i/6839169118?i=6839169212&uo=4",
   "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1e/2a/5c/1e2a5c54-2774-6739-3ad8-c317805f233e/mzaf_8286271605667092833.plus.aac.p.m4a",
   "trackArtist": "Lvbel C5 & AKDO",
   "isNew": true,
   "intel": {
    "genre": "trap",
    "mood": "tempolu, mizahi",
    "energy": 8,
    "tempo": "fast",
    "fit": {
     "rapturkiye": 0.85,
     "traptr": 0.9,
     "drilltr": 0.3,
     "newmusic": 0.85,
     "nightmode": 0.2,
     "popturkiye": 0.3
    },
    "note": "Lvbel C5 ve AKDO'dan dinamik altyapılı, akılda kalıcı nakaratlı güncel trap örneği.",
    "tags": [
     "lvbel c5",
     "akdo",
     "trap"
    ],
    "model": "gemini-3.5-flash",
    "v": 1
   }
  }
 }
};
})(window.K = window.K || {});
