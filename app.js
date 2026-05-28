/* ==========================================================================
   MAY.L PORTFOLIO - INTERACTIVE APPLICATION JAVASCRIPT
   Robust scripting for animations, active states, and AI Simulator Lab.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --------------------------------------------------------------------------
  // 1. STICKY GLASSMORPHIC HEADER & ACTIVE LINK INDICATOR
  // --------------------------------------------------------------------------
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar background transition on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active state highlighting on scroll
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // --------------------------------------------------------------------------
  // 2. MOBILE MENU TOGGLE
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when links are clicked on mobile
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. INTERACTIVE AI LAB - TAB SWITCHING
  // --------------------------------------------------------------------------
  const tabButtons = document.querySelectorAll('.lab-tab-btn');
  const labPanels = document.querySelectorAll('.lab-panel');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      
      // Update Active Tab Button
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Show Selected Panel & Hide Others
      labPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.getAttribute('id') === targetId) {
          panel.classList.add('active');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 4. LAB MODULE 1: AI BANNER CREATOR SIMULATOR
  // --------------------------------------------------------------------------
  const btnGenBanner = document.getElementById('btn-generate-banner');
  const bannerCat = document.getElementById('banner-cat');
  const bannerMood = document.getElementById('banner-mood');
  const displayCanvas = document.getElementById('banner-canvas-display');
  const previewTag = document.getElementById('banner-preview-tag');
  const previewHeadline = document.getElementById('banner-preview-headline');
  const previewSub = document.getElementById('banner-preview-sub');

  // Database of AI-generated content variations based on category and mood
  const bannerDatabase = {
    fashion: {
      luxury: {
        tag: "FASHION BRANDDAY",
        headline: "가장 우아한 순간을 위하여",
        sub: "이혜연 CM 독점 럭셔리 컬렉션 최대 45% OFF"
      },
      modern: {
        tag: "TREND FASHION",
        headline: "도시의 심장, 나를 바꾸는 실루엣",
        sub: "MZ 트렌드 데일리 코트 셀렉트 단독 특가"
      },
      nature: {
        tag: "ORGANIC WEAR",
        headline: "자연을 입는 편안함을 담다",
        sub: "친환경 리넨 컬렉션 선런칭 15% 얼리버드 혜택"
      }
    },
    living: {
      luxury: {
        tag: "LIVING BOUTIQUE",
        headline: "공간에 흐르는 세련미와 격조",
        sub: "유럽 수입 원목 세라믹 식탁 시즌 한정 30% OFF"
      },
      modern: {
        tag: "MINIMAL INTERIOR",
        headline: "심플하지만 완벽한 공간의 가치",
        sub: "모듈 가구 & 조명 컬렉션 특가 프로모션"
      },
      nature: {
        tag: "SAGE LIVING",
        headline: "자연의 쉼표를 방 안에 놓아둡니다",
        sub: "라탄 인테리어 소품 모음전 최대 20% 한정 특가"
      }
    },
    beauty: {
      luxury: {
        tag: "PRESTIGE SKINCARE",
        headline: "세월을 이기는 고결한 영양의 탄력",
        sub: "독점 안티에이징 앰플 단독 세트 증정 기획"
      },
      modern: {
        tag: "DERMA CLINICAL",
        headline: "피부 장벽 과학, 가장 정교한 기초",
        sub: "저자극 세럼 1+1 리미티드 패키지 전원 증정"
      },
      nature: {
        tag: "ORGANIC GLOW",
        headline: "비건 히알루론, 투명하게 빛나는 수분",
        sub: "저자극 수분 에센스 특별 기획 최대 35% OFF"
      }
    }
  };

  if (btnGenBanner) {
    btnGenBanner.addEventListener('click', () => {
      btnGenBanner.textContent = "AI 디자인 매칭 중...";
      btnGenBanner.disabled = true;

      setTimeout(() => {
        const cat = bannerCat.value;
        const mood = bannerMood.value;
        const data = bannerDatabase[cat][mood];

        // 1. Apply visual styling classes
        displayCanvas.className = `banner-canvas ${mood}`;
        
        // 2. Animate and update typography content
        previewTag.textContent = data.tag;
        previewHeadline.textContent = data.headline;
        previewSub.textContent = data.sub;

        btnGenBanner.textContent = "AI 배너 시각화하기";
        btnGenBanner.disabled = false;
      }, 700);
    });
  }

  // --------------------------------------------------------------------------
  // 5. LAB MODULE 2: CM PRICE TRACKING DASHBOARD SIMULATOR
  // --------------------------------------------------------------------------
  const btnDashboard = document.getElementById('btn-refresh-dashboard');
  const selectDashboard = document.getElementById('dashboard-product');
  const barChartDisplay = document.getElementById('chart-bars-display');
  const summaryDisplay = document.getElementById('chart-stats-summary-text');

  const dashboardDatabase = {
    watch: {
      bars: [
        { height: "100%", label: "정가", class: "" },
        { height: "83%", label: "May 최적가", class: "optimal" },
        { height: "91%", label: "A 쇼핑몰", class: "competitor" },
        { height: "88%", label: "B 쇼핑몰", class: "competitor" }
      ],
      analysis: "💡 <strong>분석 결과:</strong> 분석 결과: 경쟁사 A사(91%), B사(88%)의 실시간 쿠폰 혜택 흐름을 추적하여, May 권장가인 <strong>83%</strong> 가격으로 세팅했습니다. 최저가 점유율 100% 확보와 마진율 12%를 동시 보장합니다."
    },
    headphone: {
      bars: [
        { height: "100%", label: "정가", class: "" },
        { height: "80%", label: "May 최적가", class: "optimal" },
        { height: "85%", label: "A 쇼핑몰", class: "competitor" },
        { height: "89%", label: "B 쇼핑몰", class: "competitor" }
      ],
      analysis: "💡 <strong>분석 결과:</strong> A사의 기습 주말 특가(85%) 데이터를 포착하고 타겟 쿠폰을 연동하여 <strong>80%의 단독 최저가</strong>를 완성했습니다. 분기 목표 GMV 상승률 34% 증가가 예상됩니다."
    },
    coffee: {
      bars: [
        { height: "100%", label: "정가", class: "" },
        { height: "76%", label: "May 최적가", class: "optimal" },
        { height: "82%", label: "A 쇼핑몰", class: "competitor" },
        { height: "85%", label: "B 쇼핑몰", class: "competitor" }
      ],
      analysis: "💡 <strong>분석 결과:</strong> 수입 관세 변동에 맞춰 유통 마진을 시뮬레이션했습니다. AI 툴 최적화 계산을 토대로 <strong>76%의 독점 최저가격</strong>을 도출하여 주간 판매 수량이 전주비 200% 폭증했습니다."
    }
  };

  function renderChart(productKey) {
    const data = dashboardDatabase[productKey];
    barChartDisplay.innerHTML = ''; // Clear previous

    data.bars.forEach((bar, index) => {
      const groupEl = document.createElement('div');
      groupEl.className = 'chart-bar-group';

      const barEl = document.createElement('div');
      barEl.className = `chart-bar-fill ${bar.class}`;
      
      // Delay height render for a clean transition effect
      setTimeout(() => {
        barEl.style.height = bar.height;
      }, 50 * index);

      const labelEl = document.createElement('span');
      labelEl.className = 'bar-label';
      labelEl.textContent = bar.label;

      groupEl.appendChild(barEl);
      groupEl.appendChild(labelEl);
      barChartDisplay.appendChild(groupEl);
    });

    summaryDisplay.innerHTML = `<p>${data.analysis}</p>`;
  }

  if (btnDashboard) {
    btnDashboard.addEventListener('click', () => {
      btnDashboard.textContent = "AI 모니터링 크롤링 중...";
      btnDashboard.disabled = true;

      // Reset bar chart temporarily
      const bars = document.querySelectorAll('.chart-bar-fill');
      bars.forEach(bar => bar.style.height = '0%');

      setTimeout(() => {
        renderChart(selectDashboard.value);
        btnDashboard.textContent = "최신 가격 트래킹 분석";
        btnDashboard.disabled = false;
      }, 800);
    });
  }

  // Initial dashboard load
  if (selectDashboard) {
    renderChart(selectDashboard.value);
  }

  // --------------------------------------------------------------------------
  // 6. LAB MODULE 3: AI MARKETING SLOGAN GENERATOR SIMULATOR
  // --------------------------------------------------------------------------
  const btnCopy = document.getElementById('btn-generate-copy');
  const copyCategory = document.getElementById('copy-category');
  const copyMood = document.getElementById('copy-mood');
  const copyDisplay = document.getElementById('copy-output-content-display');

  const copyDatabase = {
    fashion: {
      luxury: {
        primary: "시간이 흘러도 변치 않는 깊이, 오직 당신만을 위해 흐르는 완벽한 선율.",
        sub: "가장 클래식한 디자인으로 차분한 우아함을 입으세요. (이혜연 CM 단독 35% 특가)"
      },
      trendy: {
        primary: "스치는 시선마저 머물도록, 오늘 당신을 가장 빛내줄 트렌드 실루엣.",
        sub: "스타일리시한 가을 코트 하나로 감각적인 무드를 연출하세요. (MD 단독 한정 수량)"
      },
      emotional: {
        primary: "찬 바람이 불어올 때, 따스함으로 포근하게 감싸 안아줄 단 하나의 위로.",
        sub: "피부에 닿는 촉감마저 부드러운 가을의 정취를 안겨 드립니다."
      }
    },
    living: {
      luxury: {
        primary: "품격이 스며든 집, 머무는 모든 이에게 깊은 영감을 전하는 미학적 거실.",
        sub: "최상급 친환경 세라믹으로 격이 다른 인테리어를 완성합니다. (리미티드 수입전)"
      },
      trendy: {
        primary: "지루한 방안을 예술로 바꾸다. 믹스매치 감성 모듈 라이프.",
        sub: "요즘 가장 주목받는 인플루언서 룸 투어 인테리어 특가 기획전."
      },
      emotional: {
        primary: "지치고 바쁜 하루 끝, 사랑하는 이와 마주 앉아 나누는 세상에서 가장 아늑한 온기.",
        sub: "일상이 머무는 따뜻한 식탁에서 잊지 못할 저녁 식사를 나눕니다."
      }
    },
    beauty: {
      luxury: {
        primary: "속부터 밀도 있게 차오르는 어린 광채, 깊이가 다른 프리미엄 피부 영양의 기적.",
        sub: "저자극 비건 레시피로 흐르는 결을 단단하게 다져 드립니다."
      },
      trendy: {
        primary: "복잡한 단계는 생략해. 수분만 꽉 채우는 하이퍼 스킵 비건 수분 케어.",
        sub: "바쁜 아침에도 물을 머금은 듯 투명한 수분 광을 유지하세요."
      },
      emotional: {
        primary: "피부가 스스로 숨을 쉬도록, 자연이 보낸 순수함 그대로 스며드는 맑은 수분.",
        sub: "외부 자극에 지친 하루, 마일드한 자연 추출물로 피부에게 휴식을 주세요."
      }
    }
  };

  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      btnCopy.textContent = "AI 카피 조합하는 중...";
      btnCopy.disabled = true;

      // Smooth fade out effect
      copyDisplay.style.opacity = 0;

      setTimeout(() => {
        const cat = copyCategory.value;
        const mood = copyMood.value;
        
        let dbCat = 'fashion'; // fallback
        if (cat.includes('식탁')) dbCat = 'living';
        else if (cat.includes('크림')) dbCat = 'beauty';

        let dbMood = 'luxury';
        if (mood.includes('MZ')) dbMood = 'trendy';
        else if (mood.includes('마음')) dbMood = 'emotional';

        const data = copyDatabase[dbCat][dbMood];

        copyDisplay.innerHTML = `
          <p class="copy-primary-slogan">"${data.primary}"</p>
          <p class="copy-secondary-sub">${data.sub}</p>
        `;

        copyDisplay.style.opacity = 1;
        btnCopy.textContent = "AI 슬로건 즉시 작문";
        btnCopy.disabled = false;
      }, 700);
    });
  }

  // --------------------------------------------------------------------------
  // 7. PORTFOLIO CONTACT FORM SUBMISSION
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('portfolio-contact-form');
  const btnSubmit = document.getElementById('btn-submit-form');
  const successOverlay = document.getElementById('form-success-message');
  const btnCloseSuccess = document.getElementById('btn-close-success');

  if (contactForm && btnSubmit && successOverlay) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      btnSubmit.textContent = "메시지 보내는 중...";
      btnSubmit.disabled = true;

      // Simulate sending emails via AI CRM module
      setTimeout(() => {
        // Show success modal
        successOverlay.classList.remove('hidden');
        setTimeout(() => {
          successOverlay.classList.add('active');
        }, 50);

        btnSubmit.textContent = "메시지 전송하기";
        btnSubmit.disabled = false;
        contactForm.reset();
      }, 1200);
    });
  }

  if (btnCloseSuccess && successOverlay) {
    btnCloseSuccess.addEventListener('click', () => {
      successOverlay.classList.remove('active');
      setTimeout(() => {
        successOverlay.classList.add('hidden');
      }, 500);
    });
  }

});
