---
layout: page
title: Privacy Policy
eyebrow: Last updated 24 December 2026
description: How myMoney handles your data — what stays on your device, what third-party services see, and how to delete everything.
last_modified: 2026-12-24
---

Trinh Le built the myMoney app. This Service is provided by Trinh Le and is intended for use as is. This page informs you of the policies regarding the collection, use, and disclosure of Personal Information for anyone who uses the Service.

If you choose to use the Service, you agree to the collection and use of information in relation to this policy. The Personal Information collected is used for providing and improving the Service. Your information will not be used or shared with anyone except as described in this Privacy Policy.

Terms used in this Privacy Policy have the same meaning as in the [Terms & Conditions]({{ '/terms/' | relative_url }}) unless otherwise defined here.

## Information collection and use

Your financial records — transactions, wallets, categories, budgets, and any receipt photos you attach — are stored on your device. They are not collected or transmitted by the Service unless you explicitly enable backup, sync, or reading transactions from notifications (described below).

For a better experience, the Service may ask you to provide certain personally identifiable information, including but not limited to your name and email address. That information is retained on your device and is used to identify your account if you choose to sign in.

If you enable backup, your data is written to **your own Google Drive account**. Trinh Le has no access to the contents of that backup.

The app does use third-party services that may collect information used to identify you. Links to the privacy policies of the third-party service providers used by the app:

*   [Google Play Services](https://www.google.com/policies/privacy/)
*   [AdMob](https://support.google.com/admob/answer/6128543?hl=en)
*   [Google Analytics for Firebase](https://firebase.google.com/policies/analytics)
*   [Firebase Crashlytics](https://firebase.google.com/support/privacy/)
*   [Firebase Authentication](https://firebase.google.com/support/privacy/)
*   [Firebase AI Logic and the Gemini API](https://ai.google.dev/gemini-api/terms) (only if you turn on reading transactions from notifications)
*   [RevenueCat](https://www.revenuecat.com/privacy) (handles the in-app purchase and checks whether you have bought it)

## Reading transactions from notifications

myMoney can turn notifications from your banking and payment apps into transactions, on Android and on iPhone (iOS 27 or later). This is off until you turn it on. On Android, the system asks you to grant notification access first. On iPhone, myMoney cannot read notifications itself: it receives only what a Shortcuts automation that you create passes to it.

**What is read.** On Android, only notifications from the apps you add to the list in Settings. On iPhone, only notifications from the apps you pick in the Shortcuts automation. Notifications from every other app are ignored: they are never stored or sent anywhere. Of the notifications from the apps you picked, only those containing a number are read.

**What leaves your phone.** For each notification read, myMoney sends the following to Google's Gemini AI, through Firebase AI Logic, so it can work out the amount, the direction, the currency and the category:

*   the notification's title and text, exactly as the app posted it. Depending on your bank, this can include amounts, merchant or counterparty names, transfer messages, your account balance, and all or part of an account number;
*   the name of the app that posted it (on iPhone, the notification's title, which is usually the bank's name);
*   your category names and the currency of the wallet the transaction goes to.

Google processes this to return the result and acts as a service provider. Trinh Le does not receive or store any of it, unless you choose to report a notification that was read wrong: the Report button prepares an email to Trinh Le with that notification's text and the app's log, and nothing is sent until you send the email.

**What is kept, and where.** The result is kept only in the app's database on your phone, waiting for you to confirm it, or saved as a transaction if you chose to save automatically. Items you have confirmed or dismissed are deleted after 30 days. None of it is included in backups.

**How to stop.** Turn it off in Settings, or revoke myMoney's notification access in Android's settings, or delete the automation in Shortcuts on iPhone. Once it is off, nothing more is read, and any notifications waiting to be read are discarded.

## Log data

Whenever you use the Service, in the case of an error in the app, data and information is collected (through third-party products) on your phone called Log Data. This Log Data may include information such as your device Internet Protocol ("IP") address, device name, operating system version, the configuration of the app when using the Service, the time and date of your use of the Service, and other statistics.

## Cookies

Cookies are files with a small amount of data that are commonly used as anonymous unique identifiers. These are sent to your browser from the websites that you visit and are stored on your device's internal memory.

The website uses Google Analytics cookies, described in [This website](#website). The app does not use cookies explicitly. However, the app may use third-party code and libraries that use cookies to collect information and improve their services. You have the option to either accept or refuse these cookies and to know when a cookie is being sent to your device. If you choose to refuse cookies, you may not be able to use some portions of this Service.

## This website {#website}

The website mymoney.icedtealabs.com uses Google Analytics 4 to measure visits and clicks on the App Store and Google Play buttons, so we can see which pages help people.

Google Analytics sets cookies (`_ga` and names starting with `_ga_`, kept for up to 13 months) holding a random identifier, so it can tell a new visit from a returning one. Google receives the pages you open, the site or campaign that brought you, your approximate location, your device and browser, and your clicks on the store buttons. Advertising features are turned off.

If you visit from the European Economic Area, the United Kingdom or Switzerland, or your country can't be determined, we ask first, and nothing loads from Google Analytics unless you accept. You can turn it off or back on with the button below. Your choice is remembered in your browser, and your browser's Global Privacy Control signal is treated as a no until you choose.

<button type="button" data-ga-switch hidden></button>

## Service providers

Third-party companies and individuals may be employed for the following reasons:

*   To facilitate the Service;
*   To provide the Service on our behalf;
*   To perform Service-related services; or
*   To assist in analyzing how the Service is used.

These third parties have access to your Personal Information in order to perform the tasks assigned to them. They are obligated not to disclose or use the information for any other purpose.

## Security

Your trust in providing Personal Information is valued, and commercially acceptable means are used to protect it. But remember that no method of transmission over the internet, or method of electronic storage, is 100% secure and reliable, and absolute security cannot be guaranteed.

## Links to other sites

This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. These external sites are not operated by Trinh Le. You are strongly advised to review the privacy policy of those websites. No responsibility is assumed for the content, privacy policies, or practices of any third-party sites or services.

## Children's privacy

This Service does not address anyone under the age of 13. Personally identifiable information from children under 13 is not knowingly collected. If it is discovered that a child under 13 has provided personal information, it is deleted from the servers immediately. If you are a parent or guardian and you are aware that your child has provided personal information, please make contact so the necessary action can be taken.

## Deleting your data

You can delete your account and all associated data from inside the app at any time. See [How to delete your account]({{ '/deleteaccount/' | relative_url }}) for the steps and for exactly what gets removed.

## Changes to this Privacy Policy

This Privacy Policy may be updated from time to time. You are advised to review this page periodically for any changes. You will be notified of any changes by the new Privacy Policy being posted on this page.

This policy is effective as of 24 December 2026.

## Contact

If you have any questions or suggestions about this Privacy Policy, do not hesitate to make contact at [{{ site.email_address }}](mailto:{{ site.email_address }}).
