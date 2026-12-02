import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import styles from "../../product.module.css";
import legal from "../../legal.module.css";

export const metadata: Metadata = {
  title: "ZKProofport 개인정보처리방침",
  description: "ZKProofport 앱, 증명 포털, 중계 서버, 에이전트 증명 API와 웹사이트가 처리하는 개인정보와 처리 방법을 안내합니다.",
  alternates: { canonical: "https://zkproofport.com/privacy/ko" },
};

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return <div className={legal.tableWrap}><table><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>;
}

export default function Privacy() {
  return (
    <div className={styles.site}>
      <a href="#main" className={styles.skipLink}>본문 바로가기</a><Header />
      <main id="main" className={legal.legal} lang="ko">
        <h1>개인정보처리방침</h1>
        <p className={legal.meta}>시행일 2026년 12월 2일</p>
        <nav className={legal.langs} aria-label="약관"><Link href="/privacy/ko" aria-current="page">개인정보처리방침</Link><Link href="/terms/ko">이용약관</Link><Link href="/privacy" hrefLang="en" lang="en">English</Link></nav>

        <p>주식회사 마세랩스(이하 &quot;회사&quot;)는 ZKProofport 모바일 앱, 웹 증명 포털(zkproofport.com/portal), 증명 중계 서버, 에이전트용 증명 API와 웹사이트(zkproofport.com)(이하 &quot;서비스&quot;)를 운영하면서 「개인정보 보호법」 등 관련 법령을 지키고, 이용자의 개인정보를 다음과 같이 처리합니다.</p>

        <section className={legal.summary} aria-labelledby="summary">
          <h2 id="summary">요약</h2>
          <ul>
            <li>영지식 증명은 <strong>이용자의 기기(휴대폰 또는 브라우저)에서</strong> 만들어집니다. 증명에 쓰인 원래 정보(지갑 서명, 신원 토큰, 인증 데이터)는 회사 서버로 보내지 않습니다.</li>
            <li>회사는 회원 계정을 만들지 않으며, 이용자의 지갑 주소나 증명 이력을 서버에 영구 보관하지 않습니다.</li>
            <li>서비스로 전달되는 것은 <strong>필요한 조건만 담은 증명</strong>(예: &quot;KYC를 마친 지갑&quot;, &quot;특정 회사 도메인의 이메일 보유&quot;)입니다.</li>
            <li>회사는 이용자의 개인정보를 판매하거나 광고에 쓰지 않습니다.</li>
          </ul>
        </section>

        <nav aria-label="목차"><ol className={legal.toc}>
          <li><a href="#purpose">처리 목적</a></li><li><a href="#items">처리 항목과 방법</a></li><li><a href="#retention">보유 기간과 파기</a></li><li><a href="#provision">제3자 제공과 증명 전달</a></li><li><a href="#entrust">처리 위탁</a></li><li><a href="#overseas">국외 이전</a></li><li><a href="#rights">이용자의 권리</a></li><li><a href="#security">안전성 확보 조치</a></li><li><a href="#cookies">쿠키</a></li><li><a href="#children">만 14세 미만 아동</a></li><li><a href="#officer">개인정보 보호책임자</a></li><li><a href="#remedy">권익침해 구제</a></li><li><a href="#changes">처리방침의 변경</a></li>
        </ol></nav>

        <h2 id="purpose">제1조 개인정보의 처리 목적</h2>
        <ol>
          <li><strong>증명 생성과 전달:</strong> 이용자가 승인한 증명 요청에 따라 영지식 증명을 만들고 요청한 서비스에 전달하기 위해</li>
          <li><strong>부정 이용 방지:</strong> 변조되지 않은 앱이 실제 기기에서 증명을 만들었는지 확인하기 위해</li>
          <li><strong>에이전트 증명 API 제공:</strong> API 이용자가 보낸 요청에 따라 서버에서 증명을 만들고, 이용 요금을 확인하기 위해</li>
          <li><strong>서비스 운영:</strong> 장애 대응, 보안 점검, 이용 통계, 문의 처리를 위해</li>
        </ol>

        <h2 id="items">제2조 처리하는 개인정보의 항목과 처리 방법</h2>

        <h3>1. 지갑 연결과 공개 블록체인 조회</h3>
        <Rows rows={[
          ["항목", "지갑 주소, 지갑 서명"],
          ["처리 방법", <>지갑은 WalletConnect(Reown AppKit) 또는 브라우저 지갑으로 연결하며, 개인키는 이용자의 지갑 앱 밖으로 나오지 않습니다. 증명에 필요한 인증 기록(예: Coinbase 인증, GIWA Dojang)을 찾기 위해 앱과 포털이 <strong>지갑 주소로 공개 블록체인을 조회</strong>합니다. 이때 지갑 주소와 접속 IP가 조회 대상 서비스(블록체인 공개 노드, 인증 기록 조회 서비스)에 전달됩니다.</>],
          ["보관", "지갑 주소와 증명 이력은 이용자의 기기에만 저장합니다. 회사 서버에는 저장하지 않습니다."],
        ]} />

        <h3>2. 업무 이메일 도메인 증명(선택)</h3>
        <Rows rows={[
          ["항목", "Google 또는 Microsoft 계정 로그인으로 받은 신원 토큰(이메일 주소 포함)"],
          ["처리 방법", <>이용자가 이 기능을 선택하면 Google 또는 Microsoft 로그인 화면에서 직접 로그인합니다. 받은 신원 토큰은 <strong>이용자의 기기 안에서만</strong> 증명의 비공개 입력값으로 쓰이고, 서비스에는 이메일 도메인(예: company.com)만 공개됩니다. 토큰과 이메일 주소는 회사 서버로 보내지 않습니다.</>],
        ]} />

        <h3>3. 증명 요청과 결과 전달(중계 서버)</h3>
        <Rows rows={[
          ["항목", "증명 요청 정보(증명 종류, 요청 조건, 결과를 받을 주소), 요청한 쪽의 IP 주소, 증명 결과(증명값, 공개 입력값, 서비스별 중복 방지값)"],
          ["처리 방법", "요청 서비스가 만든 증명 요청을 앱으로 전달하고, 이용자가 승인한 증명을 요청 서비스로 돌려줍니다. 요청 정보와 요청한 쪽의 IP 주소는 10분, 증명 결과는 5분 동안만 보관한 뒤 자동으로 지웁니다. 같은 요청이 중복 처리되지 않도록 요청별 처리 결과 표시(개인정보 없음)를 7일 보관합니다."],
        ]} />

        <h3>4. 기기 무결성 확인</h3>
        <Rows rows={[
          ["항목", "앱 무결성 확인 결과(iOS App Attest, Android 키 증명 및 Play Integrity 결과), 기기에서 만든 확인용 키 정보"],
          ["처리 방법", "증명이 변조되지 않은 앱과 실제 기기에서 만들어졌는지 확인하는 데만 씁니다. Android 일부 기기에서는 Google이 발급한 무결성 확인 결과를 중계 서버가 해독해 앱에 그대로 돌려주며, 그 결과를 저장하지 않습니다."],
        ]} />

        <h3>5. 서비스 이용 통계와 접속 기록</h3>
        <Rows rows={[
          ["항목", "날짜별 증명 종류·결과 건수, 요청을 보낸 웹사이트 주소, 요청 범위 이름, 접속 국가, 서버 접속 기록(접속 일시, 일부를 가린 IP 주소)"],
          ["처리 방법", "서비스 안정성 확인과 운영 통계에 씁니다. 통계에는 IP 주소, 지갑 주소, 요청 번호, 중복 방지값을 남기지 않습니다. 로그의 IP 주소와 긴 식별값은 일부를 가려서 기록합니다."],
        ]} />

        <h3>6. 에이전트 증명 API(개발자와 AI 에이전트용)</h3>
        <Rows rows={[
          ["항목", "API 이용자가 보낸 증명 입력값, 증명 결과, 결제 지갑 주소와 결제 거래 정보, 자연어 요청 내용(대화형 기능을 쓰는 경우)"],
          ["처리 방법", <>모바일 앱과 별개인 서비스로, API 이용자가 보낸 입력값으로 서버에서 증명을 만듭니다. 증명 결과와 작업 기록은 24시간, 같은 요청을 다시 계산하지 않기 위한 결과 캐시는 1시간 보관합니다. 대화형 기능을 쓰면 요청 문장이 AI 모델 제공자에게 전달될 수 있습니다(제5조).</>],
        ]} />

        <h3>7. 웹사이트 방문</h3>
        <Rows rows={[
          ["항목", "쿠키 식별자, 방문 페이지와 일시, 브라우저·기기 종류, 접속 국가"],
          ["처리 방법", "방문 통계 도구(Google Analytics)로 자동 수집합니다. 제9조에서 거부 방법을 안내합니다."],
        ]} />

        <h3>8. 문의</h3>
        <Rows rows={[["항목", "이메일 주소, 이름(적은 경우), 문의 내용"], ["처리 방법", "이메일 문의에 답하고 처리 경과를 기록하는 데 씁니다."]]} />
        <p className={legal.note}>회사는 주민등록번호 등 고유식별정보를 수집하지 않습니다. 앱은 방문 통계, 광고 추적, 오류 수집 도구를 쓰지 않습니다.</p>

        <h2 id="retention">제3조 보유 기간과 파기</h2>
        <div className={legal.tableWrap}><table>
          <thead><tr><th>정보</th><th>보유 기간</th></tr></thead>
          <tbody>
            <tr><td>기기에 저장한 지갑 주소, 증명 이력, 설정</td><td>이용자가 앱에서 지우거나 앱을 삭제할 때까지(회사 서버에는 보관하지 않음)</td></tr>
            <tr><td>증명 요청 정보와 요청한 쪽의 IP 주소</td><td>10분</td></tr>
            <tr><td>증명 결과(중계 서버)</td><td>5분</td></tr>
            <tr><td>요청별 처리 결과 표시</td><td>7일</td></tr>
            <tr><td>이용 통계(개인을 알아볼 수 없는 날짜별 집계)</td><td>400일</td></tr>
            <tr><td>서버 접속 기록</td><td>30일</td></tr>
            <tr><td>에이전트 API 증명 결과와 작업 기록 / 결과 캐시</td><td>24시간 / 1시간</td></tr>
            <tr><td>에이전트 API 결제 기록</td><td>「전자상거래 등에서의 소비자보호에 관한 법률」 등 관련 법령이 정한 기간</td></tr>
            <tr><td>웹사이트 방문 기록</td><td>Google Analytics 데이터 보관 기간 설정에 따름</td></tr>
            <tr><td>문의 기록</td><td>처리 완료 후 1년</td></tr>
          </tbody>
        </table></div>
        <p>보유 기간이 끝나거나 목적을 달성한 정보는 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 지우고, 종이 문서는 분쇄하거나 소각합니다.</p>

        <h2 id="provision">제4조 제3자 제공과 증명 전달</h2>
        <ol>
          <li>회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 특별한 규정이 있거나 수사기관이 법령이 정한 절차에 따라 요구하는 경우는 예외로 합니다.</li>
          <li>이용자가 승인한 증명은 이용자의 요청에 따라 그 증명을 요청한 서비스로 전달됩니다. 전달되는 것은 증명값, 공개 입력값과 서비스별 중복 방지값이며, 증명에 쓰인 원래 정보는 전달되지 않습니다. 요청 서비스가 증명을 받은 뒤 처리하는 방법은 그 서비스의 개인정보처리방침을 따릅니다.</li>
          <li>요청 서비스가 증명을 블록체인의 스마트 컨트랙트에서 검증하는 경우, 증명과 서비스별 중복 방지값이 블록체인에 기록될 수 있습니다. <strong>블록체인 기록은 누구나 볼 수 있고 회사를 포함한 누구도 지우거나 고칠 수 없습니다.</strong> 이 기록에는 증명에 쓰인 원래 정보가 들어가지 않습니다.</li>
        </ol>

        <h2 id="entrust">제5조 개인정보 처리의 위탁</h2>
        <p>회사는 원활한 서비스를 위해 다음과 같이 개인정보 처리 업무를 위탁합니다. 위탁 계약 시 위탁 업무 외 처리 금지, 안전성 확보, 재위탁 제한, 손해배상 책임 등을 정하고 수탁자를 감독합니다.</p>
        <div className={legal.tableWrap}><table>
          <thead><tr><th>수탁자</th><th>위탁 업무</th></tr></thead>
          <tbody>
            <tr><td>Google LLC (Google Cloud)</td><td>중계 서버, 에이전트 증명 API 운영과 접속 기록 보관</td></tr>
            <tr><td>Google LLC, OpenAI, L.L.C.</td><td>에이전트 증명 API의 대화형 기능에서 요청 문장 해석</td></tr>
            <tr><td>Amazon Web Services, Inc. (서울 리전)</td><td>웹사이트(zkproofport.com) 호스팅과 접속 기록 처리</td></tr>
          </tbody>
        </table></div>
        <p className={legal.note}>지갑 연결(WalletConnect), 업무 이메일 로그인(Google, Microsoft), 기기 무결성 확인(Apple, Google)은 이용자가 그 회사의 서비스를 직접 이용하는 것으로, 각 회사의 개인정보처리방침이 적용됩니다.</p>

        <h2 id="overseas">제6조 개인정보의 국외 이전</h2>
        <p>서비스 운영을 위해 다음과 같이 개인정보가 국외로 이전됩니다. 이전을 원하지 않으면 해당 기능을 쓰지 않거나(웹사이트는 쿠키 거부) 회사에 처리정지를 요구할 수 있으며, 이 경우 해당 기능을 이용할 수 없습니다.</p>
        <div className={legal.tableWrap}><table>
          <thead><tr><th>이전받는 자</th><th>이전 국가</th><th>이전 항목</th><th>목적과 보유 기간</th></tr></thead>
          <tbody>
            <tr><td>Google LLC (Google Cloud)</td><td>미국</td><td>제2조 3호·5호·6호의 정보</td><td>서버 운영 / 제3조의 기간</td></tr>
            <tr><td>Google LLC, OpenAI, L.L.C.</td><td>미국</td><td>대화형 기능의 요청 문장</td><td>요청 해석 / 각 회사 정책</td></tr>
            <tr><td>Google LLC (Google Analytics)</td><td>미국 등</td><td>제2조 7호의 정보</td><td>웹사이트 방문 통계 / 제3조의 기간</td></tr>
          </tbody>
        </table></div>
        <p className={legal.note}>이전 시기와 방법: 서비스를 이용할 때 네트워크로 전송합니다. 개인정보 문의: Google <a href="https://support.google.com/policies/contact/general_privacy_form" rel="noopener">개인정보 문의 양식</a>, OpenAI privacy@openai.com</p>

        <h2 id="rights">제7조 이용자의 권리와 행사 방법</h2>
        <ol>
          <li>이용자는 언제든지 개인정보 열람, 정정·삭제, 처리정지, 동의 철회를 요구할 수 있습니다.</li>
          <li>기기에 저장된 증명 이력은 앱의 <strong>더보기</strong> 화면에서 지우거나 내보낼 수 있고, 앱을 삭제하면 기기의 모든 정보가 지워집니다. 회사는 계정을 만들지 않으므로 서버에 지울 계정이 없습니다.</li>
          <li>그 밖의 권리 행사는 제11조의 연락처로 요청하면 지체 없이 처리합니다. 대리인을 통해서도 요청할 수 있으며, 이 경우 위임장을 제출해야 합니다.</li>
          <li>제4조 3항의 블록체인 기록은 기술적으로 삭제할 수 없습니다.</li>
        </ol>

        <h2 id="security">제8조 안전성 확보 조치</h2>
        <ul>
          <li><strong>모으지 않는 설계:</strong> 증명은 이용자의 기기에서 만들고, 원래 정보는 서버로 보내지 않습니다.</li>
          <li><strong>짧은 보관:</strong> 중계 서버는 데이터베이스 없이 자동으로 만료되는 저장소만 씁니다.</li>
          <li><strong>암호화:</strong> 모든 통신은 TLS로 암호화합니다.</li>
          <li><strong>접근 통제:</strong> 서버 비밀 키는 전용 비밀 관리 서비스에 보관하고 운영자 접근을 최소한으로 제한합니다.</li>
          <li><strong>기록 최소화:</strong> 로그에는 IP 주소와 식별값을 가려서 남기고, 증명 내용은 남기지 않습니다.</li>
          <li><strong>내부 관리:</strong> 개인정보 취급자를 최소화하고 정기적으로 교육합니다.</li>
        </ul>

        <h2 id="cookies">제9조 자동 수집 장치(쿠키)의 설치·운영과 거부</h2>
        <ol>
          <li>웹사이트(zkproofport.com)는 방문 통계를 위해 쿠키를 사용합니다. 모바일 앱은 쿠키나 방문 통계 도구를 쓰지 않습니다.</li>
          <li>이용자는 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다. 예: Chrome은 설정 → 개인정보 보호 및 보안 → 서드 파티 쿠키, Safari는 설정 → 개인정보 보호 → 모든 쿠키 차단. 쿠키를 거부해도 웹사이트 이용에는 지장이 없습니다.</li>
        </ol>

        <h2 id="children">제10조 만 14세 미만 아동</h2>
        <p>서비스는 만 14세 이상을 대상으로 하며, 만 14세 미만 아동의 개인정보를 알면서 처리하지 않습니다. 만 14세 미만 아동의 정보가 처리된 것을 알게 되면 지체 없이 삭제합니다.</p>

        <h2 id="officer">제11조 개인정보 보호책임자</h2>
        <Rows rows={[["개인정보 보호책임자", "현수영(대표이사)"], ["연락처", <a key="m" href="mailto:support@masselabs.com">support@masselabs.com</a>]]} />
        <p>개인정보 열람 청구, 문의, 불만 처리와 피해 구제는 위 연락처로 요청할 수 있으며, 회사는 지체 없이 답변하고 처리합니다.</p>

        <h2 id="remedy">제12조 권익침해 구제 방법</h2>
        <ul>
          <li>개인정보침해신고센터(한국인터넷진흥원): 국번 없이 118, <a href="https://privacy.kisa.or.kr" rel="noopener">privacy.kisa.or.kr</a></li>
          <li>개인정보분쟁조정위원회: 1833-6972, <a href="https://www.kopico.go.kr" rel="noopener">www.kopico.go.kr</a></li>
          <li>대검찰청: 국번 없이 1301, <a href="https://www.spo.go.kr" rel="noopener">www.spo.go.kr</a></li>
          <li>경찰청: 국번 없이 182, <a href="https://ecrm.police.go.kr" rel="noopener">ecrm.police.go.kr</a></li>
        </ul>

        <h2 id="changes">제13조 처리방침의 변경</h2>
        <p>이 처리방침은 2026년 12월 2일부터 적용됩니다. 내용이 바뀌면 시행 7일 전(이용자에게 불리한 변경은 30일 전)부터 웹사이트에 알립니다.</p>
      </main>
    </div>
  );
}
