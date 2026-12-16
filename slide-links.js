/* 교사 장에 맞는 기존 개념 그림, 실제 엑셀 파일, 응용 수업을 연결한다. */
(() => {
  const deck=document.currentScript.dataset.deck;
  const site='https://hongyul67-cpu.github.io/';
  const excel=site+'comhwal2-excel/';
  const theory=site+'comhwal2/';
  const concepts=[
    [/Windows 기본|윈도우 기본|바탕 화면|바로 가기 키/,'comp.win'],
    [/파일과 폴더|파일 관리|탐색기|휴지통/,'comp.file'],
    [/Windows 시스템 관리|시스템 관리|제어판|레지스트리/,'comp.winsys'],
    [/자료 표현|자료의 단위|진법|문자 코드|컴퓨터 시스템/,'comp.sys'],
    [/기억장치|하드웨어|주변 장치|CPU/,'comp.hw'],
    [/소프트웨어|프로그래밍|번역기/,'comp.sw'],
    [/인공지능|사물인터넷|클라우드|빅데이터/,'comp.ai'],
    [/인터넷|네트워크|데이터 통신|프로토콜/,'comp.net'],
    [/멀티미디어|그래픽|동영상|소리 데이터/,'comp.multi'],
    [/정보 윤리|보안|암호화|악성코드/,'comp.security'],
    [/데이터 입력|엑셀 기본|셀 다루기/,'excel.basic'],
    [/셀 서식|조건부 서식|표시 형식/,'excel.format'],
    [/셀 참조|수식의 기본|수식과 참조/,'excel.formula'],
    [/함수|조건 집계|문자열/,'excel.func'],
    [/정렬|필터|유효성 검사/,'excel.data'],
    [/분석|차트|피벗|목표값|시나리오/,'excel.analysis'],
    [/출력|매크로|인쇄/,'excel.print']
  ];
  const books=[
    [/\b(IF|AND|OR|NOT)\b|중첩 IF/i,'fx/g2-fx-01-logic.xlsx','논리 함수 실습'],
    [/\b(SUMIF|COUNTIF|AVERAGEIF)\b|조건.*집계/i,'fx/g2-fx-03-cond.xlsx','조건 집계 함수 실습'],
    [/통계|평균|순위|LARGE|SMALL|RANK|COUNT\b/i,'fx/g2-fx-02-stat.xlsx','통계 함수 실습'],
    [/ROUND|INT\b|MOD\b|절댓값|반올림/i,'fx/g2-fx-04-math.xlsx','수학·반올림 함수 실습'],
    [/문자열|LEFT|MID|RIGHT|LEN|텍스트 함수/i,'fx/g2-fx-05-text.xlsx','문자열 함수 실습'],
    [/VLOOKUP|HLOOKUP|LOOKUP|찾기.*함수|참조 함수/i,'fx/g2-fx-06-lookup.xlsx','찾기·참조 함수 실습'],
    [/DSUM|DAVERAGE|데이터베이스 함수|DB 함수/i,'fx/g2-fx-07-db.xlsx','데이터베이스 함수 실습'],
    [/DATE|TODAY|날짜.*함수|시간.*함수/i,'fx/g2-fx-08-date.xlsx','날짜 함수 실습'],
    [/고급 필터|조건부 서식|표시 형식|유효성 검사|기본작업/i,'g2-02-basic-inventory.xlsx','자재 기본작업 엑셀 파일'],
    [/피벗|부분합|시나리오|목표값|분석작업/,'g2-03-analysis-maintenance.xlsx','설비 점검 데이터 분석'],
    [/매크로|인쇄|기타작업/,'g2-04-chart-macro.xlsx','차트·매크로 실습'],
    [/차트/,'chart-check.xlsx','차트 점검 엑셀 파일'],
    [/셀 참조|수식과 참조|상대 참조|절대 참조/,'excel-theory-basics.xlsx','셀 참조 연습 파일']
  ];
  function setup(){
    for(const s of window.LESSON||[]){
      const topic=[s.t,s.u].join(' '),fig=String(s.fig||'').match(/^(comp|excel)\/([a-z]+)#/);
      const match=concepts.find(([re])=>re.test(s.t))||concepts.find(([re])=>re.test(s.u));
      const unit=fig?fig[1]+'.'+fig[2]:s.k27?(/Windows/.test(s.t)?'comp.winsys':/ICT/.test(s.t)?'comp.net':'comp.ai'):match?.[1];
      const items=[];
      if(unit)items.push({label:'응용 · 단원 개념 카드와 연습',url:theory+'?unit='+unit});
      const b=(!unit?.startsWith('comp.'))&&books.find(([re])=>re.test(s.t));
      if(b)items.push({label:'응용 · '+b[2],url:excel+'files/'+b[1]});
      if(/(상대|절대|혼합|셀) 참조|수식의 기본과 참조/.test(s.t))items.push({label:'응용 · 실제로 수식 복사하기',url:theory+'sheet-basic.html#refs'});
      if(/차트/.test(s.t)&&!s.t.includes('조직도'))items.push({label:'응용 · 표와 차트를 나란히 점검하기',url:excel+'chart-check.html#worksheet'});
      if(!items.length) {
        if(deck==='cbt')items.push({label:'필기 모의시험 입구',url:site+'comhwal2-cbt/'});
        else if(deck==='practice'||s.u?.includes('2과목'))items.push({label:'실기 연습 파일 골라 보기',url:excel+'excel-files.html'});
      }
      if(items.length)s.materials=items;
    }
    const hasLink=new URLSearchParams(location.search);
    if(hasLink.has('bp-sheet')||hasLink.has('bp-slide')){
      const start=()=>{
        const candidates=deck==='cbt'?[document.querySelector('[data-ch="slides"]')]:[document.getElementById('openBoard')];
        const entry=candidates.find(el=>el&&!el.disabled&&el.getClientRects().length&&typeof el.onclick==='function');
        if(!entry)return false;
        entry.click();
        return true;
      };
      if(!start()){
        const ready=new MutationObserver(()=>{if(start())ready.disconnect();});
        ready.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style']});
        window.addEventListener('pagehide',()=>ready.disconnect(),{once:true});
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});
  else setup();
})();