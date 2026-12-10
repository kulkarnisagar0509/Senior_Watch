<?php
/**
 * FORM EMAIL REGISTRY
 * -------------------------------------------------------------------------
 * One entry per form. Each form sends its own email, with its own recipient(s),
 * subject and fields. To add a new form, add an entry here and post to
 *     /api/form.php?form=<key>
 * from the frontend (see src/api/forms.js). form.php itself never changes.
 *
 * Keys per form:
 *   label     Shown in the email heading, e.g. "Contact".
 *   to        Recipient email, or a list of emails.
 *   cc        (optional) list of CC emails.
 *   subject   Subject template. {fieldName} is replaced with the submitted value.
 *   replyTo   (optional) field holding the visitor's email, so "Reply" in
 *             Outlook answers them. Defaults to 'email'.
 *   fields    fieldName => [label, type, required, maxLength]
 *             type: text | email | tel | textarea | url
 *             Only fields listed here are accepted — anything else is ignored.
 */

return [

    'contact' => [
        'label'   => 'Contact',
        'to'      => 'care@seniorwatch.com',
        'subject' => 'Website enquiry from {firstName}',
        'fields'  => [
            'firstName' => ['First Name', 'text',     true,  100],
            'phone'     => ['Phone',      'tel',      true,  40],
            'email'     => ['Email',      'email',    true,  200],
            'comments'  => ['Comments',   'textarea', false, 5000],
        ],
    ],

    /* Example — uncomment to enable a job application form:
    'application' => [
        'label'   => 'Job Application',
        'to'      => 'care@seniorwatch.com',
        'subject' => 'New job application: {position} — {name}',
        'fields'  => [
            'name'       => ['Name',        'text',     true,  100],
            'email'      => ['Email',       'email',    true,  200],
            'phone'      => ['Phone',       'tel',      true,  40],
            'position'   => ['Position',    'text',     true,  150],
            'resumeLink' => ['Resume Link', 'url',      false, 500],
            'coverNote'  => ['Cover Note',  'textarea', false, 5000],
        ],
    ],
    */

];
