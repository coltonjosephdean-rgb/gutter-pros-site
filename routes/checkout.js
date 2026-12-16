const express = require("express");
const Stripe = require("stripe");

const router = express.Router();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const SITE_URL = process.env.SITE_URL || "http://localhost:3000";

// Standard gutter cleaning, $49 flat. Stripe amounts are in cents.
const GUTTER_CLEANING_PRICE_CENTS = 4900;

router.post("/api/checkout", async (req, res) => {
  const { name, email, address, date } = req.body;

  if (!name || !email || !address || !date) {
    return res.status(400).json({ error: "Please fill in every field." });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: GUTTER_CLEANING_PRICE_CENTS,
            product_data: {
              name: "Standard gutter cleaning",
              description: `Service at ${address} on ${date}`,
            },
          },
        },
      ],
      metadata: { name, address, date },
      success_url: `${SITE_URL}/thanks.html`,
      cancel_url: `${SITE_URL}/checkout.html`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Checkout failed:", err.message);
    res.status(500).json({ error: "Could not start checkout. Please try again." });
  }
});

module.exports = router;
