// Atomic Ledger Durable Object: serializes balance updates, order minting, and ad-nonce consumption.
export class LedgerDO {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const body = request.method === 'POST' ? await request.json().catch(() => ({})) : {};

    if (url.pathname === '/balance' && request.method === 'GET') {
      const bal = (await this.state.storage.get('balance')) || 0;
      return new Response(JSON.stringify({ balance: bal }), { headers: { 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/credit' && request.method === 'POST') {
      const amount = Math.max(0, Math.floor(Number(body.amount) || 0));
      const cur = (await this.state.storage.get('balance')) || 0;
      const next = cur + amount;
      await this.state.storage.put('balance', next);
      return new Response(JSON.stringify({ balance: next }), { headers: { 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/debit' && request.method === 'POST') {
      const cost = Math.max(0, Math.floor(Number(body.amount) || 0));
      const cur = (await this.state.storage.get('balance')) || 0;
      if (cur < cost) {
        return new Response(JSON.stringify({ ok: false, balance: cur }), { status: 402, headers: { 'Content-Type': 'application/json' } });
      }
      const next = cur - cost;
      await this.state.storage.put('balance', next);
      return new Response(JSON.stringify({ ok: true, balance: next }), { headers: { 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/mint-once' && request.method === 'POST') {
      const orderRef = String(body.order_ref || '').trim();
      if (!orderRef) return new Response(JSON.stringify({ error: 'order_ref required' }), { status: 400 });
      const existing = await this.state.storage.get(`order:${orderRef}`);
      if (existing) {
        return new Response(JSON.stringify({ already_minted: true, ...existing }), { headers: { 'Content-Type': 'application/json' } });
      }
      const record = { license_key: body.license_key, minted_at: Date.now() };
      await this.state.storage.put(`order:${orderRef}`, record);
      return new Response(JSON.stringify({ already_minted: false, ...record }), { headers: { 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/consume-nonce' && request.method === 'POST') {
      const nonce = String(body.nonce || '').trim();
      if (!nonce) return new Response(JSON.stringify({ ok: false }), { status: 400 });
      const seen = await this.state.storage.get(`nonce:${nonce}`);
      if (seen) return new Response(JSON.stringify({ ok: false, replay: true }), { status: 409 });
      await this.state.storage.put(`nonce:${nonce}`, Date.now());
      return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
    }

    return new Response('Not Found', { status: 404 });
  }
}
