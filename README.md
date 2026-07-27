# WaslTech AI + Document Generator

هذا المشروع الموحّد يجمع بين:
- مساعد WaslTech الذكي
- نظام عروض الأسعار والفواتير
- إنشاء PDF مباشر
- بحث سوقي اختياري داخل السعودية

## التشغيل المحلي

```bash
npm install
cp .env.example .env.local
npm run dev
```

## المتغيرات المهمة

- `CLOUDFLARE_ACCOUNT_ID` و `CLOUDFLARE_API_TOKEN` لتشغيل المحادثة العامة في المساعد
- `INTEGRATION_API_KEY` لمفاتيح التكامل بين المساعد ونظام المستندات
- `BRAVE_SEARCH_API_KEY` لتفعيل البحث السعري من الإنترنت
- `PUBLIC_DOWNLOAD_BASE` اختياري لو أردت رابط تحميل مطلق

## أهم المسارات

- `POST /api/assistant`
- `POST /api/estimate`
- `POST /api/integrations/finalize`
- `POST /api/integrations/sales-agent`
- `POST /api/generate`
- `POST /api/save-doc`
- `GET /api/documents`
- `GET /api/download/:token`
- `GET /api/integration-info`

## النشر على Vercel

- ارفع المشروع كما هو إلى GitHub ثم اربطه في Vercel.
- أضف المتغيرات البيئية في إعدادات المشروع.
- لا تحتاج إلى خادم Express مستقل؛ كل شيء يعمل من خلال Next.js route handlers.
- PDF يتم توليده برمجيًا داخل الخادم، لذلك لا يعتمد على ملفات ثابتة.

## ملاحظة

الحفظ المحلي داخل Vercel ليس دائمًا دائمًا، لذلك تم تصميم رابط التحميل ليكون قابلاً لإعادة التوليد مباشرة من بيانات العرض نفسها.
