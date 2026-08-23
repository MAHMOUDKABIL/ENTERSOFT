# شعار ENER SOFT ثلاثي الأبعاد

تم تحويل الشعار المرفق إلى نموذج ثلاثي الأبعاد بعمق فعلي، مع الحفاظ على عناصر الشعار الأساسية، بما في ذلك النص والعلامة والخط السفلي والعبارة التعريفية.

| الملف | الاستخدام |
|---|---|
| `ener-soft-logo-3d.glb` | النموذج الرئيسي الجاهز للويب بصيغة GLB |
| `ener-soft-logo-vector.svg` | نسخة متجهة مسطحة احتياطية أو للاستخدام في الواجهات |
| `ener-soft-logo-transparent.png` | صورة شفافة بديلة |
| `index.html` | صفحة اختبار تفاعلية باستخدام `<model-viewer>` |

## التضمين السريع

ضع ملف `ener-soft-logo-3d.glb` في مجلد الموقع نفسه، ثم استخدم العنصر التالي بعد إضافة مكتبة Model Viewer:

```html
<script type="module" src="https://unpkg.com/@google/model-viewer@4.0.0/dist/model-viewer.min.js"></script>

<model-viewer
  src="/assets/ener-soft-logo-3d.glb"
  alt="ENER SOFT 3D logo"
  camera-controls
  auto-rotate
  rotation-per-second="18deg"
  shadow-intensity="1"
  exposure="0.95"
  environment-image="neutral"
  style="width:100%;height:520px;background:#d7d1d1;border-radius:18px;">
</model-viewer>
```

## ملاحظات تقنية

النموذج مصدّر بصيغة **glTF 2.0 Binary (GLB)**، ويتكوّن من 57 جزءاً مبثوقاً بعمق هندسي يقارب 0.105 من وحدة المشهد، وحجمه نحو 103 كيلوبايت. تم إبقاء الخلفية خارج النموذج حتى يمكن وضعه فوق أي خلفية في الموقع.

إذا رغبت لاحقاً في نسخة أكثر فخامة، يمكن إضافة حواف مشطوفة، أو خامة معدنية، أو نسخة بخلفية شفافة مع حركة دخول، أو تصديره بصيغة OBJ/FBX للاستخدام في برامج التصميم ثلاثي الأبعاد.
