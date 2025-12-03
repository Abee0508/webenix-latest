<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactInquiry extends Mailable
{
    use Queueable, SerializesModels;

    public $formData;
    public $htmlBody;

    /**
     * Create a new message instance.
     */
    public function __construct(array $formData = [], ?string $htmlBody = null)
    {
        $this->formData = $formData;
        $this->htmlBody = $htmlBody;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        $logoUrl = 'https://webenixsolutions.com/images/logo.png';

        $body = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
            body, table, td, p, a, li, blockquote { font-family: "Mariupol", "Segoe UI", Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
            .email-heading { font-weight:600; }
            .date-badge { display:inline-block;padding:6px 10px;background:#eef6ff;border-radius:6px;color:#0C081E;font-weight:600; }
            </style></head><body style="margin:0;padding:0;background-color:#f4f7f6;">
            <table align="center" border="0" cellpadding="0" cellspacing="0" width="600" style="border-collapse: collapse; margin:20px auto; background-color:#fff; border-radius:8px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
                    <tr>
                        <td align="center" style="padding:20px 0; border-bottom:1px solid #e4e4e4; background-color:#0C081E; border-top-left-radius:8px; border-top-right-radius:8px;">
                            <img src="' . $logoUrl . '" alt="Webenix Solutions" width="50" style="display:inline-block;vertical-align:middle;">
                            <span style="font-size:24px;color:#FFFFFF;vertical-align:middle;margin-left:10px;font-weight:bold;">Webenix Solutions</span>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:30px 40px;color:#333;">';

        // If caller passed raw HTML body, use it directly
        if (!empty($this->htmlBody)) {
            return $this->subject('Webenix Inquiry')->html($this->htmlBody);
        }

        $formData = $this->formData;

        if (!empty($formData)) {
            $body .= '<h1 class="email-heading" style="color:#0C081E;font-size:22px;margin-top:0;">New Website Inquiry</h1>';
            $body .= '<p style="font-size:16px;line-height:1.5;">You have received a new inquiry. Here are the details:</p>';
            $body .= '<table border="0" cellpadding="10" cellspacing="0" width="100%" style="border-collapse:collapse;margin-top:20px;border:1px solid #ddd;">';

            foreach ($formData as $key => $value) {
                if ($value !== 'undefined' && $value !== '' && $value !== null) {
                    $_key = str_replace('_', ' ', $key);
                    $_key = ucfirst($_key);
                    if ($key === 'services') {
                        $_key = 'What do you need help with?';
                    } elseif ($key === 'selected_date') {
                        $_key = 'Preferred call date';
                    }

                    if (is_array($value)) {
                        $_value = htmlspecialchars(implode(', ', $value));
                    } else {
                        if ($key === 'selected_date' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $value)) {
                            $dt = \DateTime::createFromFormat('Y-m-d', $value);
                            $_value = $dt ? '<span class="date-badge">'.htmlspecialchars($dt->format('l, F j, Y')).'</span>' : htmlspecialchars($value);
                        } else {
                            $_value = htmlspecialchars($value);
                        }
                    }

                    $body .= '<tr style="border-bottom:1px solid #ddd;">'
                          . '<td style="background-color:#f9f9f9;font-weight:bold;color:#0C081E;width:30%;">' . $_key . '</td>'
                          . '<td style="color:#555;">' . $_value . '</td>'
                          . '</tr>';
                }
            }

            $body .= '</table>';
        } else {
            $body .= '<h1 style="color:#0C081E;font-size:22px;">Empty Submission Alert</h1>';
            $body .= '<p style="font-size:16px;line-height:1.5;">An empty form was submitted from the Webenix website. Please check the form configuration.</p>';
        }

        $body .= '</td></tr><tr><td align="center" style="padding:20px 30px;background-color:#0C081E;color:#FFF;border-bottom-left-radius:8px;border-bottom-right-radius:8px;font-size:12px;">'
               . '<p style="margin:0;">&copy; ' . date('Y') . ' Webenix Solutions. All rights reserved.</p>'
               . '<p style="margin:5px 0 0;">This is an automated notification from your website.</p>'
               . '</td></tr></table></body></html>';

        return $this->subject('Webenix Inquiry')->html($body);
    }
}
