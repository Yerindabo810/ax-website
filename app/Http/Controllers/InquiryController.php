<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

class InquiryController extends Controller
{
    public function store(Request $request)
    {
        require_once base_path('cloudflare-security.php');
        if (function_exists('axRestoreCloudflareVisitor')) {
            axRestoreCloudflareVisitor();
        }

        $remoteIp = (string) ($request->ip() ?? '127.0.0.1');

        if (function_exists('axCheckAuthRateLimit') && !axCheckAuthRateLimit($remoteIp, 'contact_post', 12, 60)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Too many inquiry attempts from your IP. Please wait 1 minute and try again.',
            ], 429);
        }

        if ($request->filled('ax_website_hp_trap')) {
            return response()->json([
                'status' => 'error',
                'message' => 'Automated bot submission blocked by security verification.',
            ], 403);
        }

        $token = trim((string) (
            $request->input('cf-turnstile-response')
            ?? $request->header('X-CF-Turnstile-Response')
            ?? ''
        ));

        if (function_exists('axVerifyTurnstileToken') && !axVerifyTurnstileToken($token, $remoteIp)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Cloudflare security check is required. Please verify you are human and try again.',
            ], 403);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:180'],
            'phone' => ['nullable', 'string', 'max:40'],
            'service' => ['nullable', 'string', 'max:150'],
            'message' => ['required', 'string', 'max:4000'],
        ]);

        $name = trim(strip_tags($validated['name']));
        $email = trim($validated['email']);
        $phone = trim(strip_tags((string) ($validated['phone'] ?? '')));
        $service = trim(strip_tags((string) ($validated['service'] ?? 'General Inquiries'))) ?: 'General Inquiries';
        $message = trim(strip_tags($validated['message']));

        // 1. Append persistent backup log
        $logFile = base_path('inquiries_log.json');
        $existingLogs = [];
        if (file_exists($logFile)) {
            $decoded = json_decode((string) @file_get_contents($logFile), true);
            if (is_array($decoded)) {
                $existingLogs = $decoded;
            }
        }
        $existingLogs[] = [
            'timestamp' => date('Y-m-d H:i:s'),
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'service' => $service,
            'message' => $message,
            'ip' => $remoteIp,
        ];
        @file_put_contents($logFile, json_encode($existingLogs, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

        $createMailer = static function (): PHPMailer {
            $mail = new PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = 'mail.steadfast.crystalcloudhost.net';
            $mail->SMTPAuth = true;
            $mail->Username = 'verify@axtechnologies.net';
            $mail->Password = 'Anthony@256#';
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port = 587;
            $mail->Timeout = 15;
            $mail->CharSet = 'UTF-8';
            return $mail;
        };

        $adminSent = false;
        $autoReplySent = false;
        $mailErrors = [];

        // 2. Forward to AX Technologies team
        try {
            $adminMail = $createMailer();
            $adminMail->setFrom('support@axtechnologies.net', 'AX Technologies Web Portal');
            $adminMail->addAddress('support@axtechnologies.net', 'AX Technologies Support Desk');
            $adminMail->addAddress('axtechnologiesug@gmail.com', 'AX Technologies Management');
            $adminMail->addReplyTo($email, $name);
            $adminMail->isHTML(true);
            $adminMail->Subject = 'New Inbound Inquiry: ' . $service . ' - ' . $name;

            $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
            $safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
            $safePhone = $phone !== '' ? htmlspecialchars($phone, ENT_QUOTES, 'UTF-8') : '<em>Not specified</em>';
            $safeService = htmlspecialchars($service, ENT_QUOTES, 'UTF-8');
            $safeMsg = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

            $adminMail->Body = "
                <div style='font-family:sans-serif;color:#1e293b;max-width:620px;margin:20px auto;padding:24px;border:1px solid #e2e8f0;border-radius:8px;background:#ffffff;'>
                  <h2 style='margin:0 0 8px;color:#0f172a;'>New Website Inquiry</h2>
                  <p style='margin:0 0 16px;'><span style='background:#f97316;color:#fff;padding:3px 8px;border-radius:4px;font-size:12px;font-weight:700;'>{$safeService}</span></p>
                  <p><strong>Client:</strong> {$safeName} (<a href='mailto:{$safeEmail}'>{$safeEmail}</a>)<br>
                  <strong>Phone / WhatsApp:</strong> {$safePhone}<br>
                  <strong>Received:</strong> " . date('d M Y, h:i A') . " (EAT)</p>
                  <div style='background:#f8fafc;border-left:4px solid #0047ab;padding:14px;margin:16px 0;border-radius:4px;'>{$safeMsg}</div>
                </div>";
            $adminMail->AltBody = "New Inbound Inquiry\nName: $name\nEmail: $email\nPhone: $phone\nService: $service\n\n$message";
            $adminMail->send();
            $adminSent = true;
        } catch (MailException $e) {
            $mailErrors[] = 'Admin mail error: ' . ($e->getMessage());
        }

        // 3. Auto-reply confirmation to sender
        try {
            $userMail = $createMailer();
            $userMail->setFrom('support@axtechnologies.net', 'AX Technologies Support Desk');
            $userMail->addAddress($email, $name);
            $userMail->addReplyTo('support@axtechnologies.net', 'AX Technologies Support Desk');
            $userMail->isHTML(true);
            $userMail->Subject = 'We Have Received Your Message - AX Technologies Uganda';

            $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
            $safeService = htmlspecialchars($service, ENT_QUOTES, 'UTF-8');
            $safeMsg = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

            $userMail->Body = "
                <div style='font-family:sans-serif;color:#1e293b;max-width:620px;margin:20px auto;padding:24px;border:1px solid #e2e8f0;border-radius:8px;background:#ffffff;'>
                  <h2 style='margin:0 0 12px;color:#0f172a;'>AX <span style='color:#f97316;'>TECHNOLOGIES</span> UGANDA</h2>
                  <p>Dear {$safeName},</p>
                  <p>Thank you for reaching out to <strong>AX Technologies Uganda</strong>. We have received your inquiry regarding <strong>{$safeService}</strong> and our engineering team will follow up shortly.</p>
                  <div style='background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:14px;margin:16px 0;'>{$safeMsg}</div>
                  <p style='font-size:13px;color:#64748b;'>Urgent support: <strong>0772 651 444</strong> / <strong>0740 233 225</strong> &bull; Bushenyi, Uganda</p>
                </div>";
            $userMail->AltBody = "Dear $name,\n\nThank you for contacting AX Technologies Uganda regarding $service. Our team will get back to you shortly.\n\nCall/WhatsApp: 0772 651 444";
            $userMail->send();
            $autoReplySent = true;
        } catch (MailException $e) {
            $mailErrors[] = 'Auto-reply error: ' . ($e->getMessage());
        }

        return response()->json([
            'status' => 'success',
            'name' => $name,
            'email' => $email,
            'message' => ($adminSent || $autoReplySent)
                ? 'Thank you! We have received your email. Our support team will get back to you shortly, and an automated confirmation has been sent to your inbox.'
                : 'Thank you! Your message has been logged securely in our system. Our team will get back to you shortly.',
            'admin_forward' => $adminSent,
            'auto_reply' => $autoReplySent,
            'errors' => $mailErrors,
        ]);
    }
}
