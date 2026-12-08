const SUPABASE_URL = 'https://tozvllhuhsallltrukpn.supabase.co/rest/v1/';
const SUPABASE_ANON_KEY = 'sb_publishable_KRdnOPNJChfBuuGMTy1YFQ_5pFUN7Af';

// 1. Nangkep sinyal Push Notification dari server
self.addEventListener('push', function (event) {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Pengingat Jadwal!';
  const options = {
    body: data.body || 'Waktunya ngerjain tugas lo.',
    icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
    badge: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
    vibrate: [200, 100, 200],
    data: { taskId: data.taskId },
    actions: [
      { action: 'complete', title: '✅ Tandai Selesai' }
    ]
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// 2. Nangkep aksi saat tombol "✅ Tandai Selesai" di notifikasi diklik
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  const taskId = event.notification.data.taskId;

  if (event.action === 'complete' && taskId) {
    // Langsung tembak API Supabase buat ubah status jadi COMPLETED
    event.waitUntil(
      fetch(`${SUPABASE_URL}/rest/v1/tasks?id=eq.${taskId}`, {
        method: 'PATCH',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'COMPLETED' })
      })
    );
  } else {
    // Kalau notif biasa yang diklik, buka web jadwalnya
    event.waitUntil(clients.openWindow('/'));
  }
});
