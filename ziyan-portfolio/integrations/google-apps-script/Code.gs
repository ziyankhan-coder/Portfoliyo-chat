// A fixed-recipient contact endpoint. Configure CONTACT_SECRET in Script Properties.
// Do not put the secret here or in GitHub.
const RECIPIENT = "ziyankhan809@gmail.com";
const TOPICS = ["General inquiry","Job opportunity","Freelance project","Website maintenance","Other"];
const DAILY_LIMIT = 30;
const PER_SENDER_LIMIT = 3;

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const expected = props.getProperty("CONTACT_SECRET");
  if (!expected || !/^[a-f0-9]{64}$/i.test(expected)) return result(false, "NOT_CONFIGURED");
  let data;
  try {
    const raw = e && e.postData && e.postData.contents;
    if (!raw || raw.length > 24000) return result(false, "INVALID");
    data = JSON.parse(raw);
  } catch (_) { return result(false, "INVALID"); }
  if (!data || typeof data !== "object" || data.secret !== expected) return result(false, "UNAUTHORIZED");

  const name = clean(data.name, 120);
  const email = clean(data.email, 254);
  const topic = clean(data.type, 80);
  const message = clean(data.message, 4000);
  if (!name || /[\x00-\x1f\x7f]/.test(name) ||
      !email || !/^[^\s@<>(),;:"\\\[\]]+@[^\s@<>(),;:"\\\[\]]+\.[^\s@<>(),;:"\\\[\]]+$/.test(email) ||
      !TOPICS.includes(topic) || !message) return result(false, "INVALID");

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(4000)) return result(false, "RATE_LIMIT");
  try {
    const day = new Date().toISOString().slice(0, 10);
    const previous = JSON.parse(props.getProperty("contact.daily") || "{}");
    const count = previous.day === day ? Number(previous.count) || 0 : 0;
    const cache = CacheService.getScriptCache();
    const senderKey = "contact:" + Utilities.base64EncodeWebSafe(
      Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email.toLowerCase())
    );
    const senderCount = Number(cache.get(senderKey) || 0);
    if (count >= DAILY_LIMIT || senderCount >= PER_SENDER_LIMIT || MailApp.getRemainingDailyQuota() < 1)
      return result(false, "RATE_LIMIT");

    // Reserve capacity before attempting delivery to prevent retries from exceeding the cap.
    props.setProperty("contact.daily", JSON.stringify({day: day, count: count + 1}));
    cache.put(senderKey, String(senderCount + 1), 600);
    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: email,
      subject: "Portfolio inquiry — " + topic,
      body: "Name: " + name + "\nEmail: " + email + "\nTopic: " + topic + "\n\n" + message,
      name: "Portfolio Contact"
    });
    return result(true);
  } catch (_) {
    return result(false, "DELIVERY_FAILED");
  } finally {
    lock.releaseLock();
  }
}

function clean(value, max) {
  return typeof value === "string" && value.length <= max ? value.trim() : "";
}

function result(ok, code) {
  return ContentService.createTextOutput(JSON.stringify(ok ? {ok:true} : {ok:false,code:code}))
    .setMimeType(ContentService.MimeType.JSON);
}
