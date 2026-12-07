// Chequeo: node scripts/check-pey-webhook.ts   (npm run check:webhook)
import assert from "node:assert/strict";
import { Webhook } from "standardwebhooks";
import { isQrPayment, verifyPeyWebhook } from "../src/lib/pey-webhook.ts";

const secret = "whsec_" + Buffer.from("secreto-de-prueba-pawnow").toString("base64");
const raw = JSON.stringify({
  type: "codi.qr.payment_received",
  amount: 0.01,
  codiQrId: "AB12CD34EF",
  transactionId: "01M3QR8H0RH0XBCKYYD242YXNV",
  datePaid: 1790724818,
});
const now = new Date();
const headers = {
  "webhook-id": "msg_1",
  "webhook-timestamp": String(Math.floor(now.getTime() / 1000)),
  "webhook-signature": new Webhook(secret).sign("msg_1", now, raw),
};

const ok = verifyPeyWebhook(raw, headers, secret);
assert.ok(ok && isQrPayment(ok), "firma válida debe aceptarse");
assert.equal(verifyPeyWebhook(raw + " ", headers, secret), null, "cuerpo alterado");
assert.equal(verifyPeyWebhook(raw, headers, "whsec_" + Buffer.from("otro").toString("base64")), null, "secreto distinto");
assert.equal(verifyPeyWebhook(raw, { ...headers, "webhook-signature": "v1,AAAA" }, secret), null, "firma falsa");
assert.equal(isQrPayment({ type: "codi.qr.payment_received", amount: -1 }), false, "payload incompleto");
console.log("OK: verificación de firma de pey");
