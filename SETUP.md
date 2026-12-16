# Eduneers Tools — نسخة الويب بتسجيل دخول جوجل وحفظ على Google Sheets

موقع ثابت (Static) بيترفع على **GitHub Pages**، فيه 8 أدوات حسابات كهرباء بالعربي:
الكابل والقاطع، هبوط الجهد، الشورت سيركت، تراي الكابلات، المواسير، جدول الأحمال،
الأحمال الديناميكية (Dynamic Load)، وترانك الداتا.

- من غير تسجيل دخول: الأدوات شغالة عادي، وبياناتك بتتحفظ تلقائياً على جهازك (localStorage).
- بتسجيل الدخول بجوجل: كل تعديل في الجداول بيتحفظ تلقائياً (بعد ثانيتين) في ملف
  Google Sheet اسمه **«Eduneers Tools — بياناتي»** بيتنشئ على **حساب جوجل بتاع المستخدم نفسه**،
  فيه تبويبات مقروءة لجدول الأحمال والأحمال الديناميكية وترانك الداتا.
  البيانات **مش بتتمسح غير لو المستخدم نفسه دوس Reset** ووافق على المسح.

> ملحوظة أمان: الموقع بيطلب صلاحية `drive.file` بس، يعني التطبيق يقدر يوصل
> **فقط** للشيت اللي هو أنشأه بنفسه، ومش بيشوف أي ملفات تانية على Drive بتاع المستخدم.
> وكل مستخدم بياناته على حسابه هو — مفيش قاعدة بيانات مركزية عند صاحب الموقع.

---

## خطوات الإعداد (مرة واحدة بس — لصاحب الموقع)

### 1) إنشاء مشروع على Google Cloud وتفعيل الـ APIs
1. ادخل على <https://console.cloud.google.com> وسجّل دخول بحسابك.
2. من القائمة اللي فوق اختار **Select a project → New Project**، سمّيه `Eduneers Tools` ودوس **Create**.
3. من **APIs & Services → Library** فعّل الاتنين دول:
   - **Google Sheets API** → Enable
   - **Google Drive API** → Enable

### 2) شاشة موافقة OAuth (OAuth consent screen)
1. روح **APIs & Services → OAuth consent screen**.
2. اختار **External** ودوس Create.
3. املأ: App name = `Eduneers Tools`، وUser support email = إيميلك، وDeveloper contact = إيميلك. كمّل Save and Continue لحد الآخر.
4. في مرحلة **Test users** ضيف إيميلك (وأي حد هيجرّب قبل النشر).
   - طول ما التطبيق في وضع **Testing**، بس الـ Test users اللي ضفتهم يقدروا يسجّلوا دخول.
   - عشان أي حد يقدر يستخدمه: من نفس الصفحة دوس **Publish app**. جوجل ممكن تطلب تحقق (verification)
     عشان صلاحيات Drive/Sheets، وده إجراء من جوجل نفسها — لحد ما يخلص، خليك على Test users.

### 3) إنشاء OAuth Client ID
1. روح **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
2. Application type = **Web application**، والاسم `Eduneers Tools Web`.
3. في **Authorized JavaScript origins** ضيف:
   - `https://eng-minahanna.github.io`
   - `http://localhost` (للتجربة على جهازك بس، اختياري)
4. دوس Create وانسخ الـ **Client ID** اللي هيظهر (شكله `1234567890-abc....apps.googleusercontent.com`).
   - الـ Client ID ده **معرّف عام**، مش سر — آمن تماماً إنه يتحط في الكود ويترفع على GitHub.
     (السر الحقيقي اسمه Client Secret وده **ما بيتحطش** في الموقع أبداً، ومش محتاجينه أصلاً.)

### 4) حط الـ Client ID في الموقع
افتح ملف `config.js` واستبدل النص التجريبي بالـ Client ID بتاعك:

```js
window.EDUNEERS_CONFIG = {
  googleClientId: "1234567890-abc....apps.googleusercontent.com"
};
```

من غير الخطوة دي الموقع بيشتغل في وضع الزائر بس، وزرار تسجيل الدخول هيطلّع تنبيه بكده.

### 5) الرفع على GitHub وتفعيل GitHub Pages
1. اعمل Repository جديد اسمه `Eduneers-Tools` وارفَع ملفات الفولدر ده كلها
   (`index.html` + `config.js` + `README.md` + `.nojekyll`) على فرع `main`.
2. من الـ Repo روح **Settings → Pages**.
3. تحت **Build and deployment**: Source = **Deploy from a branch**،
   Branch = `main`، والفولدر `/ (root)`، ودوس Save.
4. بعد دقيقة أو اتنين الموقع هيبقى شغال على:
   **https://eng-minahanna.github.io/Eduneers-Tools/**

> مهم: عنوان الموقع لازم يكون من نفس الـ origin اللي ضفته في الخطوة 3
> (`https://eng-minahanna.github.io`)، وإلا جوجل هترفض تسجيل الدخول.

---

## إزاي الحفظ بيشتغل؟
- أي تعديل في أي أداة أو جدول بيتحفظ على الجهاز فوراً، ولو مسجّل دخول بيتبعت
  للشيت بتاعك بعد ثانيتين من آخر تعديل (هتشوف «تم الحفظ في Google Sheet ✓» فوق).
- أول تسجيل دخول: الموقع بيدوّر على شيت «Eduneers Tools — بياناتي» اللي أنشأه قبل كده
  على حسابك، ولو مش موجود بينشئه. لو الشيت فيه بيانات، هي اللي بتتحمّل وبتكسب على بيانات الجهاز.
- تبويب `_state` في الشيت فيه نسخة JSON كاملة من حالة الأدوات (ده اللي الموقع بيقرأه)،
  وباقي التبويبات جداولك بشكل مقروء تقدر تشوفها وتطبعها.
- **Reset** بيمسح بياناتك من الجهاز ومن الشيت ويرجع القيم الافتراضية — بعد تأكيد منك.
- لو جلسة الدخول انتهت أو النت قطع، بياناتك بتفضل محفوظة على الجهاز وبتتزامن
  أول ما تسجّل دخول تاني أو النت يرجع. مفيش حاجة بتضيع.
