export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    site: "luckyyayworld.com",
    timestamp: new Date().toISOString()
  });
}
