<?php
/**
 * BonTech Security — website form handler (quote, demo, contact).
 * Sends the submitted form to info@bontech.fr using the hosting server's mail().
 * Returns JSON: {"ok":true} or {"ok":false,"error":"..."}.
 *
 * On Hostinger: create the mailbox no-reply@bontech.fr (or change FROM below to an existing
 * bontech.fr address) so messages aren't marked as spam.
 */

const TO      = 'info@bontech.fr';
const FROM    = 'no-reply@bontech.fr';
const ALLOWED_FORMS = ['Quote request', 'Demo request', 'Website contact'];
const MAX_FIELD_LEN = 2000;
const MIN_SECONDS_BETWEEN_SENDS = 30;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function fail($msg, $code = 400) {
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $msg]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Method not allowed', 405);

// Only accept posts coming from this site
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host   = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $host) fail('Invalid origin', 403);

// Honeypot: real visitors never fill this hidden field
if (!empty($_POST['_website'])) { echo json_encode(['ok' => true]); exit; }

$form = $_POST['_form'] ?? '';
if (!in_array($form, ALLOWED_FORMS, true)) fail('Unknown form');

// Simple per-visitor rate limit
session_start();
if (isset($_SESSION['last_send']) && time() - $_SESSION['last_send'] < MIN_SECONDS_BETWEEN_SENDS) {
    fail('Please wait a moment before sending another request.', 429);
}

// Find the visitor's email address (any field whose name contains "email")
$replyTo = '';
foreach ($_POST as $k => $v) {
    if (is_string($v) && stripos($k, 'email') !== false) {
        $candidate = trim($v);
        if (filter_var($candidate, FILTER_VALIDATE_EMAIL)) { $replyTo = $candidate; break; }
    }
}
if ($replyTo === '') fail('Please enter a valid email address.');

// Build the message body from every submitted field
$lines = [];
foreach ($_POST as $key => $value) {
    if ($key === '' || $key[0] === '_') continue;
    $label = trim(str_replace('_', ' ', preg_replace('/[^\p{L}\p{N} \/&()_-]/u', '', $key)));
    if (is_array($value)) $value = implode(', ', array_map('strval', $value));
    $value = trim(mb_substr((string)$value, 0, MAX_FIELD_LEN));
    if ($value === '') continue;
    $lines[] = $label . ': ' . $value;
}
if (!$lines) fail('The form is empty.');

$body  = $form . " from the BonTech website\n";
$body .= str_repeat('-', 40) . "\n\n";
$body .= implode("\n", $lines) . "\n\n";
$body .= str_repeat('-', 40) . "\n";
$body .= 'Sent: ' . date('Y-m-d H:i:s') . ' (server time)' . "\n";
$body .= 'Page: ' . ($_SERVER['HTTP_REFERER'] ?? 'unknown') . "\n";

// Header values must never contain line breaks (prevents header injection)
$clean = fn($s) => str_replace(["\r", "\n"], '', $s);
$subject = '=?UTF-8?B?' . base64_encode('[BonTech website] ' . $form) . '?=';
$headers = [
    'From: BonTech Website <' . FROM . '>',
    'Reply-To: ' . $clean($replyTo),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

if (!mail(TO, $subject, $body, implode("\r\n", $headers), '-f' . FROM)) {
    fail('The message could not be sent. Please email ' . TO . ' directly.', 500);
}

$_SESSION['last_send'] = time();
echo json_encode(['ok' => true]);
