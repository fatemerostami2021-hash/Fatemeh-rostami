"use client";
import { useState } from "react";
import Link from "next/link";

const sections = ["نمای کلی", "پروژه‌ها", "مقاله‌ها", "صفحه اختصاصی", "رسانه‌ها"];
export function DashboardPreview() {
  const [section, setSection] = useState(0);
  const [registration, setRegistration] = useState(true);
  return <main className="pf preview-shell" dir="rtl">
    <div className="wrap">
      <Link href="/">← بازگشت به سایت</Link>
      <h1>پیش‌نمایش پنل مدیریت</h1>
      <p>این محیط نمایشی است. اطلاعات فرم ارسال یا ذخیره نمی‌شود.</p>
      <section className="preview-form">
        <h2>{registration ? "فرم ثبت‌نام" : "فرم ورود"}</h2>
        <form onSubmit={e => e.preventDefault()}>
          {registration && <label>نام نمایشی<input placeholder="نام شما" autoComplete="off"/></label>}
          <label>ایمیل<input type="email" placeholder="name@example.com" autoComplete="off"/></label>
          <label>رمز عبور<input type="password" autoComplete="off"/></label>
          <button type="submit" disabled>پیش‌نمایش دکمه {registration ? "ثبت‌نام" : "ورود"}</button>
        </form>
        <button type="button" onClick={() => setRegistration(v => !v)}>{registration ? "نمایش فرم ورود" : "نمایش فرم ثبت‌نام"}</button>
      </section>
      <div className="preview-dashboard">
        <nav aria-label="بخش‌های داشبورد">{sections.map((s, i) => <button key={s} type="button" aria-pressed={section === i} onClick={() => setSection(i)}>{s}</button>)}</nav>
        <section><h2>{sections[section]}</h2><p>{["نمای کلی محتوای سایت و وضعیت انتشار", "مدیریت عنوان، تصویر و مراحل پروژه‌ها", "ویرایش متن و زبان مقاله‌ها", "یادداشت‌ها، کتاب‌ها و ویس‌ها", "تصاویر، صوت و ویدیو"][section]}</p>
          <div className="preview-tile">پیش‌نمایش بخش {sections[section]}</div>
        </section>
      </div>
    </div>
  </main>;
}
