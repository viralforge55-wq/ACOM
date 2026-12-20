/**
 * Google Sheets Order Webhook (Apps Script) — ₹0 Database for First 10–50 Orders
 *
 * Setup (2 minutes):
 * 1. Open a new Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire script and Save
 * 3. Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into Vercel Env Var: GOOGLE_SHEETS_WEBHOOK_URL
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp", "Event", "Order ID", "Status", "Payment Method",
        "Product", "Qty", "Total INR", "Customer Name", "Phone",
        "Email", "Address", "Razorpay Order ID", "Razorpay Payment ID"
      ]);
    }
    var data = JSON.parse(e.postData.contents || "{}");
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.event || "",
      data.order_id || "",
      data.status || "",
      data.payment_method || "",
      data.product_title || data.product_slug || "",
      data.quantity || "",
      data.total_inr || "",
      data.customer_name || "",
      data.phone || "",
      data.email || "",
      data.address || "",
      data.razorpay_order_id || "",
      data.razorpay_payment_id || ""
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
