---
title: Plans and billing
description: Compare the Free, Personal and Team cloud allowances, transcription billing, storage and export in IndexOne.
keywords: pricing, plans, billing, ASR, storage, cancellation, export, retention
---

The cloud plans below follow catalog **2026-11-15.v1**. Buy a plan and manage your subscription in the [web app](https://app.index-one.io/) after signing in; payment runs through Stripe Checkout. Local Mac recording, transcription, Ivy, vault tools, MCP and export remain free without a plan quota, subject to hardware limits.

## Monthly plans in PLN

| | Free | Personal | Team |
| --- | --- | --- | --- |
| Monthly price | 0 PLN | 49 PLN including tax | 75 PLN excluding tax per seat, minimum 2 |
| Basic cloud notes, editing, search, sync, reading and export | Included | Included | Included, subject to access rights |
| Cloud Ivy | 200,000 units/month | 1.2 million units/month | 2.5 million units/seat/month |
| Billed cloud transcription | 2 hours per calendar month | 10 hours per billing period in fast mode, then economy mode | 15 hours per seat per billing period in fast mode, then economy mode |
| Cloud storage | 1 GB | 20 GB | 50 GB × paid seats, shared |
| Google Meet bot | — | — | Included |
| Screen recordings in the cloud | — | Included | Included |

Team starts at 150 PLN net per month. At an illustrative 23% VAT rate, this is 92.25 PLN per seat and 184.50 PLN for two. Your applicable tax can differ. The application must show seats, tax and the final total before any purchase. No annual plans, other currencies or paid add-ons are offered at launch; prices the website shows in EUR or USD are approximate, and checkout and invoices are in PLN. Recording the screen on a Mac is free; saving screen recordings to the cloud needs Personal or Team.

Ivy units measure a processing budget, not raw model tokens or a guaranteed number of answers. Team splits each seat's grant into 2.25 million interactive units and 250,000 units for a shared automation pool. ASR is per seat. Rotating a seat does not reset its spent allowance. The Free allowance renews at the start of each calendar month in UTC. Personal and Team allowances renew at the start of each billing period. GB means one billion bytes.

## Cloud transcription on paid plans

Personal and Team include cloud transcription. With heavy use, new recordings may go into a slower queue. Limits and fair-use rules are set out in the [Terms of Service](https://app.index-one.io/legal/en/terms.html). On-device transcription on your Mac is not subject to plan quotas.

Recordings that do not fit in the remaining fast allowance may go into the slower economy queue. When a recording does not fit in the remaining economy allowance, the service does not accept it for transcription. You can submit it again after the allowance renews. The Terms of Service set out how use is counted and how large each allowance is.

## Buying and checking your plan

When you buy, you accept the terms, the privacy policy and the withdrawal notice. A paid plan shows as a badge on your account. You can withdraw from a Personal subscription within 14 days in the billing settings. The Plugins screen shows which plugins your plan includes.

In the Mac app, a card at the bottom of the sidebar shows your plan limits as two rings: Ivy units and cloud storage. A Free account sees its monthly Ivy allowance there.

## Free every month

Every free personal account gets 200,000 Ivy units and 2 hours of cloud transcription each calendar month (UTC), without a card. Organizations do not receive a separate free allowance. Ordinary notes, editing, search, sync, reading and export remain Free within storage limits.

## Minimum transcription charge

Each distinct cloud ASR recording/job bills at least **20 minutes**, then actual duration in seconds. A 2-minute recording uses 20 minutes; a 21-minute recording uses 21. Thirty separate 2-minute files use up the ten fast-mode hours of Personal; six use up the two hours of Free.

Retries of the same job do not bill the minimum again. Deliberately reprocessing with another model is a new job requiring confirmation. Local transcription and uploading a completed transcript do not consume cloud ASR.

## Personal, organizations and permissions

A personal plan and every organization's plan have separate payers and balances. Personal does not buy an organization seat. Buying a seat does not grant access to restricted spaces. Owners authorize purchases; an administrator can assign already purchased seats without increasing the bill. Unassigned contracted seats are still paid seats. Reductions apply next period; invitations do not automatically buy seats.

Without a paid seat, members and guests can read or edit as permitted by existing access rights, but cannot start paid AI or ASR. Organization automations use their shared pool; ASR never uses that pool. On leaving an organization, access ends and its content stays with the organization, not the departing person's private account.

Up to two free organizations with five active members each share the founder's account storage allowance; creating another organization adds no storage or allowance. Sponsorship transfers require explicit acceptance and enough quota. Team gives the organization its separate shared storage without copying its data.

## Retention, cancellation and export

Cloud audio defaults to 30 days. Free may choose 7, 14 or 30 days; paid plans also allow 90. Export audio before retention expires. Notes and transcripts are not deleted by billing changes. Trash lasts 30 days and counts toward storage.

Canceling preserves paid rights until the paid period ends. A failed renewal has a 14-day grace period under the billing contract. After downgrade, exceeding storage restricts new growth while reading, export and deletion remain available, with 90 days of downgrade protection. Billing does not automatically delete content. Existing accepted work and drafts must be preserved.

Purchases, invoices, the payment method and cancellation are managed in the web app, which opens Stripe Checkout and the Stripe customer portal. Stripe shows the final price with tax before you pay. No SLA is promised. For help with your account or billing, write to [support@index-one.io](mailto:support@index-one.io). For general questions, use the [public discussions](https://github.com/monoone-dev/index-one-landing-page/discussions) without posting personal meeting content.

## Platforms and privacy

The shipped Mac application supports a local vault without an account. Account workspaces store content in the cloud. Web uses account workspaces; native iOS availability requires its own released distribution channel. This page does not advertise an available iOS download or purchase channel.

Standard cloud content is readable by the operator for processing and is not end-to-end encrypted. Local encryption and folder locks on a Mac do not change the cloud's trust boundary. Pattern masking is not complete anonymization. See [data flow](/docs/data-flow/) and [redaction](/docs/redaction/).
