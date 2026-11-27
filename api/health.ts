export default function handler(_req: any, res: any) {
  return res.status(200).json({
    status: 'ok',
    service: 'Royal Oak Spa Thane',
    timestamp: new Date().toISOString(),
  });
}
