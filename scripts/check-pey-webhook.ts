// Chequeo: node scripts/check-pey-webhook.ts   (npm run check:webhook)
import assert from "node:assert/strict";
import { Webhook } from "standardwebhooks";
import { isPnPayment, isQrPayment, verifyPeyWebhook } from "../src/lib/pey-webhook.ts";
import { normalizePhone } from "../src/lib/phone.ts";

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

// Evento del push (codi.pn.payment_received): sin codiQrId, la liga es transactionId / metadata.externalMetadata.
const pn = {
  type: "codi.pn.payment_received",
  amount: 20,
  transactionId: "01M3QR5E7XHXMNZDEPFH3JAWS0",
  datePaid: 1790724758,
  metadata: { externalMetadata: { donationId: "d1" } },
};
const pnRaw = JSON.stringify(pn);
const pnHeaders = { ...headers, "webhook-signature": new Webhook(secret).sign("msg_1", now, pnRaw) };
const pnOk = verifyPeyWebhook(pnRaw, pnHeaders, secret);
assert.ok(pnOk && isPnPayment(pnOk) && !isQrPayment(pnOk), "push válido");
assert.equal(isPnPayment({ ...pn, amount: 0 }), false, "push sin monto");
assert.equal(isPnPayment({ ...pn, type: "codi.qr.payment_received" }), false, "tipo distinto");

// Celular: 10 dígitos (acepta +52, espacios y guiones).
assert.equal(normalizePhone("55 1234-5678"), "5512345678");
assert.equal(normalizePhone("+52 5512345678"), "5512345678");
for (const bad of ["", "123", "551234567", "55123456789", "abcdefghij"]) assert.equal(normalizePhone(bad), null, bad);
console.log("OK: verificación de firma de pey (QR y push) y celular");
