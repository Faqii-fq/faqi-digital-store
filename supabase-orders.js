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
    const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify(order),
      keepalive: true
    });
    if (!res.ok) {
      throw new Error(`POST orders gagal (${res.status}): ${await res.text()}`);
    }
    return res.json();
  }

  async function ambilPesanan() {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?select=*&order=created_at.desc`,
      {
        method: 'GET',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: 'Bearer ' + SUPABASE_KEY
        }
      }
    );
    if (!res.ok) {
      throw new Error(`GET orders gagal (${res.status}): ${await res.text()}`);
    }
    return res.json();
  }

  async function updateStatus(id, status, voucherCode) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        headers: HEADERS,
        body: JSON.stringify({ status, voucher_code: voucherCode || '' }),
        keepalive: true
      }
    );
    if (!res.ok) {
      throw new Error(`PATCH orders gagal (${res.status}): ${await res.text()}`);
    }
    return res.json();
  }

  function kirimBeacon(order) {
    try {
      const url = `${SUPABASE_URL}/rest/v1/orders?apikey=${encodeURIComponent(SUPABASE_KEY)}`;
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(order)], { type: 'application/json' });
        navigator.sendBeacon(url, blob);
      }
    } catch (_) {}
  }

  window.FaqiSupabase = {
    kirimPesanan,
    ambilPesanan,
    updateStatus,
    kirimBeacon
  };
})();
