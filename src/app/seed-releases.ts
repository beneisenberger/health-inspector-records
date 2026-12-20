import { Release } from './models';

// Original catalog, importable from the admin portal. Stock starts at 0; set it in Admin > Releases.
export const SEED_RELEASES: Release[] =  [
  {
    "id": "hi-013",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_gbVBkq2gqyh",
    "artist": "Ben Eisenberger",
    "title": "Ben Eisenberger Chamber Group",
    "year": 2025,
    "catalog": "HI-013",
    "imageUrl": "/assets/becg.jpg",
    "description": "Ben Eisenberger Chamber Group on limited-run 12\" vinyl. Also available as a bundle with the \"Soloists\" LP.",
    "bandcampUrl": "https://beneisenberger.bandcamp.com/album/ben-eisenberger-chamber-group",
    "formats": [
      {
        "type": "Vinyl LP",
        "price": 20,
        "stock": 213
      },
      {
        "type": "Vinyl LP + Soloists LP (Plastic Miracles) bundle",
        "price": 30,
        "stock": 46
      }
    ],
    "order": 13,
    "spotifyUrl": "https://open.spotify.com/album/5I7iHSJtt2dzwisKAc5k7e",
    "appleMusicUrl": "https://music.apple.com/us/album/ben-eisenberger-chamber-group/1812739274",
    "discogsUrl": "https://www.discogs.com/release/38918623-Ben-Eisenberger-Ben-Eisenberger-Chamber-Group"
  },
  {
    "id": "hi-012",
    "year": 2019,
    "artist": "B.B. Sledge",
    "title": "Goddamn",
    "catalog": "HI-012",
    "imageUrl": "/assets/goddamn.jpg",
    "description": "Goddamn, the debut single from B.B. Sledge, the indie songwriting project of Andy Cubrich and Ryan Menchaca.",
    "bandcampUrl": "https://bbsledge.bandcamp.com/track/goddamn",
    "formats": [],
    "order": 12
  },
  {
    "id": "hi-011",
    "year": 2018,
    "artist": "apologies",
    "title": "dreams/empathetic",
    "catalog": "HI-011",
    "imageUrl": "/assets/dreams-empathetic.jpg",
    "description": "Digital release from apologies, Blake Kostszewa's goth/new-wave project.",
    "bandcampUrl": "https://apologiesband.bandcamp.com/album/dreams-empathetic",
    "formats": [],
    "order": 11
  },
  {
    "id": "hi-010",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_k32B18K49DE",
    "artist": "Tom Bartolomei",
    "title": "Red Line",
    "year": 2019,
    "catalog": "HI-010",
    "imageUrl": "/assets/redline.jpg",
    "description": "A collection of songs spanning several years, this is Tom Bartolomei of Hussies' first solo release. Recorded to tape by Stephen Bartolomei, who also has mixing credits as well as backing guitar.",
    "bandcampUrl": "https://tombartolomei.bandcamp.com/album/red-line",
    "spotifyUrl": "https://open.spotify.com/album/3FyL7sEC4K2BcP3LaOCAyW",
    "appleMusicUrl": "https://music.apple.com/us/album/red-line/1463302377",
    "discogsUrl": "https://www.discogs.com/Tom-Bartolomei-Red-Line/release/13605006",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 0
      }
    ],
    "order": 10
  },
  {
    "id": "hi-009",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_JkdZU6mngfn",
    "artist": "Screaming Plastic",
    "title": "Screaming Plastic",
    "year": 2019,
    "catalog": "HI-009",
    "imageUrl": "/assets/screamingplasticcd.jpg",
    "description": "The New Music USA-sponsored proper album from Omaha's avant-classical improvisers. This collection is taken from several improvisations all recorded live at Omaha's ARC Studios by Ben Brodin, and edited to fit the album format.",
    "bandcampUrl": "https://screamingplastic.bandcamp.com/album/screaming-plastic-2",
    "spotifyUrl": "https://open.spotify.com/album/1vflLDG3YgkcVHYZFkI9KB",
    "appleMusicUrl": "https://music.apple.com/us/album/screaming-plastic/1448307390",
    "discogsUrl": "https://www.discogs.com/Screaming-Plastic-Screaming-Plastic/release/13057442",
    "formats": [
      {
        "type": "CD",
        "price": 10,
        "stock": 200
      }
    ],
    "order": 9
  },
  {
    "id": "hi-008",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_fmIVNOyKHdZ",
    "artist": "Hussies",
    "title": "Fast",
    "year": 2019,
    "catalog": "HI-008",
    "imageUrl": "/assets/fast.jpg",
    "description": "Definitely one of Hussies' most melodic collection of songs to date, this release completes the 'Going Nowhere Fast' series of cassettes, and is a nice dip into the band's guitar-driven sound.",
    "bandcampUrl": "https://hussiesband.bandcamp.com/album/fast",
    "spotifyUrl": "https://open.spotify.com/album/392s2wonCedvrFEwyo7iVa",
    "appleMusicUrl": "https://music.apple.com/us/album/fast/1475113685",
    "discogsUrl": "https://www.discogs.com/Hussies-Going/release/12852847",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 0
      }
    ],
    "order": 8
  },
  {
    "id": "hi-007",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_d6Tt4GxBLcH",
    "artist": "Ben Eisenberger",
    "title": "Three Islands",
    "year": 2018,
    "catalog": "HI-007",
    "imageUrl": "/assets/threeislands.jpg",
    "description": "Ben Eisenberger's first solo release and introduction to his soft folk songwriting. The album presents itself as stark and light, with very exposed vocals and intricate guitar playing in this live-take tracks, accompannied by Hannah Mayer's overdubbed cello.",
    "bandcampUrl": "https://beneisenberger.bandcamp.com/album/three-islands",
    "spotifyUrl": "https://open.spotify.com/album/3JwKDzAId4pbz2wihicKzi",
    "appleMusicUrl": "https://music.apple.com/us/album/three-islands/1392807955",
    "discogsUrl": "https://www.discogs.com/Ben-Eisenberger-Three-Islands/release/12852472",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 41
      },
      {
        "type": "CD",
        "price": 7,
        "stock": 0
      }
    ],
    "order": 7
  },
  {
    "id": "hi-006",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_JFDjGPkKi6b",
    "artist": "FiFi NoNo",
    "title": "FiFi NoNo",
    "year": 2018,
    "catalog": "HI-006",
    "imageUrl": "/assets/fifinonotape.jpg",
    "description": "A slightly more polished, but equally as dark self-titled release from the Omaha hardcore band. Heavy and quick riffs sludge through booming low chords and clashing tritones to make a delightfully intense-but-brisk output.",
    "bandcampUrl": "https://fifinono.bandcamp.com/album/fifi-nono",
    "spotifyUrl": "https://open.spotify.com/album/6XgcAIcbQZkYadnjpD2FsW",
    "appleMusicUrl": "https://music.apple.com/us/album/fifi-nono-ep/1393892184",
    "discogsUrl": "https://www.discogs.com/FiFi-NoNo-FiFi-NoNo/release/12852886",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 0
      }
    ],
    "order": 6
  },
  {
    "id": "hi-005",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_uchdw41utvQ",
    "artist": "Hussies",
    "title": "Nowhere",
    "year": 2017,
    "catalog": "HI-005",
    "imageUrl": "/assets/nowhere.jpg",
    "description": "Hussies' first recording post-hiatus, this album captures the mood of singer Tom Bartolomei struggling with love, overindulgence, and the typical happenings of a mid-twenties midwestern songwriter.",
    "bandcampUrl": "https://hussiesband.bandcamp.com/album/nowhere",
    "spotifyUrl": "https://open.spotify.com/album/3rgM7j12HTrgf2d6uC3xd5",
    "appleMusicUrl": "https://music.apple.com/us/album/nowhere/1393349793",
    "discogsUrl": "https://www.discogs.com/Hussies-Nowhere/release/12852829",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 0
      }
    ],
    "order": 5
  },
  {
    "id": "hi-004",
    "artist": "Screaming Plastic",
    "title": "Live Improvisations 2",
    "year": 2017,
    "catalog": "HI-004",
    "imageUrl": "/assets/liveimprov2.jpg",
    "description": "Screaming Plastic's second collection of live improvisations to be dubbed to tape - recorded in the same way as the others previous.",
    "bandcampUrl": "https://screamingplastic.bandcamp.com/album/live-improvisations-2",
    "spotifyUrl": "",
    "appleMusicUrl": "",
    "discogsUrl": "https://www.discogs.com/Screaming-Plastic-Live-Improvisations-2/release/12852759",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 20
      }
    ],
    "order": 4
  },
  {
    "id": "hi-003",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_EwXE0vvzi2k",
    "artist": "FiFi NoNo",
    "title": "Songs for the Anxious",
    "year": 2017,
    "catalog": "HI-003",
    "imageUrl": "/assets/songsfortheanxious.jpg",
    "description": "A quickly-recorded demo of sorts for the Omaha punk band. This tape is raw and loud, mixing elements of hardcore punk, metal, industrial, and sideways guitar riffs.",
    "bandcampUrl": "https://fifinono.bandcamp.com/album/songs-for-the-anxious",
    "spotifyUrl": "https://open.spotify.com/album/1D34vPjYhVgUbLS8qhKZBk",
    "appleMusicUrl": "https://music.apple.com/us/album/songs-for-the-anxious-ep/1393386174",
    "discogsUrl": "https://www.discogs.com/FiFi-NoNo-Songs-for-the-Anxious/release/12852862",
    "formats": [
      {
        "type": "Cassette",
        "price": 7,
        "stock": 0
      }
    ],
    "order": 3
  },
  {
    "id": "hi-002",
    "artist": "Screaming Plastic",
    "title": "Live Improvisations",
    "year": 2017,
    "catalog": "HI-002",
    "imageUrl": "/assets/liveimprov.jpg",
    "description": "The first collection of improvisations from the Omaha chamber group, recorded directly from room to iPhone and then dubbed onto tape. Simple and surprisingly effective to put you into a good headspace.",
    "bandcampUrl": "https://screamingplastic.bandcamp.com/album/live-improvisations",
    "spotifyUrl": "",
    "appleMusicUrl": "",
    "discogsUrl": "https://www.discogs.com/Screaming-Plastic-Live-Improvisations/master/1486460",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 18
      }
    ],
    "order": 2
  },
  {
    "id": "hi-001",
    "youtubeMusicUrl": "https://music.youtube.com/browse/MPREb_OCC5QS6KOOD",
    "artist": "Hussies",
    "title": "Going",
    "year": 2016,
    "catalog": "HI-001",
    "imageUrl": "/assets/going.jpg",
    "description": "The first Hussies release - this album was recorded in a basement ca. 2013, and possesses an overall very different vibe than more recent recordings - much more hardcore punk than melodic.",
    "bandcampUrl": "https://hussiesband.bandcamp.com/album/going-2",
    "spotifyUrl": "https://open.spotify.com/album/2eU7LgMOx4t5FkBeKm1RXV",
    "appleMusicUrl": "https://music.apple.com/us/album/going/1405204177",
    "discogsUrl": "https://www.discogs.com/Hussies-Going/release/12852847",
    "formats": [
      {
        "type": "Cassette",
        "price": 5,
        "stock": 25
      }
    ],
    "order": 1
  }
];
