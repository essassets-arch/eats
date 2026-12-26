import { assetUrl } from './assetUrl';

export const ASSETS = {
  // Brand wordmarks & logos (Eats nRoots — trimmed transparent variants from ENR LOGO-01.png)
  logoDark: assetUrl('assets/makhana/enr-logo.png'),
  logoLight: assetUrl('assets/makhana/enr-logo-light.png'),
  logoFooter: assetUrl('assets/makhana/enr-logo-light.png'),
  logoFavicon: assetUrl('assets/makhana/enr-favicon.png'),
  logoCurvedArch: assetUrl('assets/makhana/icons/logo-curved-arch.svg'),

  // UI & commerce icons
  cartIconDark: assetUrl('assets/makhana/icons/cart-pouch-dark.svg'),
  cartIconLight: assetUrl('assets/makhana/icons/cart-pouch-light.svg'),
  angledArrow: assetUrl('assets/icons/693a1b5e5f6d07fed59bbfaf_ecd.svg'),
  fiveStars: assetUrl('assets/images/693a18bfb81f272a0c881e10_fe.avif'),
  verifiedBadge: assetUrl('assets/icons/693b878dccdb83662fe13774_efdvsc.svg'),
  checkGreen: assetUrl('assets/icons/693c24d838364f389c3a01a4_check.svg'),
  xRed: assetUrl('assets/icons/693c255232535424e1e72011_letter-x_16083469.svg'),
  compareCheck: assetUrl('assets/icons/693f17931ad3446d89e1afe3_check-mark.svg'),
  compareClose: assetUrl('assets/icons/693f187f66e04ce6d259ccb0_close.svg'),
  videoPause: assetUrl('assets/icons/628299f8aa233b83918e24fd_Pause.svg'),
  videoPlay: assetUrl('assets/icons/628298b20ae0236682d4b87f_Play-24.svg'),

  // Social icons (proper recognizable Instagram, Facebook, YouTube, X vector glyphs — local route only, zero external redirects)
  socialIcons: [
    { src: assetUrl('assets/makhana/icons/social-instagram.svg'), alt: 'Instagram', to: '/contact' },
    { src: assetUrl('assets/makhana/icons/social-facebook.svg'), alt: 'Facebook', to: '/contact' },
    { src: assetUrl('assets/makhana/icons/social-youtube.svg'), alt: 'YouTube', to: '/contact' },
    { src: assetUrl('assets/makhana/icons/social-x.svg'), alt: 'X', to: '/contact' },
  ],

  // Press logos (4 tracks)
  pressTracks: [
    [
      assetUrl('assets/icons/693b664441b39bf8ce5c09da_645e961e61054643a93518f0_file2011.svg.svg'),
      assetUrl('assets/icons/693b6644147828344c988f26_645e96379e44ba579088677c_file2015.svg.svg'),
      assetUrl('assets/icons/693b664441b39bf8ce5c09da_645e961e61054643a93518f0_file2011.svg.svg'),
    ],
    [
      assetUrl('assets/icons/693b6644f1c8a1f26a07dbba_645e9554b543cb57f52f553a_file2012.svg.svg'),
      assetUrl('assets/icons/693b664473ae33894413706c_645e96379e44ba579088677c_file2015.svg-1.svg'),
      assetUrl('assets/icons/693b6644f1c8a1f26a07dbba_645e9554b543cb57f52f553a_file2012.svg.svg'),
    ],
    [
      assetUrl('assets/icons/693b6767e53fbb1ce6026ba4_645e9554b543cb57f52f553a_file2012.svg.svg'),
      assetUrl('assets/icons/693b676738c584e9a1098562_645e96379e44ba579088677c_file2015.svg.svg'),
      assetUrl('assets/icons/693b6767e53fbb1ce6026ba4_645e9554b543cb57f52f553a_file2012.svg.svg'),
    ],
    [
      assetUrl('assets/icons/693b6766dbbb37025349c17a_645e96379e44ba579088677c_file2015.svg-1.svg'),
      assetUrl('assets/icons/693b6766abbefc5859b4f4e7_645e954a8043cf27c74a6c8e_file2013.svg.svg'),
      assetUrl('assets/icons/693b6766dbbb37025349c17a_645e96379e44ba579088677c_file2015.svg-1.svg'),
    ],
  ],

  // Home 01 Hero & Sections (100% Makhana Photography & 1080p Hero Video)
  heroBannerVideo: assetUrl('assets/makhana/hero-makhana-banner.mp4'),
  heroBannerPoster: assetUrl('assets/makhana/lifestyle-flatlay-spices.jpg'),
  heroPouchBowl: assetUrl('assets/makhana/hero-pouch-bowl.png'),
  heroBaseWave: assetUrl('assets/images/6940641ed11f31a05d3d5205_Frame-97.avif'),
  floatingMakhanaSeed: assetUrl('assets/makhana/floating-makhana-seed.png'),

  introPhotoTopRight: assetUrl('assets/makhana/lifestyle-friends-makhana.jpg'),
  introPhotoLeft: assetUrl('assets/makhana/lifestyle-woman-snacking.jpg'),
  introPhotoMiddle: assetUrl('assets/makhana/lifestyle-outdoor-bowl.jpg'),

  snacksLeftEditorial: assetUrl('assets/makhana/editorial-snacking-indoor.jpg'),
  crunchBurstCard: assetUrl('assets/makhana/crunch-spice-burst.png'),
  productFloorShadow: assetUrl('assets/images/693b7ac2c35cfbbd839b4c02_evcdws.avif'),

  reviewsVideoMp4: assetUrl('assets/video/693a0d53ce426f450963dbf9-693b84ac8ecc7fdea35f4f34_0_Dust_Debris_1920x1080_mp4.mp4'),
  reviewsVideoWebm: assetUrl('assets/video/693a0d53ce426f450963dbf9-693b84ac8ecc7fdea35f4f34_0_Dust_Debris_1920x1080_webm-41.webm'),
  reviewsVideoPoster: assetUrl('assets/images/693a0d53ce426f450963dbf9-693b84ac8ecc7fdea35f4f34_0_Dust_Debris_1920x1080_poster.0000000.jpg'),

  pouringHandMakhana: assetUrl('assets/makhana/pouring-hand-makhana.png'),
  aboutHomeLeft: assetUrl('assets/makhana/makhana-harvest-roasting.jpg'),
  aboutHomeRight: assetUrl('assets/makhana/lifestyle-yoga-wellness.jpg'),
  footerHandPouch: assetUrl('assets/makhana/footer-hand-pouch.png'),

  socialMarqueePhotos: [
    {
      src: assetUrl('assets/makhana/lifestyle-flatlay-spices.jpg'),
      alt: 'Three bowls of slow-roasted peri peri, pudina mint, and pink salt makhana with whole spices.',
    },
    {
      src: assetUrl('assets/makhana/lifestyle-outdoor-bowl.jpg'),
      alt: 'Snacking on Eats nRoots roasted fox nuts outdoors in morning sunlight.',
    },
    {
      src: assetUrl('assets/makhana/editorial-snacking-indoor.jpg'),
      alt: 'Relaxed afternoon crunch with a matte terracotta Eats nRoots pouch.',
    },
    {
      src: assetUrl('assets/makhana/lifestyle-yoga-wellness.jpg'),
      alt: 'Post-yoga clean snacking with Himalayan pink salt roasted makhana.',
    },
    {
      src: assetUrl('assets/makhana/lifestyle-friends-makhana.jpg'),
      alt: 'Friends sharing roasted makhana bowls at a sunlit cafe table.',
    },
    {
      src: assetUrl('assets/makhana/makhana-harvest-roasting.jpg'),
      alt: 'Small-batch makhana slow-roasting in a traditional brass kadhai with ghee and spices.',
    },
    {
      src: assetUrl('assets/makhana/lifestyle-woman-snacking.jpg'),
      alt: 'Clean desk snacking with crunchy puffed Eats nRoots lotus seeds.',
    },
  ],

  // Home 02 assets
  home02Pouch1: assetUrl('assets/makhana/pouch-peri-peri.png'),
  home02Pouch2: assetUrl('assets/makhana/pouch-cheese-herbs.png'),
  home02Pouch3: assetUrl('assets/makhana/pouch-pink-salt.png'),
  home02BurstSplash: assetUrl('assets/makhana/crunch-spice-burst.png'),
  home02SideRight: assetUrl('assets/makhana/lifestyle-outdoor-bowl.jpg'),
  home02SideLeft: assetUrl('assets/makhana/lifestyle-friends-makhana.jpg'),
  home02VarietyBox: assetUrl('assets/makhana/makhana-variety-box.png'),
  home02CompareHand: assetUrl('assets/makhana/pouring-hand-makhana.png'),

  // Reviewer portraits
  avatars: [
    assetUrl('assets/images/693f1bb150b32a00937756dd_flowpay-user-lifestyle-outdoor.avif'),
    assetUrl('assets/images/693f1bb150b32a00937756cd_flowpay-user-profile-portrait.avif'),
    assetUrl('assets/images/693a0d53ce426f450963dfb2_user-4.avif'),
    assetUrl('assets/images/693a0d53ce426f450963df86_user-1.avif'),
    assetUrl('assets/images/693a0d53ce426f450963df2d_2151038327.avif'),
  ],

  // About 01 assets
  aboutHero4Packs: assetUrl('assets/makhana/hero-four-pack-spread.png'),
  aboutCommunity: assetUrl('assets/makhana/lifestyle-friends-makhana.jpg'),
  aboutTimelineImages: [
    assetUrl('assets/makhana/makhana-harvest-roasting.jpg'),
    assetUrl('assets/makhana/lifestyle-flatlay-spices.jpg'),
    assetUrl('assets/makhana/hero-pouch-bowl.jpg'),
    assetUrl('assets/makhana/lifestyle-woman-snacking.jpg'),
    assetUrl('assets/makhana/lifestyle-yoga-wellness.jpg'),
    assetUrl('assets/makhana/hero-four-pack-spread.jpg'),
  ],
  aboutPolaroids: [
    assetUrl('assets/makhana/lifestyle-woman-snacking.jpg'),
    assetUrl('assets/makhana/editorial-snacking-indoor.jpg'),
    assetUrl('assets/makhana/lifestyle-friends-makhana.jpg'),
    assetUrl('assets/makhana/lifestyle-outdoor-bowl.jpg'),
  ],

  // PDP & Contact & Admin assets
  pdpHeroSplash: assetUrl('assets/makhana/crunch-spice-burst.png'),
  pdpArchHandPhoto: assetUrl('assets/makhana/footer-hand-pouch.png'),
  lifestyleBannerBg: assetUrl('assets/makhana/lifestyle-friends-makhana.jpg'),
  pdpRetailLogos: [
    assetUrl('assets/images/6940683e51ff832b2c86fec0_logo-3.webp'),
    assetUrl('assets/images/6940683e51ff832b2c86febc_logo-4.webp'),
    assetUrl('assets/images/6940683e51ff832b2c86febe_logo-5.webp'),
    assetUrl('assets/images/6940683e51ff832b2c86feba_logo.webp'),
    assetUrl('assets/images/6940683e51ff832b2c86feb6_logo-2.webp'),
    assetUrl('assets/images/6940683e51ff832b2c86feb8_logo-1.webp'),
    assetUrl('assets/images/6940683e51ff832b2c86feb4_logo-6.webp'),
    assetUrl('assets/images/6940683e51ff832b2c86feb2_logo-8.webp'),
  ],

  // Blog hero/thumbnail photos
  blogHero1: assetUrl('assets/makhana/makhana-harvest-roasting.jpg'),
  blogHero2: assetUrl('assets/makhana/lifestyle-flatlay-spices.jpg'),
} as const;
