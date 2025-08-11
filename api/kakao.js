export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  const kakaoResponse = {
    version: "2.0",
    template: {
      outputs: [{ simpleText: { text: "연결 OK! Vercel 서버 응답입니다." } }]
    }
  };

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).send(JSON.stringify(kakaoResponse));
}
