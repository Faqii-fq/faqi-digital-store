(function () {
  const SUPABASE_URL = 'https://orkcxprcmrymcftxmqzp.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_5AR3UfV4ubP7EXnmocM6_w_XTULFcU2';
  const HEADERS = {
    apikey: SUPABASE_KEY,
    Authorization: 'Bearer ' + SUPABASE_KEY,
    'Content-Type': 'application/json',
    Prefer: 'return=representation'
  };

  async function kirimPesanan(order) {
    const payload = Array.isArray(order) ? order : [order];
    const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?on_conflict=id`, {
      method: 'POST',
      headers: { ...HEADERS, Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(payload),
      keepalive: true
    });
    if (!res.ok) throw new Error(`POST orders gagal (${res.status}): ${await res.text()}`);
    return res.json();
  }

  async function ambilPesanan() {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?select=*&order=created_at.desc`,
      { method: 'GET', headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY }, cache: 'no-store' }
    );
    if (!res.ok) throw new Error(`GET orders gagal (${res.status}): ${await res.text()}`);
    return res.json();
  }

  async function updateStatus(id, status, voucherCode) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(id)}`,
      { method: 'PATCH', headers: HEADERS, body: JSON.stringify({ status, voucher_code: voucherCode || '' }), keepalive: true }
    );
    if (!res.ok) throw new Error(`PATCH orders gagal (${res.status}): ${await res.text()}`);
    return res.json();
  }

  async function hapusPesanan(id) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(id)}`,
      {
        method: 'DELETE',
        headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, Prefer: 'return=representation' },
        keepalive: true
      }
    );
    if (!res.ok) throw new Error(`DELETE orders gagal (${res.status}): ${await res.text()}`);
    const data = await res.json().catch(() => []);
    return data;
  }

  function kirimBeacon(order) {
    try {
      const url = `${SUPABASE_URL}/rest/v1/orders?apikey=${encodeURIComponent(SUPABASE_KEY)}`;
      if (navigator.sendBeacon) {
        navigator.sendBeacon(url, new Blob([JSON.stringify(Array.isArray(order) ? order : [order])], { type: 'application/json' }));
      }
    } catch (_) {}
  }

  window.FaqiSupabase = { kirimPesanan, ambilPesanan, updateStatus, hapusPesanan, kirimBeacon };
})();
