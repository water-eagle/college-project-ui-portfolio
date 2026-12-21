# 장을수 포트폴리오

신구대학교 컴퓨터소프트웨어과 3학년 장을수의 한국어 개발자 포트폴리오입니다.

배포 주소: [https://water-eagle.github.io/college-project-ui-portfolio/](https://water-eagle.github.io/college-project-ui-portfolio/)

## 로컬 실행

```bash
npm install
npm run dev
```

프로덕션 빌드:

```bash
npm run build
npm run preview:pages
```

빌드 결과는 `http://127.0.0.1:4173/college-project-ui-portfolio/` 에서 GitHub Pages와 같은 경로로 확인할 수 있습니다.

## GitHub Pages 배포

`main` 브랜치에 push되면 `.github/workflows/deploy.yml`이 사이트를 빌드하고 GitHub Pages에 배포합니다.

저장소 Settings → Pages에서 Source를 **GitHub Actions**로 설정해야 합니다.

Vite `base`는 `/college-project-ui-portfolio/` 로 고정되어 있어 프로젝트 페이지 경로에서 CSS, JS, 이미지 에셋이 로드됩니다.
