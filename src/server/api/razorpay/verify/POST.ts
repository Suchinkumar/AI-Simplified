import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import { getSecret } from '#airo/secrets';

export default function handler(req: Request, res: Response): void {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    res.status(400).json({ error: 'Missing payment verification fields' });
    return;
  }

  const keySecret = getSecret('RAZORPAY_KEY_SECRET');
  if (!keySecret) {
    res.status(503).json({ error: 'Payment gateway not configured' });
    return;
  }

  const body = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac('sha256', keySecret as string)
    .update(body)
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    res.status(400).json({ verified: false, error: 'Invalid payment signature' });
    return;
  }

  res.json({ verified: true, paymentId: razorpay_payment_id });
}
