# دليل استبدال الصور الرسمية — مدارس النبيل الأهلية

الصور الحالية داخل هذا المجلد هي **مساحات تصميمية مؤقتة** تحمل هوية المدرسة (الأزرق الملكي، الكحلي، الذهبي) دون أي صور أطفال مولّدة بالذكاء الاصطناعي أو صور مبانٍ عشوائية.

لاستبدالها بالصور الحقيقية المعتمدة من إدارة المدرسة، احفظ كل صورة بنفس الاسم والمسار التالي:

| المسار | الاستخدام | المقاس المقترح |
|---|---|---|
| `assets/images/logo.png` | الشعار الرسمي (خلفية شفافة) | 512×512 بكسل |
| `assets/images/logo.svg` / `logo-light.svg` | الشعار المتجهي للشريط العلوي والتذييل | SVG |
| `assets/images/hero-image.jpg` و `.webp` | خلفية الواجهة الرئيسية Hero | 1600×900 أو 1920×1080 |
| `assets/images/school-building.jpg` و `.webp` | صورة قسم «من نحن» | 960×720 (4:3) |
| `assets/images/preparatory.jpg` و `.webp` | بطاقة المرحلة التمهيدية | 800×560 |
| `assets/images/primary.jpg` و `.webp` | بطاقة المرحلة الأساسية | 800×560 |
| `assets/images/secondary.jpg` و `.webp` | بطاقة المرحلة الثانوية | 800×560 |
| `assets/images/news-template-1.jpg` | صورة الخبر الأول | 800×480 |
| `assets/images/news-template-2.jpg` | صورة الفعالية الثانية | 800×480 |
| `assets/images/news-template-3.jpg` | صورة الإعلان الثالث | 800×480 |
| `assets/images/gallery/building-front.jpg` | معرض الصور — واجهة المبنى | 960×680 |
| `assets/images/gallery/classrooms.jpg` | معرض الصور — الفصول الدراسية | 960×680 |
| `assets/images/gallery/activities.jpg` | معرض الصور — الأنشطة التعليمية | 960×680 |
| `assets/images/gallery/events.jpg` | معرض الصور — الطلاب والفعاليات | 960×680 |
| `assets/images/gallery/campus-env.jpg` | معرض الصور — البيئة المدرسية | 960×680 |
| `assets/images/gallery/campus-courtyard.jpg` | معرض الصور — الساحة والمرافق | 960×680 |
| `assets/images/og-image.jpg` | صورة المعاينة عند مشاركة الرابط | 1200×630 |

ملاحظة مهمة: إذا استبدلت ملف `.jpg` فقط دون تحديث نسخة `.webp` المرافقة له (لـ `hero-image` و `school-building` والمراحل الثلاث)، سيظل المتصفح يعرض نسخة `.webp` القديمة لأن عنصر `<picture>` يعطيها الأولوية. لذلك احرص على تحديث نسختي `.jpg` و `.webp` معاً أو حذف سطر `<source type="image/webp">` الخاص بالصورة المستبدلة من `index.html`.
