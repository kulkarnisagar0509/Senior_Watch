/**
 * Submit any website form to the generic PHP mailer.
 * formKey must match an entry in public/api/forms.config.php.
 *
 * Resolves with the JSON response on success.
 * Rejects with an Error carrying `.fields` (per-field messages) when the server rejects input.
 */
export async function submitForm(formKey, data) {
  let res
  try {
    res = await fetch(`/api/form.php?form=${encodeURIComponent(formKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  } catch {
    throw new Error('Network error — please check your connection or call us instead.')
  }
  const body = await res.json().catch(() => ({}))
  if (!res.ok || !body.ok) {
    const err = new Error(body.error || 'Sorry, your message could not be sent. Please call us instead.')
    err.fields = body.fields
    throw err
  }
  return body
}
