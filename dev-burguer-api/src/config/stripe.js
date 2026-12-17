import 'dotenv/config';
import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY não encontrada no .env');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default stripe;