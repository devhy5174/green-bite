export default function Footer() {
  return (
    <footer className="bg-primary py-10 md:py-14">
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          {/* 로고 */}
          <p className="font-display font-black text-xl tracking-tight text-lime">
            GREEN BITE
          </p>

          {/* 매장 기본 정보 */}
          <address className="not-italic text-white/50 text-sm space-y-1 leading-relaxed">
            <p>서울특별시 강남구 테헤란로 123 그린빌딩 1층 (임시)</p>
            <p>000-0000-0000 &nbsp;|&nbsp; greenbite@example.com (임시)</p>
          </address>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-white/30 text-xs">
            © 2025 GREEN BITE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
