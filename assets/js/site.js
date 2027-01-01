/* Xentra CEO Journal · 젠트라 CEO 저널 — nav + live client-side article search */
(function () {
  'use strict';

  var ROOT = document.documentElement.getAttribute('data-root') || '';

  /* ---------- search index (5 articles + section pages + support highlights) ---------- */
  var INDEX = [
    {
      t: '2027년 1월 1일부터 달라지는 1인 사업자·중소기업 필수 체크 5가지',
      k: 'CEO 브리핑', s: 'briefing', u: 'articles/2027-ceo-check5.html', i: 'assets/img/ceo_safety.jpg',
      d: '위험성평가 과태료 1,000만 원, 4월 28일 사망사고 과징금, GPU 3,072장 공모, R&D 39조 4천억, 네이버·쿠팡 물류비 인하.',
      w: '위험성평가 과태료 산업안전보건법 사망사고 과징금 GPU 3,072 공모 과기정통부 R&D 39조 4천억 AI 데이터센터 특별법 네이버 N배송 쿠팡 로켓그로스 물류비 절감 2027 새해 제도 시행'
    },
    {
      t: '대한항공 400회+ 탑승자가 실제로 쓰는 공항·마일리지 팁 5가지',
      k: '글로벌 현장 & OBC', s: 'global', u: 'articles/million-miler-tips5.html', i: 'assets/img/thumb_millionmiles.jpg',
      d: '게이트 확인, 마일리지 타이밍, 기내 파우치, 환승 수하물 동선, 현지 인터넷·지도까지 — 100만 마일 탑승자가 남긴 5가지.',
      w: '대한항공 400회 밀리언마일러 마일리지 공항 게이트 환승 수하물 여행 팁 OBC Xentra Express 젠트라익스프레스 긴급특송'
    },
    {
      t: '5060 대표가 AI 팀과 0원으로 하루 만에 유튜브 5채널을 연 기록',
      k: 'AI 실무·0원 자동화', s: 'ai', u: 'articles/ai-5-channels-day1.html', i: 'assets/img/ceo_ai_office.jpg',
      d: '2027년 새해 첫날, 다섯 개 채널의 첫 영상 일곱 편이 공개됐습니다. 기획·원고·슬라이드·음성·자막·검수를 AI 팀과 함께한 하루의 기록.',
      w: 'AI 유튜브 5채널 유튜브 개설 0원 자동화 쇼츠 경제 인사이트 100만 마일 여행기 드라마 이슈톡 밤의 민담 스릴러 디지탈AI 세상'
    },
    {
      t: '오늘의 아침 시: 〈첫 빛〉',
      k: 'CEO의 시와 칼럼', s: 'essay', u: 'articles/poem-first-light.html', i: 'assets/img/poem_first_light.png',
      d: '밤새 얼어붙은 창문 너머 소리 없이 스며든 새해 첫 빛 — 2027년 1월 1일 아침의 시.',
      w: '아침 시 첫 빛 시 엽서 새해 첫날 poem 시인 김동순 Dennis Kim'
    },
    {
      t: '창간 칼럼: 새해 첫날, 다시 사람에게로',
      k: 'CEO의 시와 칼럼', s: 'essay', u: 'articles/column-back-to-people.html', i: 'assets/img/column_window.jpg',
      d: '숫자와 계약서 너머에 결국 남는 것은 사람입니다. 창간호를 여는 김동순 대표이사의 새해 칼럼.',
      w: '창간 칼럼 새해 첫날 사람 신뢰 일 여행 경영 인생 김동순 Dennis Kim'
    },
    {
      t: '정부·기관 지원정책 — 지금 신청할 수 있는 공고 10선',
      k: '정부·기관 지원정책', s: 'support', u: 'support.html', i: 'assets/img/meeting_report.jpg',
      d: '수출바우처·수출성장패키지·정책자금·청년 AI 첫 일자리·소상공인 고용보험료·R&D·사업재편 — 마감 순으로 정리한 공식 공고.',
      w: '지원사업 정부지원 기업마당 bizinfo 수출바우처 수출성장패키지 글로벌 강소기업 정책자금 소상공인 고용보험료 청년 AI 첫 일자리 사업재편 5극3특 GPU 공모 과기정통부 마감'
    },
    {
      t: 'CEO 필수 기관·포털 바로가기 — 수출·공공조달·정부지원·의료기기 협회',
      k: '정부·기관 지원정책', s: 'support', u: 'directory.html', i: 'assets/img/meeting_report.jpg',
      d: 'KOTRA 수출바우처·바이코리아·트레이드코리아·케이몰24·EC21, 나라장터·SMPP·S2B·드림365, 기업마당·이지비즈·경기기업 SOS, 의료기기 협회와 전문 뉴스.',
      w: '바로가기 디렉터리 기관 포털 수출바우처 바이코리아 buyKOREA 트레이드코리아 tradeKorea 케이몰24 Kmall24 EC21 나라장터 공공조달 SMPP S2B 학교장터 방위사업청 드림365 여성기업 공공구매 기업마당 bizinfo 경기도경제과학진흥원 이지비즈 경기기업 SOS 의료기기 협동조합 KMDIA 뉴스라인 대한병원협회'
    },
    {
      t: '① CEO 브리핑 — 경제·세무·법·정책',
      k: 'CEO 브리핑', s: 'briefing', u: 'briefing.html', i: 'assets/img/morning_laptop.jpg',
      d: '대표님이 오늘 확인해야 할 법령·제도 변화와 세무·물류·노무 이슈를 한 곳에서.',
      w: 'CEO 브리핑 경제 세무 법 정책 안전보건 위험성평가 물류비'
    },
    {
      t: '② 글로벌 현장 & OBC — 밀리언마일러·국제긴급특송',
      k: '글로벌 현장 & OBC', s: 'global', u: 'global.html', i: 'assets/img/ceo_cargo.jpg',
      d: '400회 이상 탑승의 공항·마일리지 노하우와 Xentra Express 젠트라익스프레스의 글로벌 긴급 핸드캐리(OBC) 현장.',
      w: '글로벌 OBC 핸드캐리 국제긴급특송 Xentra Express 젠트라익스프레스 항공 화물 밀리언마일러 여행'
    },
    {
      t: '③ AI 실무·0원 자동화 — 대표가 직접 쓰는 AI',
      k: 'AI 실무·0원 자동화', s: 'ai', u: 'ai.html', i: 'assets/img/ceo_ai_office.jpg',
      d: '외주 없이, 추가 지출 없이 대표가 직접 운영하는 AI 콘텐츠·업무 자동화 기록.',
      w: 'AI 실무 자동화 0원 유튜브 콘텐츠 제작 블로그 SNS 생산성'
    },
    {
      t: '④ CEO의 시와 칼럼 — 아침 시 · 인생/경영 칼럼',
      k: 'CEO의 시와 칼럼', s: 'essay', u: 'essay.html', i: 'assets/img/column_window.jpg',
      d: '아침을 여는 시 한 편과, 현장에서 길어 올린 경영·인생 칼럼.',
      w: '시 칼럼 아침 시 엽서 에세이 인생 경영'
    },
    {
      t: '매체 소개 · 발행인 김동순 (Dennis Kim)',
      k: '매체 소개', s: 'about', u: 'about.html', i: 'assets/img/business_journey.jpg',
      d: 'Xentra CEO Journal · 젠트라 CEO 저널의 편집 원칙, 발행인 소개, 브랜드·연락처와 유튜브 5채널.',
      w: '매체 소개 발행인 김동순 Dennis Kim Xentra C&A Partners 젠트라씨앤에이파트너스 Xentra Express 웹명함 연락처'
    },
    {
      t: '산업부·KOTRA 수출바우처 1차 모집 — 최대 2억 원, 1월 8일 18:00 마감',
      k: '정부·기관 지원정책', s: 'support', u: 'support.html#program-1', i: 'assets/img/delivery_boxes.jpg',
      d: '산업통상부·KOTRA 산업(패키지)바우처, 2026-12-21~2027-01-08 18:00. 우대 포함 최대 2억 원.',
      w: '수출바우처 KOTRA 산업통상부 수출 마케팅 패키지바우처 지원정책'
    },
    {
      t: '청년 AI 첫 일자리 경력지원 사업 참여기업 모집 — 1월 6일~21일',
      k: '정부·기관 지원정책', s: 'support', u: 'support.html#program-6', i: 'assets/img/ceo_ai_office.jpg',
      d: '고용노동부·HRD4U, 2027-01-06~01-21 18:00. 청년을 AI 직무로 채용하려는 기업을 위한 경력지원 사업.',
      w: '청년 AI 첫 일자리 경력지원 고용노동부 HRD4U 참여기업 채용 지원'
    },
    {
      t: '과기정통부 첨단 GPU 3,072장 공모 — 1월 31일 마감',
      k: '정부·기관 지원정책', s: 'support', u: 'support.html#gpu', i: 'assets/img/ceo_ai_office.jpg',
      d: '중소·스타트업·중견기업 대상, 자부담 약 38% 인하. H200·B200·B300, 청년기업 추가 50% 할인.',
      w: 'GPU 3,072 공모 과기정통부 B300 H200 B200 AI 컴퓨팅 지원사업'
    },
    {
      t: '소상공인 고용보험료 지원 — 50~80%, 최대 5년(60개월) 환급',
      k: '정부·기관 지원정책', s: 'support', u: 'support.html#program-10', i: 'assets/img/budget_calendar.jpg',
      d: '중기부 공고 제2026-710호, 2027-01-01~예산 소진 시. 소상공인 고용보험료 부담을 최대 60개월까지 돌려받는 제도.',
      w: '소상공인 고용보험료 지원 환급 중기부 50 80% 60개월'
    }
  ];

  /* ---------- mobile nav ---------- */
  var nav = document.getElementById('siteNav');
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.has-drop > .nav-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var li = btn.parentElement;
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.has-drop')) {
      document.querySelectorAll('.has-drop.open').forEach(function (li) {
        li.classList.remove('open');
        var b = li.querySelector('.nav-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* ---------- build search overlay ---------- */
  var overlay = document.createElement('div');
  overlay.className = 'search-overlay';
  overlay.id = 'searchOverlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '기사 검색');
  overlay.innerHTML =
    '<div class="search-dialog">' +
      '<div class="search-top">' +
        '<input type="search" id="searchInput" placeholder="기사·키워드 검색 (예: 위험성평가, 수출바우처, 마일리지)" aria-label="검색어" autocomplete="off">' +
        '<button type="button" class="search-close" aria-label="검색 닫기">✕</button>' +
      '</div>' +
      '<div class="search-chips" id="searchChips"></div>' +
      '<div class="search-count" id="searchCount"></div>' +
      '<div class="search-results" id="searchResults"></div>' +
    '</div>';
  document.body.appendChild(overlay);

  var input = overlay.querySelector('#searchInput');
  var chipsEl = overlay.querySelector('#searchChips');
  var resultsEl = overlay.querySelector('#searchResults');
  var countEl = overlay.querySelector('#searchCount');
  var currentSection = 'all';

  var SECTIONS = [
    ['all', '전체'], ['briefing', 'CEO 브리핑'], ['support', '정부·기관 지원정책'],
    ['global', '글로벌 현장 & OBC'], ['ai', 'AI 실무·0원 자동화'], ['essay', 'CEO의 시와 칼럼'], ['about', '매체 소개']
  ];
  SECTIONS.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'search-chip' + (s[0] === 'all' ? ' active' : '');
    b.textContent = s[1];
    b.setAttribute('data-section', s[0]);
    b.addEventListener('click', function () {
      currentSection = s[0];
      chipsEl.querySelectorAll('.search-chip').forEach(function (c) { c.classList.remove('active'); });
      b.classList.add('active');
      render();
    });
    chipsEl.appendChild(b);
  });

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function render() {
    var q = (input.value || '').trim().toLowerCase();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];
    var out = INDEX.filter(function (item) {
      if (currentSection !== 'all' && item.s !== currentSection) return false;
      if (!terms.length) return true;
      var hay = (item.t + ' ' + item.k + ' ' + item.d + ' ' + item.w).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    countEl.textContent = q || currentSection !== 'all'
      ? '검색 결과 ' + out.length + '건'
      : '창간호 전체 목차 ' + out.length + '건';
    if (!out.length) {
      resultsEl.innerHTML = '<div class="search-empty">검색과 일치하는 기사가 없습니다. 다른 키워드로 검색해 보세요.</div>';
      return;
    }
    resultsEl.innerHTML = out.map(function (item) {
      return '<a class="search-result" href="' + ROOT + item.u + '">' +
        '<img src="' + ROOT + item.i + '" alt="" loading="lazy">' +
        '<span><span class="sr-k">' + esc(item.k) + '</span>' +
        '<span class="sr-t">' + esc(item.t) + '</span>' +
        '<span class="sr-s">' + esc(item.d) + '</span></span>' +
      '</a>';
    }).join('');
  }

  function openSearch() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
    setTimeout(function () { input.focus(); }, 30);
  }
  function closeSearch() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.preventDefault(); openSearch(); });
  });
  overlay.querySelector('.search-close').addEventListener('click', closeSearch);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSearch(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeSearch();
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); }
  });
  input.addEventListener('input', render);
  render();
})();
