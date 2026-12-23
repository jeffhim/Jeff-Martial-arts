// 每日練功推送：由 GitHub Actions 執行，讀 repo secrets 發送 Web Push。
// 需要三個 secrets（喺 app「真推送設定」產生後貼入 GitHub）：
//   VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY / PUSH_SUBSCRIPTION
const webpush = require('web-push');

const pub = process.env.VAPID_PUBLIC_KEY;
const priv = process.env.VAPID_PRIVATE_KEY;
const subRaw = process.env.PUSH_SUBSCRIPTION;

if (!pub || !priv || !subRaw) {
  console.error('缺少 secrets：請先喺 app 產生金鑰同訂閱，再貼入 GitHub repo Secrets。');
  process.exit(1);
}

let subscription;
try {
  subscription = JSON.parse(subRaw);
} catch (e) {
  console.error('PUSH_SUBSCRIPTION 唔係有效 JSON，請重新貼過。');
  process.exit(1);
}

webpush.setVapidDetails('mailto:jeffhim@users.noreply.github.com', pub, priv);

const payload = JSON.stringify({
  title: '小奶奶提你練功夫 🐹',
  body: 'Papa，今日到期嘅套路等緊你，成套打一次啦。',
  url: 'https://jeffhim.github.io/Jeff-Martial-arts/'
});

webpush.sendNotification(subscription, payload)
  .then(() => console.log('推送成功'))
  .catch((err) => {
    console.error('推送失敗', err.statusCode || '', err.body || err.message);
    if (err.statusCode === 404 || err.statusCode === 410) {
      console.error('訂閱已失效，請喺 app 重新訂閱，再更新 PUSH_SUBSCRIPTION secret。');
    }
    process.exit(1);
  });
