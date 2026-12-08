// 排行榜后端 API：部署在 Netlify Functions + Netlify Blobs（免费额度永不休眠）
// 当页面直接运行在 Netlify 站点时优先走同源 /api/leaderboard，嵌入 BU 官网或本地打开时跨域调用同一云端接口
var LEADERBOARD_API_URL =
  window.location.hostname.endsWith('.netlify.app')
    ? '/api/leaderboard'
    : 'https://bu-2048-game.netlify.app/api/leaderboard';

window.requestAnimationFrame(function () {
  window.game = new GameManager(4, KeyboardInputManager, HTMLActuator, LocalStorageManager);

  var lb = new LeaderboardManager(LEADERBOARD_API_URL);
  lb.init();

  // 智能「返回 BU 官网」链接：在官网 /BU--/2048/ 下跳相对路径 ../，独立部署时跳官网线上地址
  var backBtn = document.getElementById('bu-home-link');
  if (backBtn && window.location.pathname.indexOf('/BU--/') !== -1) {
    backBtn.setAttribute('href', '../');
  }
});
