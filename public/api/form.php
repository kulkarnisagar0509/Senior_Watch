<?php
/**
 * Generic form endpoint — POST /api/form.php?form=<key>
 * Looks up <key> in forms.config.php and sends that form's own email via SMTP.
 * The shared SMTP login lives in config.php. Nothing form-specific is hard-coded here.
 *
 * Body: JSON or form-encoded. Response: JSON { ok: bool, error?: string, fields?: {} }
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as MailException;

require __DIR__ . '/lib/PHPMailer/Exception.php';
require __DIR__ . '/lib/PHPMailer/PHPMailer.php';
require __DIR__ . '/lib/PHPMailer/SMTP.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

/* ---------- Which form? ---------- */
$raw   = file_get_contents('php://input') ?: '';
$input = stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== false
    ? (json_decode($raw, true) ?: [])
    : $_POST;
if (!is_array($input)) $input = [];

$formKey = (string) ($_GET['form'] ?? $input['form'] ?? '');
$forms   = require __DIR__ . '/forms.config.php';
if (!preg_match('/^[a-z0-9_-]{1,40}$/i', $formKey) || !isset($forms[$formKey])) {
    respond(404, ['ok' => false, 'error' => 'Unknown form.']);
}
$form = $forms[$formKey];

/* ---------- SMTP config from .env ---------- */
/**
 * Reads KEY=VALUE lines from the first .env found:
 *   1. one folder above the site root  (local: project root · cPanel: above public_html)
 *   2. the site root itself            (blocked from the web by .htaccess)
 * Real server environment variables take priority over the file.
 */
function loadEnv(): array
{
    $env = [];
    foreach ([dirname(__DIR__, 2) . '/.env', dirname(__DIR__) . '/.env'] as $path) {
        if (!is_file($path)) continue;
        foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
            $line = trim($line);
            if ($line === '' || $line[0] === '#' || !str_contains($line, '=')) continue;
            [$k, $v] = array_map('trim', explode('=', $line, 2));
            if (strlen($v) >= 2 && ($v[0] === '"' || $v[0] === "'") && $v[-1] === $v[0]) {
                $v = substr($v, 1, -1);
            }
            $env[$k] = $v;
        }
        break;
    }
    $get = static fn(string $k, string $d = '') => (getenv($k) !== false && getenv($k) !== '') ? getenv($k) : ($env[$k] ?? $d);
    $secure = strtolower($get('SMTP_SECURE', 'false'));
    $user = $get('SMTP_USER');
    return [
        'smtp_host'         => $get('SMTP_HOST', 'smtp.office365.com'),
        'smtp_port'         => (int) $get('SMTP_PORT', '587'),
        'smtp_secure'       => in_array($secure, ['true', 'ssl', '1'], true) ? 'ssl' : 'tls',
        'smtp_username'     => $user,
        'smtp_password'     => $get('SMTP_PASS'),
        'from_email'        => $get('SMTP_FROM', $user),
        'from_name'         => $get('SMTP_FROM_NAME', 'Senior Watch Website'),
        'to_email'          => $get('FORM_TO', $user),
        'rate_limit'        => (int) $get('FORM_RATE_LIMIT', '5'),
        'rate_limit_window' => (int) $get('FORM_RATE_WINDOW', '600'),
        'debug'             => in_array(strtolower($get('SMTP_DEBUG', 'false')), ['true', '1'], true),
    ];
}

$config = loadEnv();
if ($config['smtp_username'] === '' || $config['smtp_password'] === '') {
    error_log("[form:$formKey] SMTP_USER / SMTP_PASS not set in .env.");
    respond(500, ['ok' => false, 'error' => 'This form is not configured yet. Please call us instead.']);
}

/* ---------- Spam trap ---------- */
if (trim((string) ($input['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]); // bot — pretend success, send nothing
}

/* ---------- Validate against the form's field list ---------- */
$data = [];
$errors = [];
foreach ($form['fields'] as $name => [$label, $type, $required, $max]) {
    $val = $input[$name] ?? '';
    $val = is_scalar($val) ? (string) $val : '';
    $val = mb_substr(trim(str_replace("\0", '', $val)), 0, (int) $max);
    if ($type !== 'textarea') $val = preg_replace('/[\r\n]+/', ' ', $val); // no header injection
    $data[$name] = $val;

    if ($val === '') {
        if ($required) $errors[$name] = "$label is required.";
        continue;
    }
    if ($type === 'email' && !filter_var($val, FILTER_VALIDATE_EMAIL)) {
        $errors[$name] = 'Please enter a valid email address.';
    } elseif ($type === 'tel' && !preg_match('/^[+\d][\d\s().-]{6,}$/', $val)) {
        $errors[$name] = 'Please enter a valid phone number.';
    } elseif ($type === 'url' && !preg_match('#^https?://#i', $val)) {
        $errors[$name] = 'Please enter a full link starting with https://';
    }
}
if ($errors) {
    respond(422, ['ok' => false, 'error' => 'Please check the highlighted fields.', 'fields' => $errors]);
}

/* ---------- Rate limit (per IP + form, file-based) ---------- */
$limit  = (int) ($config['rate_limit'] ?? 5);
$window = (int) ($config['rate_limit_window'] ?? 600);
$rlFile = sys_get_temp_dir() . '/sw_form_' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . "|$formKey") . '.json';
$now    = time();
$hits   = is_file($rlFile) ? (json_decode((string) file_get_contents($rlFile), true) ?: []) : [];
$hits   = array_values(array_filter($hits, static fn($t) => is_int($t) && $t > $now - $window));
if (count($hits) >= $limit) {
    respond(429, ['ok' => false, 'error' => 'Too many submissions. Please try again later or call us.']);
}

/* ---------- Build this form's email ---------- */
$h = static fn(string $s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');

$subject = preg_replace_callback('/\{(\w+)\}/', static fn($m) => $data[$m[1]] ?? '', $form['subject']);
$subject = trim(preg_replace('/\s+/', ' ', $subject)) ?: "Website {$form['label']} form";

$submitted = date('F j, Y \a\t g:i A T');
$rowsHtml = '';
$text = "New {$form['label']} form submission\nSubmitted: {$submitted}\n\n";
foreach ($form['fields'] as $name => [$label, $type]) {
    $val = $data[$name];
    if ($val === '') continue;
    $text .= $type === 'textarea' ? "{$label}:\n{$val}\n\n" : "{$label}: {$val}\n";

    $shown = match ($type) {
        'email'    => '<a href="mailto:' . $h($val) . '">' . $h($val) . '</a>',
        'tel'      => '<a href="tel:' . $h(preg_replace('/[^\d+]/', '', $val)) . '">' . $h($val) . '</a>',
        'url'      => '<a href="' . $h($val) . '">' . $h($val) . '</a>',
        'textarea' => nl2br($h($val)),
        default    => $h($val),
    };
    $rowsHtml .= '<tr><td style="padding:10px 14px;background:#f4f7ec;font-weight:600;color:#3d6a5c;width:130px;vertical-align:top;">'
        . $h($label) . '</td><td style="padding:10px 14px;color:#2d2d2d;">' . $shown . '</td></tr>';
}
$html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;">'
    . '<h2 style="color:#3d6a5c;margin:0 0 6px;">New ' . $h($form['label']) . ' form submission</h2>'
    . '<p style="color:#555;margin:0 0 18px;">Submitted via the Senior Watch website on ' . $h($submitted) . '</p>'
    . '<table cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;border:1px solid #e4edb6;">' . $rowsHtml . '</table>'
    . '<p style="color:#888;font-size:12px;margin-top:18px;">Reply to this email to respond directly to the sender.</p>'
    . '</div>';

/* ---------- Send ---------- */
$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = $config['smtp_host'];
    $mail->Port       = (int) $config['smtp_port'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $config['smtp_username'];
    $mail->Password   = $config['smtp_password'];
    $mail->SMTPSecure = ($config['smtp_secure'] ?? 'tls') === 'ssl'
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Timeout    = 20;
    $mail->CharSet    = PHPMailer::CHARSET_UTF8;

    $mail->setFrom($config['from_email'], $config['from_name'] ?? 'Website');
    foreach ((array) ($form['to'] ?? $config['to_email']) as $to) $mail->addAddress($to);
    foreach ((array) ($form['cc'] ?? []) as $cc) $mail->addCC($cc);

    $replyField = $form['replyTo'] ?? 'email';
    if (!empty($data[$replyField]) && filter_var($data[$replyField], FILTER_VALIDATE_EMAIL)) {
        $nameGuess = $data['firstName'] ?? $data['name'] ?? '';
        $mail->addReplyTo($data[$replyField], $nameGuess);
    }

    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = $html;
    $mail->AltBody = $text;
    $mail->send();
} catch (MailException $e) {
    error_log("[form:$formKey] Mail send failed: " . $mail->ErrorInfo);
    $out = ['ok' => false, 'error' => 'Sorry, your message could not be sent right now. Please call us instead.'];
    if (!empty($config['debug'])) $out['debug'] = $mail->ErrorInfo;
    respond(502, $out);
}

$hits[] = $now;
@file_put_contents($rlFile, json_encode($hits), LOCK_EX);

respond(200, ['ok' => true]);
