import Stripe from "stripe";

let stripe;

export function getStripe() {
  if (!stripe) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2023-10-16", // use latest stable
      appInfo: {
        name: "Nano Banana Template",
      },
    });
  }

  return stripe;
}
