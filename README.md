# 뮌헨 한인 사업자를 위한 AX 발표

조승현의 20분 한국어 발표 초안입니다. 1~8장 설명에 14분, 9장 현장 의견과 질문에 6분을 씁니다.

## 로컬에서 열기

저장소 루트에서 다음 명령을 실행한 뒤 [슬라이드](http://127.0.0.1:8765/munich-ax/)와 [발표자 노트](http://127.0.0.1:8765/munich-ax/_hidden/notes/)를 엽니다. 로컬 전용 `preview.py`가 없는 체크아웃에서는 `python3 -m http.server 8765 --bind 127.0.0.1 --directory site`로 열 수 있습니다.

```sh
python3 preview.py
```

HTML·CSS·JavaScript 또는 이미지 파일을 저장하면 해당 미리보기가 자동으로 새로고침됩니다. 발표 모드에서는 현재 장과 표시 단계를 유지합니다. 자동 새로고침은 `preview.py`로 여는 로컬 미리보기에만 적용됩니다.

- 발표 화면에서 좌클릭하면 다음 장면으로, 우클릭하면 이전 장면으로 이동합니다. 본문과 여백에서 동작하며 출처 링크와 화면 탐색 버튼도 그대로 사용할 수 있습니다.
- 방향키 또는 PageDown/PageUp으로 다음·이전 장면을 진행합니다. Home/End로 처음·끝에 이동합니다.
- 좁은 세로 화면에서는 스크롤로 전체 내용을 읽을 수 있습니다. 화면을 회전한 뒤 발표 모드를 바꾸려면 새로고침합니다.
- 슬라이드 문구는 `site/munich-ax/index.html`, 공개 발표자 노트는 `site/munich-ax/_hidden/notes/index.html`에서 편집합니다. `presenter/index.html`은 로컬 전용 별도 사본입니다.

## 사용한 템플릿

[rajgoel/reveal.js-demos의 진입 파일](https://github.com/rajgoel/reveal.js-demos/blob/0fa890910e10f62848bb9cad40444b98f1278c2f/index.html)에 쓰인 `.reveal > .slides > section` 구조와 선형 탐색을 적용했습니다. 같은 Reveal.js 4.6.0 코어와 라이선스를 `assets/reveal/`에 포함했습니다. 한국어 본문과 행사 진행에 맞춰 밝은 테마, 16:9 화면, 단계별 표시를 구성했습니다. 빌드 없이 실행되며 발표 중 필요한 파일은 모두 로컬에 있습니다.

## QR 교체와 GitHub Pages

현재 마지막 장은 제공된 WhatsApp 이미지를 `site/munich-ax/assets/examples/whatsapp.jpg`에서 표시합니다. 교체하려면 같은 파일을 바꾸거나 마지막 장의 이미지 경로를 수정하세요. 행사 전에 휴대폰으로 스캔해 수신 대상을 확인합니다.

GitHub Actions는 발표 화면과 발표자 노트를 Pages에 배포합니다. [발표자 노트](https://workdosa.github.io/munich-ax/_hidden/notes/)는 공개 URL이며, 주소를 아는 사람은 누구나 열 수 있습니다. 공개 저장소에도 노트 내용이 포함됩니다. 로컬 전용 `presenter/`와 원본 Markdown은 배포하지 않습니다.
