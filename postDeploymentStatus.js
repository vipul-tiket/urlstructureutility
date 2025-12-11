const puppeteer = require("puppeteer");
// URL object structure:
// - url: the URL to test (required)
// - target: expected final URL after redirect (required)
// - expectedCurrency: expected tiket_currency cookie value (optional)
// - expectedCanonical: expected canonical link URL (optional)
// - hrefLang: expected x-default hreflang URL (optional)
const urls = [
  // unsupported country code
  {
    url: "https://www.tiket.com/en-au/game/top-spender",
    target: "https://www.tiket.com/en-us/game/top-spender",
    hrefLang: '',
    expectedCurrency: 'USD',
    expectedCanonical: '',
  },
  {
    url: "https://www.tiket.com/en-au/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-us/game/top-spender/leaderboard",
  },
  {
    url: "https://www.tiket.com/en-sg/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-sg/game/top-spender/leaderboard",
  },
  {
    url: "https://www.tiket.com/en-au/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-us/game/berburu-tiket-murah",
  },
  {
    url: "https://www.tiket.com/en-au/pesawat/maskapai",
    target: "https://www.tiket.com/en-us/pesawat/maskapai",
  },
  {
    url: "https://www.tiket.com/en-au/pesawat/rute",
    target: "https://www.tiket.com/en-us/pesawat/rute",
  },
  {
    url: "https://www.tiket.com/en-au/pesawat/tujuan",
    target: "https://www.tiket.com/en-us/pesawat/tujuan",
  },
  {
    url: "https://www.tiket.com/en-au/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-us/pesawat/maskapai/jetstar/tujuan",
  },
  {
    url: "https://www.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  
  {
    url: "https://www.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  
  {
    url: "https://www.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  {
    url: "https://www.tiket.com/to-do",
    target: "https://www.tiket.com/en-us/to-do",
  },
  {
    url: "https://www.tiket.com/hotel",
    target: "https://www.tiket.com/en-us/hotel",
  },
  {
    url: "https://www.tiket.com/pesawat",
    target: "https://www.tiket.com/en-us/pesawat",
  },
  {
    url: "https://www.tiket.com/kereta-api",
    target: "https://www.tiket.com/en-us/kereta-api",
  },
  {
    url: "https://www.tiket.com/sewa-mobil",
    target: "https://www.tiket.com/en-us/sewa-mobil",
  },
  {
    url: "https://en.tiket.com/en-au/game/top-spender",
    target: "https://www.tiket.com/en-us/game/top-spender",
    hrefLang: '',
    expectedCurrency: 'USD',
    expectedCanonical: '',
  },
  {
    url: "https://en.tiket.com/en-au/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-us/game/top-spender/leaderboard",
  },
  {
    url: "https://en.tiket.com/en-au/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-us/game/berburu-tiket-murah",
  },
  {
    url: "https://en.tiket.com/en-au/pesawat/maskapai",
    target: "https://www.tiket.com/en-us/pesawat/maskapai",
  },
  {
    url: "https://en.tiket.com/en-au/pesawat/rute",
    target: "https://www.tiket.com/en-us/pesawat/rute",
  },
  {
    url: "https://en.tiket.com/en-au/pesawat/tujuan",
    target: "https://www.tiket.com/en-us/pesawat/tujuan",
  },
  {
    url: "https://en.tiket.com/en-au/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-us/pesawat/maskapai/jetstar/tujuan",
  },
  {
    url: "https://en.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://en.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://en.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  
  {
    url: "https://en.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://en.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://en.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  
  {
    url: "https://en.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://en.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://en.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://en.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  {
    url: "https://en.tiket.com/to-do",
    target: "https://www.tiket.com/en-us/to-do",
  },
  {
    url: "https://en.tiket.com/hotel",
    target: "https://www.tiket.com/en-us/hotel",
  },
  {
    url: "https://en.tiket.com/pesawat",
    target: "https://www.tiket.com/en-us/pesawat",
  },
  {
    url: "https://en.tiket.com/kereta-api",
    target: "https://www.tiket.com/en-us/kereta-api",
  },
  {
    url: "https://en.tiket.com/sewa-mobil",
    target: "https://www.tiket.com/en-us/sewa-mobil",
  },
  {
    url: "https://m.tiket.com/en-au/game/top-spender",
    target: "https://www.tiket.com/en-us/game/top-spender",
    hrefLang: '',
    expectedCurrency: 'USD',
    expectedCanonical: '',
  },
  {
    url: "https://m.tiket.com/en-au/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-us/game/top-spender/leaderboard",
  },
  {
    url: "https://m.tiket.com/en-au/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-us/game/berburu-tiket-murah",
  },
  {
    url: "https://m.tiket.com/en-au/pesawat/maskapai",
    target: "https://www.tiket.com/en-us/pesawat/maskapai",
  },
  {
    url: "https://m.tiket.com/en-au/pesawat/rute",
    target: "https://www.tiket.com/en-us/pesawat/rute",
  },
  {
    url: "https://m.tiket.com/en-au/pesawat/tujuan",
    target: "https://www.tiket.com/en-us/pesawat/tujuan",
  },
  {
    url: "https://m.tiket.com/en-au/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-us/pesawat/maskapai/jetstar/tujuan",
  },
  {
    url: "https://m.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://m.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://m.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  
  {
    url: "https://m.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://m.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://m.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/rute",
    target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  
  {
    url: "https://m.tiket.com/en-id/game/top-spender",
    target: "https://www.tiket.com/en-id/game/top-spender",
  },
  {
    url: "https://m.tiket.com/en-id/game/top-spender/leaderboard",
    target: "https://www.tiket.com/en-id/game/top-spender/leaderboard",
  },
  {
    url: "https://m.tiket.com/en-id/game/berburu-tiket-murah",
    target: "https://www.tiket.com/en-id/game/berburu-tiket-murah",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/maskapai",
    target: "https://www.tiket.com/en-id/pesawat/maskapai",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/rute",
        target: "https://www.tiket.com/en-id/pesawat/rute",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/tujuan",
  },
  {
    url: "https://m.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
    target: "https://www.tiket.com/en-id/pesawat/maskapai/jetstar/tujuan",
  },
  {
    url: "https://m.tiket.com/to-do",
    target: "https://www.tiket.com/en-us/to-do",
  },
  {
    url: "https://m.tiket.com/hotel",
    target: "https://www.tiket.com/en-us/hotel",
  },
  {
    url: "https://m.tiket.com/pesawat",
    target: "https://www.tiket.com/en-us/pesawat",
  },
  {
    url: "https://m.tiket.com/kereta-api",
    target: "https://www.tiket.com/en-us/kereta-api",
  },
  {
    url: "https://m.tiket.com/sewa-mobil",
    target: "https://www.tiket.com/en-us/sewa-mobil",
  },
  {
    url: "https://m.tiket.com/easdn-au/hotel",
    target: "https://www.tiket.com/en-us",
  },{
    url: "https://m.tiket.com/as-auasdsad/hotel",
    target: "https://www.tiket.com/en-us",
  },{
    url: "https://m.tiket.com/12-22/hotel",
    target: "https://www.tiket.com/en-us/hotel",
  },{
    url: "https://m.tiket.com/12-22/pesawat",
    target: "https://www.tiket.com/en-us/pesawat",
  },{
    url: "https://en.tiket.com/easdn-au/hotel",
        target: "https://www.tiket.com/en-us",
  },{
    url: "https://en.tiket.com/as-auasdsad/hotel",
    target: "https://www.tiket.com/en-us",
  },{
    url: "https://en.tiket.com/12-22/hotel",
    target: "https://www.tiket.com/en-us/hotel",
  },{
    url: "https://en.tiket.com/12-22/pesawat",
    target: "https://www.tiket.com/en-us/pesawat",
  },{
    url: "https://www.tiket.com/easdn-au/hotel",
    target: "https://www.tiket.com/en-us",
  },{
    url: "https://www.tiket.com/as-auasdsad/hotel",
    target: "https://www.tiket.com/en-us",
  },{
    url: "https://www.tiket.com/12-22/hotel",
    target: "https://www.tiket.com/en-us/hotel",
  },{
    url: "https://www.tiket.com/12-22/pesawat",
    target: "https://www.tiket.com/en-us/pesawat",
  },
  {
    url: "https://www.tiket.com/gift-card",
    target: "https://www.tiket.com/en-us/gift-card",
  },{
    url: "https://www.tiket.com/insurance-claim",
    target: "https://www.tiket.com/en-us/insurance-claim",
  },{
    url: "https://www.tiket.com/ignis-app",
    target: "https://www.tiket.com/ignis-app",
  },{
    url: "https://www.tiket.com/b2b-gateway",
    target: "https://www.tiket.com/b2b-gateway",
  },{
    url: "https://www.tiket.com/payment",
    target: "https://www.tiket.com/payment",
  },{
    url: "https://www.tiket.com/voucher-box",
    target: "https://www.tiket.com/en-us/voucher-box",
  },{
    url: "https://www.tiket.com/blibli-affiliate",
    target: "https://www.tiket.com/blibli-affiliate",
  },{
    url: "https://www.tiket.com/airport-transfer",
    target: "https://www.tiket.com/airport-transfer",
  },{
    url: "https://www.tiket.com/bank-account",
    target: "https://www.tiket.com/bank-account",
  },{
    url: "https://www.tiket.com/homepage-v4",
    target: "https://www.tiket.com/homepage-v4",
  },{
    url: "https://www.tiket.com/next-order",
    target: "https://www.tiket.com/next-order",
  },{
    url: "https://www.tiket.com/check-order",
    target: "https://www.tiket.com/check-order",
  },
  {
    url: "https://www.tiket.com/bus-travel",
    target: "https://www.tiket.com/en-us/bus-travel",
  },
  {
    url: "https://www.tiket.com/ferry",
    target: "https://www.tiket.com/en-us/ferry",
  },
  {
    url: "https://en.tiket.com/bus-travel",
    target: "https://www.tiket.com/en-us/bus-travel",
  },
  {
    url: "https://en.tiket.com/ferry",
    target: "https://www.tiket.com/en-us/ferry",
  },
  {
    url: "https://en.tiket.com/airport-transfer",
    target: "https://www.tiket.com/en-us/airport-transfer",
  },
  {
    url: "https://m.tiket.com/bus-travel",
    target: "https://www.tiket.com/en-us/bus-travel",
  },
  {
    url: "https://m.tiket.com/ferry",
    target: "https://www.tiket.com/en-us/ferry",
  },
  {
    url: "https://m.tiket.com/airport-transfer",
    target: "https://www.tiket.com/en-us/airport-transfer",
  },
  {
    url: "https://www.tiket.com/yourorder",
    target: "https://www.tiket.com/en-us/yourorder",
  },
  {
    url: "https://www.tiket.com/wishlist",
    target: "https://www.tiket.com/en-us/wishlist",
  },
  {
    url: "https://www.tiket.com/help-center",
    target: "https://www.tiket.com/en-us/help-center",
  },
  {
    url: "https://www.tiket.com/inbox",
    target: "https://www.tiket.com/en-us/inbox",
  },
  {
    url: "https://www.tiket.com/myaccount/v2/settings/notification",
    target: "https://www.tiket.com/en-us/myaccount/v2/settings/notification",
  },
  {
    url: "https://www.tiket.com/register",
    target: "https://www.tiket.com/en-us/register",
  },
  {
    url: "https://www.tiket.com/login",
    target: "https://www.tiket.com/en-us/login",
  },
  {
    url: "https://www.tiket.com/logout",
    target: "https://www.tiket.com/en-us/logout",
  },
  {
    url: "https://www.tiket.com/myaccount",
    target: "https://www.tiket.com/en-us/myaccount",
  },
  {
    url: "https://www.tiket.com/referral-page",
    target: "https://www.tiket.com/en-us/referral-page",
  },
  {
    url: "https://www.tiket.com/share",
    target: "https://www.tiket.com/en-us/share",
  },
  {
    url: "https://www.tiket.com/form",
    target: "https://www.tiket.com/en-us/form",
  },
  {
    url: "https://www.tiket.com/rewards",
    target: "https://www.tiket.com/en-us/rewards",
  },
  {
    url: "https://www.tiket.com/mission",
    target: "https://www.tiket.com/en-us/mission",
  },
  {
    url: "https://www.tiket.com/inbox",
    target: "https://www.tiket.com/en-us/inbox",
  },
  {
    url: "https://en.tiket.com/yourorder",
    target: "https://www.tiket.com/en-us/yourorder",
  },
  {
    url: "https://en.tiket.com/wishlist",
    target: "https://www.tiket.com/en-us/wishlist",
  },
  {
    url: "https://en.tiket.com/help-center",
    target: "https://www.tiket.com/en-us/help-center",
  },
  {
    url: "https://en.tiket.com/inbox",
    target: "https://www.tiket.com/en-us/inbox",
  },
  {
    url: "https://en.tiket.com/myaccount/v2/settings/notification",
    target: "https://www.tiket.com/en-us/myaccount/v2/settings/notification",
  },
  {
    url: "https://en.tiket.com/register",
    target: "https://www.tiket.com/en-us/register",
  },
  {
    url: "https://en.tiket.com/login",
    target: "https://www.tiket.com/en-us/login",
  },
  {
    url: "https://en.tiket.com/logout",
    target: "https://www.tiket.com/en-us/logout",
  },
  {
    url: "https://en.tiket.com/myaccount",
    target: "https://www.tiket.com/en-us/myaccount",
  },
  {
    url: "https://en.tiket.com/referral-page",
    target: "https://www.tiket.com/en-us/referral-page",
  },
  {
    url: "https://en.tiket.com/share",
    target: "https://www.tiket.com/en-us/share",
  },
  {
    url: "https://en.tiket.com/form",
    target: "https://www.tiket.com/en-us/form",
  },
  {
    url: "https://en.tiket.com/rewards",
    target: "https://www.tiket.com/en-us/rewards",
  },
  {
    url: "https://en.tiket.com/mission",
    target: "https://www.tiket.com/en-us/mission",
  },
  {
    url: "https://en.tiket.com/inbox",
    target: "https://www.tiket.com/en-us/inbox",
  },
  {
    url: "https://m.tiket.com/yourorder",
    target: "https://www.tiket.com/en-us/yourorder",
  },
  {
    url: "https://m.tiket.com/wishlist",
    target: "https://www.tiket.com/en-us/wishlist",
  },
  {
    url: "https://m.tiket.com/help-center",
    target: "https://www.tiket.com/en-us/help-center",
  },
  {
    url: "https://m.tiket.com/inbox",
    target: "https://www.tiket.com/en-us/inbox",
  },
  {
    url: "https://m.tiket.com/myaccount/v2/settings/notification",
    target: "https://www.tiket.com/en-us/myaccount/v2/settings/notification",
  },
  {
    url: "https://m.tiket.com/register",
    target: "https://www.tiket.com/en-us/register",
  },
  {
    url: "https://m.tiket.com/login",
    target: "https://www.tiket.com/en-us/login",
  },
  {
    url: "https://m.tiket.com/logout",
    target: "https://www.tiket.com/en-us/logout",
  },
  {
    url: "https://m.tiket.com/myaccount",
    target: "https://www.tiket.com/en-us/myaccount",
  },
  {
    url: "https://m.tiket.com/referral-page",
    target: "https://www.tiket.com/en-us/referral-page",
  },
  {
    url: "https://m.tiket.com/share",
    target: "https://www.tiket.com/en-us/share",
  },
  {
    url: "https://m.tiket.com/form",
    target: "https://www.tiket.com/en-us/form",
  },
  {
    url: "https://m.tiket.com/rewards",
    target: "https://www.tiket.com/en-us/rewards",
  },
  {
    url: "https://m.tiket.com/mission",
    target: "https://www.tiket.com/en-us/mission",
  },
  {
    url: "https://m.tiket.com/inbox",
    target: "https://www.tiket.com/en-us/inbox",
  },
  {
    url: "https://www.tiket.com/homes",
    target: "https://www.tiket.com/en-us/homes",
  },
  
  {
    url: "https://www.tiket.com/myreview",
    target: "https://www.tiket.com/en-us/myreview",
  },
  {
    url: "https://www.tiket.com/review",
    target: "https://www.tiket.com/en-us/review",
  },
  {
    url: "https://m.tiket.com/homes",
    target: "https://www.tiket.com/en-us/homes",
  },
  
  
  {
    url: "https://m.tiket.com/myreview",
    target: "https://www.tiket.com/en-us/myreview",
  },
  {
    url: "https://m.tiket.com/review",
    target: "https://www.tiket.com/en-us/review",
  },
  {
    url: "https://en.tiket.com/homes",
    target: "https://www.tiket.com/en-us/homes",
  },
  
  {
    url: "https://en.tiket.com/myreview",
    target: "https://www.tiket.com/en-us/myreview",
  },
  {
    url: "https://en.tiket.com/review",
    target: "https://www.tiket.com/en-us/review",
  }
];

// const urls = [
//     {
//         url: "https://payment.tiket.com/next/v4?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//         target: "https://payment.tiket.com/en-us/next/v4?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//     },
//     {
//         url: "https://payment.tiket.com/en-us/next/v4?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//         target: "https://payment.tiket.com/en-us/next/v4?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//     },
//     {
//         url: "https://mpayment.tiket.com/next/v4?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//         target: "https://mpayment.tiket.com/en-us/next/v4?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//     },
//     {
//         url: "https://www.tiket.com/payment?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//         target: "https://www.tiket.com/en-us/payment?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//     },
//     {
//         url: "https://www.tiket.com/en-us/payment?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//         target: "https://www.tiket.com/en-us/payment?order_id=1330258685&order_hash=4F4A22FD4A27D7E66936BE8B&pagePreventInitialized=true",
//     },
    
// ];

const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  bgYellow: "\x1b[43m",
};

var browser = null;
var page = null;

// Function to display value with expected/unexpected/not found status
function displayValueStatus(value, expectedValue = null) {
  // Check if value is null or undefined
  if (value === null || value === undefined) {
    return `${colors.red}Not Found${colors.reset}`;
  }
  
  // If no expected value is provided, just show the value
  if (expectedValue === null || expectedValue === undefined) {
    return `${colors.cyan}${value}${colors.reset}`;
  }
  
  // Check if value matches expected value
  if (value === expectedValue) {
    return `${colors.green}Expected${colors.reset} (${colors.cyan}${value}${colors.reset})`;
  } else {
    return `${colors.red}Unexpected${colors.reset} (${colors.yellow}${value}${colors.reset}, expected: ${colors.cyan}${expectedValue}${colors.reset})`;
  }
}

// Cleanup function to ensure browser is properly closed
async function cleanup() {
  console.log(
    `\n${colors.yellow}${colors.bright}🧹 Cleaning up browser processes...${colors.reset}`
  );
  try {
    if (page) {
      await page.close();
      page = null;
    }
    if (browser) {
      const pages = await browser.pages();
      await Promise.all(pages.map((p) => p.close().catch(() => {})));
      await browser.close();
      browser = null;
    }
    console.log(
      `${colors.green}${colors.bright}✓ Browser closed successfully${colors.reset}`
    );
  } catch (error) {
    console.error(
      `${colors.red}${colors.bright}✗ Error during cleanup:${colors.reset} ${error.message}`
    );
    // Force kill the browser process if normal close fails
    if (browser && browser.process()) {
      browser.process().kill("SIGKILL");
    }
  }
}

// Handle process termination signals
process.on("SIGINT", async () => {
  console.log(
    `\n${colors.yellow}${colors.bright}⚠️  Received SIGINT. Shutting down gracefully...${colors.reset}`
  );
  await cleanup();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log(
    `\n${colors.yellow}${colors.bright}⚠️  Received SIGTERM. Shutting down gracefully...${colors.reset}`
  );
  await cleanup();
  process.exit(0);
});

process.on("uncaughtException", async (error) => {
  console.error(
    `${colors.red}${colors.bright}✗ Uncaught Exception:${colors.reset} ${error.message}`
  );
  await cleanup();
  process.exit(1);
});

process.on("unhandledRejection", async (reason, promise) => {
  console.error(
    `${colors.red}${colors.bright}✗ Unhandled Rejection:${colors.reset}`,
    reason
  );
  await cleanup();
  process.exit(1);
});

async function getUrlStatusAndFinalUrl(url) {
  try {
    const response = await page.goto(url.url, {
      waitUntil: "networkidle2",
      timeout: 60000,
    });
    const statusCode = response.status();
    const finalUrl = page.url();

    // Get cookies
    const cookies = await page.cookies();
    const tiketCurrencyCookie = cookies.find(
      (cookie) => cookie.name === "tiket_currency"
    );

    // Get meta tags, canonical link, and hreflang from head
    const { metaTags, canonicalUrl, hreflangXDefault } = await page.evaluate(() => {
      const metas = {};
      const metaElements = document.querySelectorAll("head meta");

      metaElements.forEach((meta) => {
        const name =
          meta.getAttribute("name") ||
          meta.getAttribute("property") ||
          meta.getAttribute("http-equiv");
        const content = meta.getAttribute("content");

        if (name && content) {
          metas[name] = content;
        }
      });

      // Get canonical link element
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      const canonical = canonicalLink ? canonicalLink.getAttribute("href") : null;

      // Get x-default hreflang link
      const hreflangXDefaultLink = document.querySelector(
        'link[rel="alternate"][hreflang="x-default"]'
      );
      const xDefault = hreflangXDefaultLink
        ? hreflangXDefaultLink.getAttribute("href")
        : null;

      return { metaTags: metas, canonicalUrl: canonical, hreflangXDefault: xDefault };
    });

    const isPassed = url.target === finalUrl;

    // Display results
    console.log(
      `\n${colors.bright}${colors.cyan}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`
    );
    console.log(
      `${colors.bright}${colors.blue}🔗 Source URL:${colors.reset} ${colors.yellow}${url.url}${colors.reset}`
    );
    console.log(
      `${colors.bright}${colors.blue}🔗 Target URL:${colors.reset} ${colors.yellow}${url.target}${colors.reset}`
    );
    console.log(
      `${colors.bright}${colors.green}✓ Status Code:${colors.reset} ${
        statusCode >= 200 && statusCode < 300
          ? colors.green
          : statusCode >= 300 && statusCode < 400
          ? colors.yellow
          : colors.red
      }${statusCode}${colors.reset}`
    );
    console.log(
      `${colors.bright}${colors.magenta}→ Final URL:${colors.reset} ${colors.cyan}${finalUrl}${colors.reset}`
    );
    console.log(
      `${colors.bright}📖${colors.bgYellow}Status:${colors.reset} ${
        isPassed ? colors.green : colors.red
      }${isPassed ? "SAME" : "DIFF"}${colors.reset}`
    );

    // Display cookie information
    const currencyValue = tiketCurrencyCookie?.value;
    const expectedCurrency = url.expectedCurrency || null;
    console.log(
      `${colors.bright}${colors.blue}🍪 tiket_currency Cookie:${colors.reset} ${displayValueStatus(currencyValue, expectedCurrency)}`
    );

    // Display canonical link
    const expectedCanonical = url.expectedCanonical || null;
    console.log(
      `${colors.bright}${colors.blue}🔗 Canonical Link:${colors.reset} ${displayValueStatus(canonicalUrl, expectedCanonical)}`
    );

    // Display x-default hreflang
    const expectedHreflang = url.hrefLang || null;
    console.log(
      `${colors.bright}${colors.blue}🌐 Hreflang x-default:${colors.reset} ${displayValueStatus(hreflangXDefault, expectedHreflang)}`
    );

    // Display important meta tags
    const importantMetaTags = [
      "robots",
      "canonical",
    ];

    const foundMetaTags = importantMetaTags.filter(tag => metaTags[tag]);
    
    if (foundMetaTags.length > 0) {
      console.log(
        `${colors.bright}${colors.blue}📋 Meta Tags:${colors.reset}`
      );
      foundMetaTags.forEach((tag) => {
        const displayValue =
          metaTags[tag].length > 80
            ? metaTags[tag].substring(0, 77) + "..."
            : metaTags[tag];
        console.log(
          `   ${colors.cyan}${tag}:${colors.reset} ${displayValue}`
        );
      });
    }

    console.log(
      `${colors.bright}${colors.cyan}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`
    );

    return {
      statusCode,
      finalUrl,
      cookies: {
        tiket_currency: tiketCurrencyCookie?.value || null,
        all: cookies,
      },
      canonicalUrl,
      hreflangXDefault,
      metaTags,
      isPassed,
    };
  } catch (error) {
    console.error(
      `${colors.red}${colors.bright}✗ Error fetching the URL:${colors.reset} ${colors.red}${error.message}${colors.reset}`
    );
    return { error: error.message };
  }
}

(async () => {
  try {
    console.log(
      `${colors.bright}${colors.cyan}🚀 Starting URL status checker...${colors.reset}\n`
    );

    browser = await puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-blink-features=AutomationControlled",
        "--disable-web-security",
        "--dns-prefetch-disable",
        "--disable-features=IsolateOrigins,site-per-process",
        "--disable-dev-shm-usage", // Overcome limited resource problems
        "--disable-gpu", // Applicable to Windows, no-op on other OSes
        "--user-agent=Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      ],
    });

    console.log(
      `${colors.green}${colors.bright}✓ Browser launched successfully${colors.reset}`
    );

    page = await browser.newPage();

    // Set default timeout
    page.setDefaultTimeout(60000);
    page.setDefaultNavigationTimeout(60000);

    console.log(
      `${colors.bright}${colors.blue}📝 Testing ${urls.length} URLs...${colors.reset}\n`
    );

    let successCount = 0;
    let failureCount = 0;

    for (let i = 0; i < urls.length; i++) {
      console.log(
        `${colors.bright}${colors.magenta}[${i + 1}/${urls.length}]${colors.reset}`
      );
      const result = await getUrlStatusAndFinalUrl(urls[i]);
      if (result.error) {
        failureCount++;
      } else if (result.isPassed) {
        successCount++;
      } else {
        failureCount++;
      }
    }

    // Summary
    console.log(
      `\n${colors.bright}${colors.cyan}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`
    );
    console.log(
      `${colors.bright}${colors.blue}📊 SUMMARY:${colors.reset}`
    );
    console.log(
      `   ${colors.green}✓ Passed: ${successCount}${colors.reset}`
    );
    console.log(
      `   ${colors.red}✗ Failed: ${failureCount}${colors.reset}`
    );
    console.log(
      `   ${colors.cyan}Total: ${urls.length}${colors.reset}`
    );
    console.log(
      `${colors.bright}${colors.cyan}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n`
    );
  } catch (error) {
    console.error(
      `${colors.red}${colors.bright}✗ Fatal error:${colors.reset} ${error.message}`
    );
    console.error(error.stack);
  } finally {
    // Always cleanup, even if there's an error
    await cleanup();
  }
})();
