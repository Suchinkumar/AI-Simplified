import type { Request, Response } from 'express';
import Razorpay from 'razorpay';
import { getSecret } from '#airo/secrets';

// Course catalogue — price in INR paise (1 INR = 100 paise)
const COURSE_PRICES: Record<string, { title: string; priceInr: number }> = {
  c1: { title: 'ChatGPT Masterclass', priceInr: 199900 },
  c2: { title: 'AI Automation with n8n', priceInr: 249900 },
  c3: { title: 'Prompt Engineering Pro', priceInr: 149900 },
  c4: { title: 'AI Image Generation', priceInr: 149900 },
  c5: { title: 'Freelancing with AI', priceInr: 199900 },
  c6: { title: 'Build AI Agents', priceInr: 299900 },
};

export default async function handler(req: Request, res: Response): Promise<void> {
  const { courseId, email, name } = req.body as {
    courseId?: string;
    email?: string;
    name?: string;
  };

  if (!courseId || !email) {
    res.status(400).json({ error: 'courseId and email are required' });
    return;
  }

  const course = COURSE_PRICES[courseId];
  if (!course) {
    res.status(400).json({ error: 'Invalid course ID' });
    return;
  }

  const keyId = getSecret('RAZORPAY_KEY_ID');
  const keySecret = getSecret('RAZORPAY_KEY_SECRET');

  if (!keyId || !keySecret) {
    res.status(503).json({ error: 'Payment gateway not configured. Please add your Razorpay Key Secret.' });
    return;
  }

  const razorpay = new Razorpay({ key_id: keyId as string, key_secret: keySecret as string });

  const order = await razorpay.orders.create({
    amount: course.priceInr,
    currency: 'INR',
    receipt: `course_${courseId}_${Date.now()}`,
    notes: {
      courseId,
      courseTitle: course.title,
      customerEmail: email,
      customerName: name ?? '',
    },
  });

  res.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId,
    courseTitle: course.title,
    priceInr: course.priceInr,
  });
}
