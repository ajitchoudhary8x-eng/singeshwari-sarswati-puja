
# 🛠️ सरस्वती पूजा बैकएंड सेटअप गाइड (Step-by-Step)

यह गाइड आपको गूगल शीट (Google Sheet) को डेटाबेस के रूप में इस्तेमाल करने में मदद करेगी।

## चरण 1: गूगल शीट और फोल्डर तैयार करें
1. [sheets.new](https://sheets.new) पर जाकर एक नई शीट बनाएं।
2. पहली पंक्ति में ये कॉलम लिखें (Spelling का ध्यान रखें):
   `Receipt No`, `Name`, `Mobile`, `Amount`, `Screenshot Link`, `Date`, `Status`
3. [drive.google.com](https://drive.google.com) पर जाएं और एक फोल्डर बनाएं।
4. फोल्डर खोलें और उसके URL से ID कॉपी करें (जैसे: `1A2b3C4d...`)।

## चरण 2: ऐप्स स्क्रिप्ट (Apps Script) लिखें
1. गूगल शीट में **Extensions > Apps Script** पर जाएं।
2. वहां मौजूद `Code.gs` की सारी सामग्री हटा दें और `backend_code.gs` वाला कोड पेस्ट करें।
3. कोड में `FOLDER_ID` की जगह अपनी कॉपी की हुई ID डालें।
4. ऊपर **Save** (डिस्क आइकन) पर क्लिक करें।

## चरण 3: वेब ऐप के रूप में तैनात (Deploy) करें
1. ऊपर दाईं ओर **Deploy > New Deployment** पर क्लिक करें।
2. गियर आइकन ⚙️ पर क्लिक करके **Web App** चुनें।
3. कॉन्फ़िगरेशन:
   - **Description**: `Saraswati Puja Backend`
   - **Execute as**: `Me` (आपकी ईमेल)
   - **Who has access**: `Anyone` (ताकि वेबसाइट डेटा भेज सके)
4. **Deploy** पर क्लिक करें।
5. एक पॉपअप आएगा: **Authorize Access** चुनें, अपनी गूगल ईमेल चुनें, फिर **Advanced > Go to Saraswati Puja (unsafe)** पर क्लिक करें और **Allow** दबाएं।
6. आपको एक **Web App URL** मिलेगा। इसे कॉपी कर लें।

## चरण 4: वेबसाइट से कनेक्ट करें
1. अपनी वेबसाइट के कोड में `constants.tsx` फाइल खोलें।
2. `APPS_SCRIPT_URL` की खाली जगह में अपना कॉपी किया हुआ URL पेस्ट करें:
   ```typescript
   export const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyFpebqLRqDHSDpxlouGonyrHNKIL_8cXghRGk8_Kpeiu8aDt2sLt2fGURbGR0RuJnV/exec";
   ```

## चरण 5: एडमिन पैनल के रूप में गूगल शीट
1. जब भी कोई फॉर्म भरेगा, डेटा आपकी गूगल शीट में आ जाएगा।
2. `Status` कॉलम में डिफ़ॉल्ट रूप से `Pending` लिखा होगा।
3. `Screenshot Link` पर क्लिक करके पेमेंट चेक करें।
4. पेमेंट सही होने पर `Pending` को हाथ से बदलकर **`Approved`** कर दें।
5. `Approved` करते ही वह व्यक्ति वेबसाइट की "सहयोगी सूची" में अपने आप दिखने लगेगा।
