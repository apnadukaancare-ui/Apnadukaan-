APNA DUKAAN 2.0 – SETUP
Files: index.html (customer app), admin.html (separate admin), firebase-config.js, firestore.rules, storage.rules.

1. Firebase Console https://console.firebase.google.com पर project बनाएं और Web App add करें.
2. Project settings > Your apps से config values firebase-config.js में भरें.
3. Authentication > Sign-in method में Email/Password और Anonymous enable करें.
4. Authentication > Users में admin email/password बनाएं. उसका UID firebase-config.js के ADMIN_UID में डालें.
5. firestore.rules और storage.rules में PASTE_ADMIN_USER_UID को उसी UID से बदलें.
6. Firestore Database बनाकर firestore.rules publish करें. Storage enable करके storage.rules publish करें.
7. GitHub repository root में index.html, admin.html और firebase-config.js upload करें. GitHub Pages चालू करें.
Customer URL: https://USERNAME.github.io/REPOSITORY/
Admin URL: https://USERNAME.github.io/REPOSITORY/admin.html

Admin से product name, English name, category, price, MRP, stock, aliases और photo add/edit/hide/delete कर सकते हैं. Banner ad create/toggle कर सकते हैं. Orders देख सकते हैं.

महत्वपूर्ण सीमाएं: यह Firebase-connected starter है, पूर्ण production marketplace नहीं. Firebase config और UID सेट किए बिना online data/photo/admin features काम नहीं करेंगे. ग्राहक प्रोफाइल अभी उसी device/browser में localStorage पर सेव है. WhatsApp order share सामान्य WhatsApp chooser खोलता है; दुकान का नंबर configure करना बाकी है. Phone OTP, cloud customer profile sync, payment gateway, coupons, push notifications, live delivery tracking और advanced analytics अलग से implement/test करने होंगे. Firebase usage पर quota/billing लागू हो सकती है. Admin सुरक्षा Firebase Rules पर निर्भर है; UID को सही सेट करें.
