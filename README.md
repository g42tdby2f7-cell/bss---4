# 원소 대전쟁 (ELEMENT WARS)

원소 118종과 분자로 싸우는 디펜스 게임 웹사이트입니다. EDITH의 BSS Universe 앱 목록에 바로가기가 있고, 이 링크만 따로 공유할 수도 있습니다.

- 🌐 사이트: https://g42tdby2f7-cell.github.io/bss---4/ (GitHub Pages를 켜야 열림 · 아래 1번)
- 예전 용도(BSS EXAM PDF 저장고 4)는 이 게임으로 바뀌었습니다. 새 PDF 저장고가 필요하면 bss---5를 만드세요.

## 파일
| 파일 | 하는 일 |
|---|---|
| index.html | 게임 전체 |
| firebase-config.js | 내 Firebase 프로젝트 정보 (채워야 계정·대전이 켜짐) |
| firestore.rules | 계정 저장 데이터 보안 규칙 |
| database.rules.json | 친구 대전용 실시간 DB 보안 규칙 |
| firebase.json | Firebase Hosting으로 올릴 때만 씀 |

## 1. 링크로 공유되게 켜기 (GitHub Pages)
무료 GitHub에서는 **공개 저장소**만 Pages를 쓸 수 있어요.
1. 이 저장소 Settings → General → 맨 아래 Danger Zone → **Change visibility → Public**
2. Settings → **Pages** → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
3. 1~2분 뒤 https://g42tdby2f7-cell.github.io/bss---4/ 가 열리면 성공

## 2. 계정·친구 대전 켜기 (Firebase, 무료)
아이디 중복만 피하면 누구나 가입하고, 폰·태블릿 어디서든 같은 아이디로 이어서 할 수 있어요.
1. https://console.firebase.google.com → **프로젝트 추가**
2. **Authentication → 시작하기 → 이메일/비밀번호 → 사용 설정**
3. **Firestore Database → 만들기**(서울 `asia-northeast3`) → 규칙 탭에 `firestore.rules` 붙여 넣고 게시
4. **Realtime Database → 만들기**(잠금 모드) → 규칙 탭에 `database.rules.json` 붙여 넣고 게시
5. **프로젝트 설정 → 내 앱 → 웹(</>) 추가** → 나온 `firebaseConfig`를 `firebase-config.js`에 붙여 넣기 (`databaseURL`도 꼭)
6. **Authentication → 설정 → 승인된 도메인**에 `g42tdby2f7-cell.github.io` 추가
7. 이 저장소에 `firebase-config.js`를 저장(커밋)하면 끝

설정 전에는 로그인 없이 그 기기에만 저장되는 혼자 하기 모드로 열려요.
아이디는 내부적으로 `아이디@elementwars.app` 가짜 이메일로 저장돼서 비밀번호 찾기는 안 돼요(콘솔에서 계정 삭제 후 다시 가입).
