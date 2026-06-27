
import { stripe } from "../../lib/stripe";

export default async function handler(req,res){
  const {plan} = req.body;

  const prices = {
    basic: process.env.STRIPE_BASIC_PRICE,
    pro: process.env.STRIPE_PRO_PRICE,
    enterprise: process.env.STRIPE_ENTERPRISE_PRICE
  };

  const session = await stripe.checkout.sessions.create({
    mode:"subscription",
    payment_method_types:["card"],
    line_items:[{price:prices[plan], quantity:1}],
    success_url: process.env.NEXT_PUBLIC_URL + "/dashboard/employer",
    cancel_url: process.env.NEXT_PUBLIC_URL + "/pricing"
  });

  res.json({url:session.url});
}
