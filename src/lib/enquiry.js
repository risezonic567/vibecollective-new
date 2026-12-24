export async function submitEnquiry(payload) {
  // TODO: Connect this handler to the enquiry API when a backend is available.
  await new Promise(resolve => setTimeout(resolve, 650));
  return { ok: true, received: Boolean(payload?.name) };
}
