# my life

100년 달력, 목표, 일기, 가계부, 책장을 한곳에 적는 웹앱입니다.
아이폰 홈 화면에 추가하면 앱처럼 열리고, 인터넷이 없어도 쓸 수 있습니다.

## 올리기 (GitHub Pages)

1. GitHub에서 `my-life`라는 **공개(Public)** 저장소를 만듭니다. README는 추가하지 않습니다.
2. 이 폴더에서 아래 명령을 실행합니다.

   ```bash
   git init
   git add .
   git commit -m "my life"
   git branch -M main
   git remote add origin https://github.com/내아이디/my-life.git
   git push -u origin main
   ```

3. 저장소의 **Settings > Pages**에서 Source를 **Deploy from a branch**로, Branch를 **main**과 **/(root)**로 고르고 저장합니다.
4. 1~2분 뒤 `https://내아이디.github.io/my-life/` 주소가 열립니다.

## 아이폰에 넣기

1. **Safari**로 위 주소를 엽니다.
2. 공유 버튼을 누르고 **홈 화면에 추가**를 고릅니다.
3. 인터넷이 되는 상태에서 홈 화면 아이콘으로 한 번 엽니다. 그다음부터는 비행기 모드에서도 열립니다.

Safari와 홈 화면 앱은 기록을 따로 저장합니다. 기록은 홈 화면 아이콘으로 연 앱에서 시작하세요.

## 안드로이드에 넣기

1. **Chrome**으로 같은 주소를 엽니다.
2. 오른쪽 위 메뉴에서 **홈 화면에 추가**를 누르고 **설치**를 고릅니다.

## 자동 백업

- 하루에 한 번, 앱을 처음 열 때 기록을 앱 안에 보관합니다. 최근 7번까지 남고 설정에서 되돌릴 수 있습니다.
- 앱을 지우면 앱 안의 백업도 사라집니다. 그래서 하루에 한 번 백업 파일을 저장할지 물어봅니다. 설정에서 매주로 바꾸거나 끌 수 있습니다.

## 기록 옮기기

- 백업: 화면 제목 > 설정 > 백업 저장
- 복원: 첫 화면의 "백업 파일이 있어요" 또는 설정 > 백업 불러오기

백업 파일에는 일기와 가계부가 그대로 들어 있습니다. **이 저장소에 올리지 마세요.**
카카오 키는 백업에 들어가지 않으므로 새 기기에서 다시 넣어야 합니다.

## 고치기

`index.html`을 고쳐서 push하면 됩니다. 앱을 한두 번 다시 열면 새 버전이 나옵니다.
앱이 연결할 수 있는 주소는 `index.html` 위쪽의 `Content-Security-Policy`에 정해 두었습니다. 다른 API를 쓰려면 `connect-src`에 주소를 추가하세요.
폰트나 아이콘을 바꿨다면 `sw.js`의 `my-life-v1`을 `v2`로 올려야 새 파일을 받습니다.

## 폰트

Pretendard와 Gowun Batang은 SIL Open Font License를 따릅니다. 전문은 `fonts` 폴더에 있습니다.
