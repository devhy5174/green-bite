export default function ContactVisit() {
  return (
    <section id="contact" className="section-padding bg-lime-soft">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* 왼쪽: CTA */}
          <div>
            <span className="font-script text-2xl text-accent">
              Contact &amp; Visit
            </span>
            <h2 className="mt-1 font-display font-black leading-tight text-primary text-3xl sm:text-4xl lg:text-5xl">
              신선한 한 끼를<br />함께 나누세요.
            </h2>
            <p className="mt-5 text-muted leading-relaxed">
              기업 행사, 회의, 단체 주문까지 GREEN BITE가 함께합니다. 건강하고 맛있는 케이터링 서비스로 특별한 자리를 더욱 풍성하게 만들어드립니다.
            </p>
            <a
              href="tel:000-0000-0000"
              className="mt-8 inline-flex items-center gap-2 bg-primary text-lime px-7 py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity min-h-[44px]"
            >
              단체 주문 문의하기
            </a>
          </div>

          {/* 오른쪽: 매장 정보 */}
          <div className="space-y-8">

            {/* 주소 */}
            <div>
              <h3 className="font-display font-semibold text-sm tracking-widest uppercase text-muted mb-3">
                매장 주소
              </h3>
              <address className="not-italic text-text leading-relaxed">
                서울특별시 강남구 테헤란로 123<br />
                그린빌딩 1층 (임시 주소)
              </address>
            </div>

            {/* 영업시간 */}
            <div>
              <h3 className="font-display font-semibold text-sm tracking-widest uppercase text-muted mb-3">
                영업시간
              </h3>
              <dl className="space-y-2 text-text">
                <div className="flex gap-4">
                  <dt className="text-muted w-24 flex-shrink-0">평일</dt>
                  <dd>오전 10:00 — 오후 9:00</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="text-muted w-24 flex-shrink-0">주말 · 공휴일</dt>
                  <dd>오전 11:00 — 오후 8:00</dd>
                </div>
              </dl>
            </div>

            {/* 연락처 */}
            <div>
              <h3 className="font-display font-semibold text-sm tracking-widest uppercase text-muted mb-3">
                연락처
              </h3>
              <p className="text-text">000-0000-0000 (임시)</p>
              <p className="mt-1 text-sm text-muted">greenbite@example.com (임시)</p>
            </div>

            {/* 외부 링크 */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#"
                className="inline-flex items-center gap-2 border border-primary/40 text-primary px-5 py-3 rounded-button text-sm font-medium hover:bg-primary hover:text-lime transition-colors min-h-[44px]"
              >
                네이버 플레이스
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 border border-primary/40 text-primary px-5 py-3 rounded-button text-sm font-medium hover:bg-primary hover:text-lime transition-colors min-h-[44px]"
              >
                인스타그램
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
