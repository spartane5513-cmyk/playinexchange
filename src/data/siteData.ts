export interface BannerSlide {
  src: string;
  alt: string;
  targetTab?: AppTab;
}

export interface GameCard {
  id: number;
  title: string;
  img: string;
  fullWidth?: boolean;
  liveCounts?: { cricket: number; soccer: number; tennis: number };
  hasLiveBadge?: boolean;
  targetTab: AppTab;
}

export type AppTab = "home" | "exch" | "sports" | "in-play" | "casino" | "slots";

export const WHATSAPP_URL = "https://wa.me/917424955761";

export function openWhatsApp() {
  if (typeof window !== "undefined") {
    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  }
}

export const ASSETS = {
  desktopBanner:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/desktopbanner.jpg",
  logo: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/logos/playinexch.png",
  signUpBtn:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/sign-up.svg",
  loginBtn:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/login.svg",
  liveIcon:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/live.svg",
  modalAthletesBanner:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/bannerexch.png",
  legalBadge:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/footer/LEGAL.png",
  supportBadge:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/footer/SUPPORT.png",
  googleIcon:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/google.jpg",
  facebookIcon:
    "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/facebook.png",
  otpIcon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/otp.png",
  navIcons: {
    exch: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/exch.png",
    sports:
      "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/sports.png",
    home: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/home.png",
    inPlay:
      "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/in-play.png",
    account:
      "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/account.png",
  },
  joinFeatures: [
    {
      icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/joinNow/withdrawInstant.svg",
      label: "Instant Withdrawals & Deposits",
    },
    {
      icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/joinNow/customerSupport.svg",
      label: "24/7 Customer Service",
    },
    {
      icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/joinNow/p2p.svg",
      label: "Player to Player Transfer",
    },
    {
      icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/joinNow/liveStream.svg",
      label: "Live Stream of Events",
    },
    {
      icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/joinNow/referralBonus.svg",
      label: "300 Rupees Referral Bonus",
    },
  ],
};

export const PROMO_BANNERS: BannerSlide[] = [
  {
    src: "https://d2g8jl9s27zu.cloudfront.net/uploads/Winmatch/Playin/pl_7.jpg?v=1",
    alt: "Ez Dealer Winmatch",
    targetTab: "casino",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/4.jpg",
    alt: "Enjoy Instant Deposits with Playinexchange99",
    targetTab: "home",
  },
  {
    src: "https://s3.ap-south-1.amazonaws.com/tokyo.assets/scrollingbanners/game_3rd.jpg",
    alt: "Playinexchange Promo",
    targetTab: "home",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/uploads/playinexch247.jpg?v1",
    alt: "Playinexch Switch to Playinexch99",
    targetTab: "home",
  },
  {
    src: "https://s3.ap-south-1.amazonaws.com/tokyo.assets/scrollingbanners/game_1st.jpg",
    alt: "Playinexchange Banner",
    targetTab: "home",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/1.jpg",
    alt: "Playinexchange Promotional Banner",
    targetTab: "home",
  },
  {
    src: "https://d2g8jl9s27zu.cloudfront.net/uploads/Skyward/Playin/pl_1.jpg?v=1",
    alt: "Skyward promotional banner",
    targetTab: "slots",
  },
  {
    src: "https://d2g8jl9s27zu.cloudfront.net/uploads/Avion/Playin/pl_1.jpg?v=1",
    alt: "Avion",
    targetTab: "slots",
  },
  {
    src: "https://d2g8jl9s27zu.cloudfront.net/uploads/Aviatrix/Playin/pl_1.jpg?v=1",
    alt: "Aviatrix Promotional Banner",
    targetTab: "slots",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/2.jpg",
    alt: "Claim Weekly Losing Bonus with Playinexchange",
    targetTab: "home",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/winmatch.jpg",
    alt: "Enjoy Roulette, Teen patti & Andar Bahar on Playinexchange",
    targetTab: "casino",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/3.jpg",
    alt: "Reach out for any support 24/7 Available on Playinexchange",
    targetTab: "home",
  },
  {
    src: "https://s3.ap-south-1.amazonaws.com/tokyo.assets/scrollingbanners/game_2.jpg",
    alt: "Play Aviator and Win more with Playinexchange99",
    targetTab: "slots",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/5.jpg",
    alt: "Now Enjoy Everyday 1000+ Sports Promotional Banner",
    targetTab: "sports",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/6.jpg",
    alt: "3000+ Live Casino Games available on Playinexchange",
    targetTab: "casino",
  },
  {
    src: "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/7.jpg",
    alt: "Enjoy up to ₹300 Cash Bonus with Playinexchange",
    targetTab: "home",
  },
];

export const SPORTS_BANNERS: string[] = [
  "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/sb/5.jpg",
  "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/sb/1.jpg",
  "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/sb/2.jpg",
  "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/sb/3.jpg",
  "https://d1gvwx1uptx1i3.cloudfront.net/pi/banners/sb/4.jpg",
];

export const HOME_CARDS: GameCard[] = [
  {
    id: 1,
    title: "Live Sports",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/1.jpg",
    fullWidth: true,
    liveCounts: { cricket: 6, soccer: 6, tennis: 0 },
    targetTab: "in-play",
  },
  {
    id: 2,
    title: "Teen Patti",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/2.jpg",
    targetTab: "casino",
  },
  {
    id: 3,
    title: "Andhar Bahar",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/3.jpg",
    targetTab: "casino",
  },
  {
    id: 4,
    title: "Roulette",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/4.jpg",
    targetTab: "casino",
  },
  {
    id: 5,
    title: "Cricket",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/5.jpg",
    targetTab: "exch",
  },
  {
    id: 6,
    title: "Live Casino",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/6.jpg",
    fullWidth: true,
    targetTab: "casino",
  },
  {
    id: 7,
    title: "Sportsbook",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/7.jpg",
    targetTab: "sports",
  },
  {
    id: 8,
    title: "Evolution",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/8.jpg",
    targetTab: "casino",
  },
  {
    id: 9,
    title: "Ezugi",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/9.jpg",
    targetTab: "casino",
  },
  {
    id: 10,
    title: "XPG",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/10.jpg",
    targetTab: "casino",
  },
  {
    id: 11,
    title: "Spribe",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/11.jpg",
    targetTab: "slots",
  },
  {
    id: 12,
    title: "Inout",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/12.jpg",
    targetTab: "slots",
  },
  {
    id: 13,
    title: "Pigaboom",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/13.jpg",
    targetTab: "slots",
  },
  {
    id: 14,
    title: "Aviatrix",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/14.jpg",
    targetTab: "slots",
  },
  {
    id: 15,
    title: "Jetx",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/15.jpg",
    targetTab: "slots",
  },
  {
    id: 16,
    title: "Jacktop",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/16.jpg",
    targetTab: "casino",
  },
  {
    id: 17,
    title: "Sports - Inplay",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/17.jpg",
    hasLiveBadge: true,
    targetTab: "in-play",
  },
  {
    id: 18,
    title: "Slots",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/18.jpg",
    targetTab: "slots",
  },
  {
    id: 19,
    title: "BetGames",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/19.jpg",
    targetTab: "casino",
  },
  {
    id: 20,
    title: "Winmatch Roulette",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/20.jpg",
    targetTab: "casino",
  },
  {
    id: 21,
    title: "BetOnGames",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/21.jpg",
    targetTab: "slots",
  },
  {
    id: 22,
    title: "TVBET",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/22.jpg",
    targetTab: "casino",
  },
  {
    id: 23,
    title: "7Mojos",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/23.jpg",
    targetTab: "casino",
  },
  {
    id: 24,
    title: "ElCasino",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/24.jpg",
    targetTab: "casino",
  },
  {
    id: 25,
    title: "Ultimate AB",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/25.jpg",
    targetTab: "casino",
  },
  {
    id: 26,
    title: "Ultimate Roulette",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/26.jpg",
    targetTab: "casino",
  },
  {
    id: 27,
    title: "1 Day Teenpatti",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/27.jpg",
    targetTab: "casino",
  },
  {
    id: 28,
    title: "Turbo Games",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/28.jpg",
    targetTab: "slots",
  },
  {
    id: 29,
    title: "Winmatch Studio",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/29.jpg",
    fullWidth: true,
    targetTab: "casino",
  },
  {
    id: 30,
    title: "Horse Racing",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/30.jpg",
    fullWidth: true,
    targetTab: "exch",
  },
  {
    id: 31,
    title: "Soccer",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/31.jpg",
    targetTab: "exch",
  },
  {
    id: 32,
    title: "Tennis",
    img: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/home/32.jpg",
    targetTab: "exch",
  },
];

export const PAYMENT_ICONS: string[] = [
  "01",
  "02",
  "03",
  "04",
  "20",
  "06",
  "07",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
].map(
  (num) =>
    `https://d1gvwx1uptx1i3.cloudfront.net/pi/exchange/images/footer/payment%20icons-${num}.png`
);

export const DESKTOP_SOCIALS = [
  {
    name: "Whatsapp",
    icon: "https://d2g8jl9s27zu.cloudfront.net/picdn/social_icons/sw1.svg",
    href: "https://wa.me/917424955761",
  },
  {
    name: "Facebook",
    icon: "https://d2g8jl9s27zu.cloudfront.net/picdn/social_icons/sw2.svg",
    href: "https://www.facebook.com/PlayinexchangeIN?mibextid=ZbWKwL",
  },
  {
    name: "X",
    icon: "https://d2g8jl9s27zu.cloudfront.net/picdn/social_icons/sw3.svg",
    href: "https://x.com/playinexchnge?t=NjiSUbkslonZMs7CQhTFLg&s=09",
  },
  {
    name: "Instagram",
    icon: "https://d2g8jl9s27zu.cloudfront.net/picdn/social_icons/sw4.svg",
    href: "https://www.instagram.com/playinexchofficial/",
  },
  {
    name: "Telegram",
    icon: "https://d2g8jl9s27zu.cloudfront.net/picdn/social_icons/sw5.svg",
    href: "https://t.me/playinexchangegame",
  },
  {
    name: "Youtube",
    icon: "https://d2g8jl9s27zu.cloudfront.net/picdn/social_icons/sw6.svg",
    href: "https://www.youtube.com/@playinexchange",
  },
];

export const MOBILE_SOCIALS = [
  {
    name: "Facebook",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/social/facebook.svg",
    href: "https://www.facebook.com/PlayinexchangeIN?mibextid=ZbWKwL",
  },
  {
    name: "Whatsapp",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/social/whatsapp.svg",
    href: "https://wa.me/917424955761",
  },
  {
    name: "Telegram",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/social/telegram.svg",
    href: "https://t.me/playinexchangegame",
  },
  {
    name: "X",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/social/x_twitter.svg",
    href: "https://x.com/playinexchnge?t=NjiSUbkslonZMs7CQhTFLg&s=09",
  },
  {
    name: "Instagram",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/social/instagram.svg",
    href: "https://www.instagram.com/playinexchofficial/",
  },
  {
    name: "Youtube",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/social/youtube.svg",
    href: "https://www.youtube.com/@playinexchange",
  },
];

export const LEGAL_LINKS = [
  "Privacy Policy",
  "Rules and Regulations",
  "KYC",
  "Responsible Gaming",
  "Terms and Conditions",
  "About Us",
];

export interface MatchItem {
  id: string;
  sport: "cricket" | "soccer" | "tennis" | "horse";
  time: string;
  title: string;
  hasFancy?: boolean;
  hasBookmaker?: boolean;
  isLive?: boolean;
  back1: string;
  lay1: string;
  back2: string;
  lay2: string;
}

export const EXCHANGE_MATCHES: MatchItem[] = [
  {
    id: "c1",
    sport: "cricket",
    time: "05-12-2026, 05:30 am",
    title: "South Australia v Tasmania Tigers",
    hasFancy: true,
    hasBookmaker: true,
    isLive: true,
    back1: "1.78",
    lay1: "1.80",
    back2: "2.24",
    lay2: "2.28",
  },
  {
    id: "c2",
    sport: "cricket",
    time: "05-12-2026, 08:45 am",
    title: "United Arab Emirates v Jersey",
    hasFancy: true,
    hasBookmaker: true,
    isLive: true,
    back1: "1.34",
    lay1: "1.36",
    back2: "3.75",
    lay2: "3.90",
  },
  {
    id: "c3",
    sport: "cricket",
    time: "05-12-2026, 08:45 am",
    title: "Kuwait v Canada",
    hasFancy: true,
    hasBookmaker: true,
    isLive: true,
    back1: "2.46",
    lay1: "2.52",
    back2: "1.65",
    lay2: "1.68",
  },
  {
    id: "c4",
    sport: "cricket",
    time: "05-12-2026, 10:00 am",
    title: "Pakistan U19 v England U19",
    hasFancy: true,
    hasBookmaker: true,
    isLive: true,
    back1: "1.92",
    lay1: "1.95",
    back2: "2.05",
    lay2: "2.08",
  },
  {
    id: "c5",
    sport: "cricket",
    time: "05-12-2026, 11:30 am",
    title: "Ias Invincibles v Mustafa Fragrance",
    hasFancy: true,
    hasBookmaker: true,
    isLive: true,
    back1: "1.85",
    lay1: "1.88",
    back2: "2.12",
    lay2: "2.16",
  },
  {
    id: "c6",
    sport: "cricket",
    time: "06-12-2026, 05:00 am",
    title: "New South Wales Blues v Western Australia",
    hasFancy: true,
    hasBookmaker: true,
    isLive: true,
    back1: "2.10",
    lay1: "2.14",
    back2: "1.88",
    lay2: "1.91",
  },
  {
    id: "s1",
    sport: "soccer",
    time: "05-12-2026, 11:30 am",
    title: "Japan (W) v Brazil (W)",
    hasBookmaker: true,
    isLive: true,
    back1: "2.60",
    lay1: "2.66",
    back2: "2.75",
    lay2: "2.82",
  },
  {
    id: "s2",
    sport: "soccer",
    time: "05-12-2026, 11:30 am",
    title: "Nagasaki v Shimizu",
    hasBookmaker: true,
    isLive: true,
    back1: "2.15",
    lay1: "2.20",
    back2: "3.40",
    lay2: "3.50",
  },
  {
    id: "s3",
    sport: "soccer",
    time: "05-12-2026, 11:30 am",
    title: "Cerezo Osaka v Mito",
    hasBookmaker: true,
    isLive: true,
    back1: "1.72",
    lay1: "1.75",
    back2: "4.80",
    lay2: "5.00",
  },
  {
    id: "s4",
    sport: "soccer",
    time: "05-12-2026, 12:30 pm",
    title: "Lee Man Warriors v Eastern District SA",
    hasBookmaker: true,
    isLive: true,
    back1: "1.45",
    lay1: "1.48",
    back2: "6.40",
    lay2: "6.80",
  },
  {
    id: "s5",
    sport: "soccer",
    time: "05-12-2026, 12:30 pm",
    title: "Persik Kediri U20 v Persebaya Surabaya U20",
    hasBookmaker: true,
    isLive: true,
    back1: "2.30",
    lay1: "2.36",
    back2: "3.05",
    lay2: "3.15",
  },
  {
    id: "s6",
    sport: "soccer",
    time: "05-12-2026, 12:30 pm",
    title: "Borneo FC U20 v Persijap Jepara U20",
    hasBookmaker: true,
    isLive: true,
    back1: "1.95",
    lay1: "2.00",
    back2: "3.85",
    lay2: "4.00",
  },
  {
    id: "t1",
    sport: "tennis",
    time: "05-12-2026, 01:30 pm",
    title: "Antonia Stoyanov v Martha Matoula",
    hasBookmaker: true,
    back1: "2.18",
    lay1: "2.24",
    back2: "1.79",
    lay2: "1.83",
  },
  {
    id: "t2",
    sport: "tennis",
    time: "05-12-2026, 01:30 pm",
    title: "Elina Nepliy v Raluca Serban",
    hasBookmaker: true,
    back1: "3.10",
    lay1: "3.20",
    back2: "1.43",
    lay2: "1.46",
  },
  {
    id: "t3",
    sport: "tennis",
    time: "05-12-2026, 02:30 pm",
    title: "Feldbausch v Talan Lopatic",
    hasBookmaker: true,
    back1: "1.55",
    lay1: "1.59",
    back2: "2.64",
    lay2: "2.72",
  },
  {
    id: "t4",
    sport: "tennis",
    time: "05-12-2026, 02:30 pm",
    title: "Sv Gulin v L Borg",
    hasBookmaker: true,
    back1: "1.82",
    lay1: "1.86",
    back2: "2.14",
    lay2: "2.20",
  },
  {
    id: "h1",
    sport: "horse",
    time: "05-12-2026, 04:23 pm",
    title: "Chantilly (FRA) 5th Dec",
    back1: "3.50",
    lay1: "3.65",
    back2: "4.20",
    lay2: "4.40",
  },
  {
    id: "h2",
    sport: "horse",
    time: "05-12-2026, 04:37 pm",
    title: "Kenilworth (RSA) 5th Dec",
    back1: "2.80",
    lay1: "2.92",
    back2: "5.10",
    lay2: "5.40",
  },
  {
    id: "h3",
    sport: "horse",
    time: "05-12-2026, 05:01 pm",
    title: "Chepstow 5th Dec",
    back1: "4.00",
    lay1: "4.20",
    back2: "3.30",
    lay2: "3.45",
  },
  {
    id: "h4",
    sport: "horse",
    time: "05-12-2026, 05:07 pm",
    title: "Navan 5th Dec",
    back1: "2.45",
    lay1: "2.55",
    back2: "4.70",
    lay2: "4.95",
  },
];

