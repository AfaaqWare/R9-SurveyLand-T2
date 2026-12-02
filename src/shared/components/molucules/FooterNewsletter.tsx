export default function FooterNewsletter() {
  return (
    <div className="fourth-slide flex flex-col gap-4">
      <h3 className="text-white font-bold text-lg">النشرة البريدية</h3>
      <p className="text-[#E9EED0] text-sm">
        اشترك لتصلك أحدث المشاريع والعروض العقارية حصرياً.
      </p>
      <div className="for-input flex items-stretch gap-2">
        <input
          type="email"
          name="email"
          placeholder="بريدك الإلكتروني"
          className="border border-gray-500 rounded-md bg-transparent text-white text-sm placeholder:text-gray-400 py-2 px-3 w-full min-w-0 lg:w-[220px]"
        />
        <button className="bg-[#6F643D] rounded-md text-white text-sm font-bold py-2 px-4 shrink-0">
          اشترك
        </button>
      </div>
    </div>
  );
}
