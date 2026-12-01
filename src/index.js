// Placeholder only. Dummy repository for internal demo and testing; not a real service.
function handler(req) {
  return { status: 200, body: { ok: true, path: req && req.path } };
}

module.exports = { handler };
