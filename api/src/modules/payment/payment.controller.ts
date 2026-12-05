import type { Request, Response } from "express";

import paymentService from "./payment.service.ts";

const clientBaseUrl = () =>
  process.env.CLIENT_HOST_URL ?? "http://localhost:3000";

const getAllPayments = async (req: Request, res: Response) => {
  const payments = await paymentService.loadAllPayments();
  res.send({
    data: payments,
  });
};

const completePayment = async (req: Request, res: Response) => {
  const body =
    typeof req.body === "object" && req.body !== null && !Array.isArray(req.body)
      ? (req.body as Record<string, unknown>)
      : {};

  const result = await paymentService.completePayment(body);

  // Only a confirmed booking (or an already-confirmed duplicate) is a success.
  const target =
    result.status === "confirmed" || result.status === "duplicate"
      ? "/payment/success"
      : "/payment/failure";

  res.redirect(303, `${clientBaseUrl()}${target}`);
};

const failPayment = (req: Request, res: Response) => {
  res.redirect(303, `${clientBaseUrl()}/payment/failure`);
};

export default {
  getAllPayments,
  completePayment,
  failPayment,
};
