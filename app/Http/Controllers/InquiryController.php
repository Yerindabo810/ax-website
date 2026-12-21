<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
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
        $service = trim(strip_tags((string) ($validated['service'] ?? 'General Inquiry'))) ?: 'General Inquiry';
        $message = trim(strip_tags($validated['message']));
        $receivedAt = date('d M Y, h:i A') . ' (EAT)';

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

        $smtpHost = (string) config('mail.mailers.smtp.host', 'mail.steadfast.crystalcloudhost.net');
        $smtpPort = (int) config('mail.mailers.smtp.port', 587);
        $smtpUser = (string) config('mail.mailers.smtp.username', 'info@axtechnologies.net');
        $smtpPass = (string) config('mail.mailers.smtp.password', '');
        $smtpEnc = strtolower((string) (config('mail.mailers.smtp.encryption') ?: config('mail.mailers.smtp.scheme') ?: 'tls'));
        $fromAddress = (string) config('mail.from.address', 'info@axtechnologies.net');
        $fromName = (string) config('mail.from.name', 'AX Technologies Uganda');

        $adminRecipients = config('mail.admin_addresses', [
            'info@axtechnologies.net',
            'axtechnologiesug@gmail.com',
        ]);
        if (!is_array($adminRecipients) || empty($adminRecipients)) {
            $adminRecipients = ['info@axtechnologies.net', 'axtechnologiesug@gmail.com'];
        }

        $createMailer = static function () use ($smtpHost, $smtpPort, $smtpUser, $smtpPass, $smtpEnc): PHPMailer {
            $mail = new PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = $smtpHost;
            $mail->SMTPAuth = true;
            $mail->Username = $smtpUser;
            $mail->Password = $smtpPass;
            $mail->SMTPSecure = in_array($smtpEnc, ['ssl', 'smtps'], true)
                ? PHPMailer::ENCRYPTION_SMTPS
                : PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port = $smtpPort;
            $mail->Timeout = 15;
            $mail->CharSet = 'UTF-8';
            return $mail;
        };

        $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        $safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
        $safePhone = $phone !== '' ? htmlspecialchars($phone, ENT_QUOTES, 'UTF-8') : '<em>Not provided</em>';
        $safeService = htmlspecialchars($service, ENT_QUOTES, 'UTF-8');
        $safeMsg = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
        $safeReceivedAt = htmlspecialchars($receivedAt, ENT_QUOTES, 'UTF-8');

        $adminSent = false;
        $autoReplySent = false;

        if ($smtpPass === '') {
            Log::warning('InquiryController: MAIL_PASSWORD is empty; skipping SMTP dispatch.', [
                'sender' => $email,
                'service' => $service,
            ]);
        } else {
            // 2. Notify Admin recipients individually so one failure never blocks others
            $adminBody = "
                <div style='font-family:Segoe UI,Arial,sans-serif;color:#0f172a;max-width:640px;margin:0 auto;background:#f8fafc;padding:24px;'>
                  <div style='background:#050814;border-radius:14px 14px 0 0;padding:22px 26px;color:#ffffff;'>
                    <div style='font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#38bdf8;'>AX Technologies Uganda</div>
                    <h2 style='margin:6px 0 0;font-size:20px;color:#ffffff;'>New Website Inquiry Received</h2>
                  </div>
                  <div style='background:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;padding:24px 26px;'>
                    <div style='margin-bottom:16px;'>
                      <span style='display:inline-block;background:#fff7ed;border:1px solid #fdba74;color:#c2410c;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;'>{$safeService}</span>
                    </div>
                    <table style='width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;'>
                      <tr><td style='padding:6px 0;color:#64748b;width:130px;'><strong>Client Name</strong></td><td style='padding:6px 0;color:#0f172a;'>{$safeName}</td></tr>
                      <tr><td style='padding:6px 0;color:#64748b;'><strong>Email</strong></td><td style='padding:6px 0;'><a href='mailto:{$safeEmail}' style='color:#2563eb;text-decoration:none;font-weight:600;'>{$safeEmail}</a></td></tr>
                      <tr><td style='padding:6px 0;color:#64748b;'><strong>Phone / WhatsApp</strong></td><td style='padding:6px 0;color:#0f172a;'>{$safePhone}</td></tr>
                      <tr><td style='padding:6px 0;color:#64748b;'><strong>Received</strong></td><td style='padding:6px 0;color:#0f172a;'>{$safeReceivedAt}</td></tr>
                    </table>
                    <div style='background:#f8fafc;border-left:4px solid #2563eb;padding:14px 16px;border-radius:6px;font-size:14px;line-height:1.6;color:#1e293b;'>
                      {$safeMsg}
                    </div>
                    <p style='margin:18px 0 0;font-size:12px;color:#64748b;'>Reply directly to this email to respond to {$safeName}.</p>
                  </div>
                </div>";

            foreach ($adminRecipients as $adminEmail) {
                if (!filter_var($adminEmail, FILTER_VALIDATE_EMAIL)) {
                    continue;
                }
                try {
                    $adminMail = $createMailer();
                    $adminMail->setFrom($fromAddress, $fromName);
                    $adminMail->addAddress($adminEmail, 'AX Technologies Admin');
                    $adminMail->addReplyTo($email, $name);
                    $adminMail->isHTML(true);
                    $adminMail->Subject = 'New Inquiry: ' . $service . ' - ' . $name;
                    $adminMail->Body = $adminBody;
                    $adminMail->AltBody = "New Website Inquiry\nService: {$service}\nName: {$name}\nEmail: {$email}\nPhone: {$phone}\nReceived: {$receivedAt}\n\n{$message}";
                    $adminMail->send();
                    $adminSent = true;
                } catch (MailException $e) {
                    Log::error('InquiryController admin mail failed', [
                        'recipient' => $adminEmail,
                        'error' => $e->getMessage(),
                    ]);
                }
            }

            // 3. Auto-reply confirmation to sender from info@axtechnologies.net
            try {
                $userMail = $createMailer();
                $userMail->setFrom($fromAddress, $fromName);
                $userMail->addAddress($email, $name);
                $userMail->addReplyTo($fromAddress, $fromName);
                $userMail->isHTML(true);
                $userMail->Subject = 'We Have Received Your Inquiry - AX Technologies Uganda';
                $userMail->Body = "
                    <div style='font-family:Segoe UI,Arial,sans-serif;color:#0f172a;max-width:640px;margin:0 auto;background:#f8fafc;padding:24px;'>
                      <div style='background:#050814;border-radius:14px 14px 0 0;padding:22px 26px;color:#ffffff;'>
                        <div style='font-size:18px;font-weight:800;letter-spacing:0.3px;'>AX <span style='color:#f97316;'>TECHNOLOGIES</span> UGANDA</div>
                        <div style='margin-top:4px;font-size:12px;color:#94a3b8;'>Software Engineering &bull; Bushenyi, Uganda</div>
                      </div>
                      <div style='background:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;padding:24px 26px;'>
                        <p style='margin:0 0 12px;font-size:15px;'>Dear <strong>{$safeName}</strong>,</p>
                        <p style='margin:0 0 14px;font-size:14px;line-height:1.6;color:#334155;'>
                          Thank you for reaching out to <strong>AX Technologies Uganda</strong>. We have received your message regarding <strong>{$safeService}</strong> and our team will review it and reply shortly.
                        </p>
                        <div style='background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #f97316;border-radius:6px;padding:14px 16px;margin:16px 0;font-size:13.5px;line-height:1.6;color:#1e293b;'>
                          <div style='font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#64748b;margin-bottom:6px;'>Copy of Your Message</div>
                          {$safeMsg}
                        </div>
                        <p style='margin:16px 0 0;font-size:13px;line-height:1.6;color:#475569;'>
                          Need an urgent response? Call or WhatsApp us directly on <strong>+256 772 651 444</strong> / <strong>+256 740 233 225</strong>, or reply to <a href='mailto:info@axtechnologies.net' style='color:#2563eb;text-decoration:none;font-weight:600;'>info@axtechnologies.net</a>.
                        </p>
                        <hr style='border:none;border-top:1px solid #e2e8f0;margin:20px 0 14px;'>
                        <div style='font-size:12px;color:#64748b;'>
                          AX Technologies Uganda &bull; Bushenyi, Western Uganda &bull; <a href='https://axtechnologies.net' style='color:#2563eb;text-decoration:none;'>axtechnologies.net</a>
                        </div>
                      </div>
                    </div>";
                $userMail->AltBody = "Dear {$name},\n\nThank you for contacting AX Technologies Uganda regarding {$service}. We have received your message and our team will follow up shortly.\n\nCopy of your message:\n{$message}\n\nDirect Phone / WhatsApp: +256 772 651 444 / +256 740 233 225\nEmail: info@axtechnologies.net\nWebsite: https://axtechnologies.net";
                $userMail->send();
                $autoReplySent = true;
            } catch (MailException $e) {
                Log::error('InquiryController auto-reply failed', [
                    'recipient' => $email,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        return response()->json([
            'status' => 'success',
            'name' => $name,
            'email' => $email,
            'message' => ($adminSent || $autoReplySent)
                ? 'Thank you! We have received your inquiry. Our team will follow up shortly, and a confirmation email has been sent to your inbox.'
                : 'Thank you! Your inquiry has been logged securely in our system. Our team will get back to you shortly.',
            'admin_forward' => $adminSent,
            'auto_reply' => $autoReplySent,
        ]);
    }
}
