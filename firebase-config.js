// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성"에 나오는 firebaseConfig 값을 아래에 붙여 넣으세요.
// databaseURL 은 Realtime Database를 만든 뒤에 나오는 주소예요 (예: https://프로젝트이름-default-rtdb.asia-southeast1.firebasedatabase.app).
// 값을 넣지 않고 null 그대로 두면, 로그인·친구 대전 없이 이 기기에만 저장되는 혼자 하기 모드로 돌아가요.
window.FIREBASE_CONFIG = null;
/* 예시
window.FIREBASE_CONFIG = {
  apiKey: "AIza....",
  authDomain: "my-element-wars.firebaseapp.com",
  databaseURL: "https://my-element-wars-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "my-element-wars",
  storageBucket: "my-element-wars.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
*/
