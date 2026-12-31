(function () {
  const SUPABASE_URL = "https://orkcxprcmrymcftxmqzp.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_5AR3UfV4ubP7EXnmocM6_w_XTULFcU2";

  const sbHeaders = {
    "apikey": SUPABASE_ANON_KEY,
    "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
  };

  window.FaqiSupabase = {
    async kirimPesanan(order) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
        method: "POST",
        headers: sbHeaders,
        body: JSON.stringify(order)
      });
      if (!res.ok) {
        throw new Error(`Gagal simpan pesanan ke Supabase (${res.status}): ${await res.text()}`);
      }
      return await res.json();
    },

    async ambilPesanan() {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?select=*&order=created_at.desc`, {
        method: "GET",
        headers: sbHeaders
      });
      if (!res.ok) {
        throw new Error(`Gagal memuat pesanan dari Supabase (${res.status}): ${await res.text()}`);
      }
      return await res.json();
    },

    async updateStatus(id, status, voucherCode = "") {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: sbHeaders,
        body: JSON.stringify({ status, voucher_code: voucherCode })
      });
      if (!res.ok) {
        throw new Error(`Gagal update status pesanan (${res.status}): ${await res.text()}`);
      }
      return await res.json();
    }
  };
})();
