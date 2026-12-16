# HAN SEUNGYEON PHOTOGRAPHY — 완전 재현 마스터 프롬프트 & 전체 파일 원본

이 파일은 현재 구현된 **한승연(HAN SEUNGYEON) 사진작가 포트폴리오 웹사이트**를 디자인·애니메이션·관리자 기능·이메일 발송·배포 설정까지 **100% 동일하게 재현**할 수 있도록 정리한 통합 출력본입니다.

- **Part 1**은 AI 빌더(AI Studio 등)에 그대로 붙여넣어 동일하게 생성하게 만드는 **완전 재현 마스터 프롬프트**입니다.
- **Part 2**는 오차 없이 완전히 똑같은 결과물을 얻기 위한 **프로젝트 전체 파일 원본 코드**입니다.

---

## Part 1. 완전 재현 마스터 프롬프트 (그대로 복사하여 사용)

```text
사진작가 한승연(HAN SEUNGYEON)의 개인 사진 포트폴리오 웹사이트를 풀스택(React + TypeScript + Vite + Tailwind CSS v4 + Express)으로 제작해 주세요.

[1. 절대 준수 원칙]
1) AI 기능 완전 배제: 이미지 생성, 자동 색보정, 필터, 피부 보정, 챗봇, AI 어시스턴트 등 어떠한 AI 기능도 포함하지 마세요.
2) 원본 무손실 전시: 업로드한 사진은 AI 보정이나 CSS 필터, 임의 크롭(object-cover 등) 없이 원본 비율(w-full h-auto)과 화질 그대로 전시하세요. 업로드 전 빈 슬롯은 정제된 박물관 도록 스타일 임시 프레임(Archival Plate)으로 표시하세요.
3) 허위 정보 생성 금지: 등록되지 않은 학력, 전시 이력, 전화번호, 인스타그램 계정을 임의로 지어내지 마세요.
4) 가짜 성공 메시지 금지: 이메일 발송 API 키가 서버에 연결되지 않았을 때 전송 성공처럼 속이지 말고, 503 상태와 함께 비활성 안내를 띄우세요.

[2. 브랜드 & 비주얼 디자인 시스템 (Classical Romance & Fine Art Photography)]
- 브랜드명: HAN SEUNGYEON PHOTOGRAPHY
- 컨셉: 유럽 고전 박물관 도록 + 럭셔리 패션 매거진 에디토리얼 레이아웃
- 컬러 팔레트:
  - Main Canvas (Cloud Dancer): #F0EEE9
  - Secondary Surface (Ivory Beige): #E4DACB
  - Dividers & Accents (Vintage Gold): #B5A38D
  - Secondary Text (Warm Taupe): #817568
  - Primary Text (Dark Brown): #302B27
  - Lightbox Backdrop: #1B1815/96
- 타이포그래피 (Google Fonts):
  - Display & Poetic Italic: "Cormorant Garamond"
  - UI Menu & Tracked Uppercase Labels: "Montserrat"
  - Korean Body & Bio: "Noto Serif KR"
- SEO & Meta: index.html에 한국어 description, OpenGraph, Twitter Card, Schema.org Person JSON-LD 포함.

[3. 레이아웃 및 페이지 구성]
- 상단 Sticky Header (높이 74px, 반투명 블러):
  - 좌측: HAN SEUNGYEON / PHOTOGRAPHY 워드마크
  - 중앙: HOME, WORKS, ABOUT, CONTACT (호버 시 #B5A38D 밑줄 슬라이드 애니메이션)
  - 우측: ADMIN / STUDIO 잠금 아이콘 버튼 (로그인 모달 트리거) + 모바일 드로어 메뉴
- 하단 Footer: 저작권(© 2026 HAN SEUNGYEON. All Rights Reserved.) 및 Email / Instagram 링크
- 페이지 1 (HOME):
  - 좌측 타이포그래피(THE ART OF SEEING / Beyond the Frame. / 시적 부제 / VIEW MY WORKS 버튼) + 우측 순수 대표 사진(사진 위 텍스트 오버레이 없음)
  - 하단 Selected Works 에디토리얼 스프레드 (7:5 비대칭 페어 + 오프셋 센터피스)
- 페이지 2 (WORKS - The Gallery):
  - 카테고리 탭 필터(All Works, Conceptual Fine Art Photography, Classical Portrait Photography, Fashion Photography)
  - 좌우 교차 에디토리얼 시리즈 카드 + 클릭 시 상세 전시 페이지 이동
- 페이지 3 (Project Detail):
  - 전시 헤더(번호·분류·연도, Curatorial Note) -> 대표 Plate 01 -> 원본 가로/세로 비율에 따른 매거진 스프레드 배치 -> Previous/All Works/Next 네비게이션
  - 사진 클릭 시 다크 전체화면 Lightbox 모달(좌우 화살표 키보드/버튼 탐색, 줌 인/아웃, 드래그 팬, ESC 닫기)
- 페이지 4 (ABOUT - Behind the Lens.):
  - 작가 프로필 사진 + 소개 문구(2문단)
  - 8개 이력/역량 섹션 2열 그리드: 학력(Education), 촬영 경험(Photography Experience), 전시 이력(Exhibitions), 카메라 및 조명 활용 능력(Camera & Lighting), 사진 보정 및 리터칭(Retouching & Color), 영상 촬영 및 편집(Cinematography & Editing), 그래픽 디자인(Graphic Design), 프로젝트 기획 및 연출(Creative Direction)
- 페이지 5 (CONTACT):
  - 좌측 직접 연락처(Email 기본값: apsddus4181@gmail.com, Instagram, Contact, Location: Seoul, South Korea)
  - 우측 문의 폼(Resend API 연결 여부에 따라 활성/안내 배너 분기)
- 페이지 6 (ADMIN - Archive Curation):
  - 비밀번호 로그인 모달 (기본 비밀번호: 0731, 환경변수 ADMIN_PASSWORD로 변경 가능)
  - 프로젝트 생성/수정/삭제, 다중 사진 드래그&드롭/선택 업로드, 카드 드래그 및 화살표 순서 변경, 사진 메타데이터(제목/캡션/Alt) 수정, 프로젝트 대표 사진 및 홈 대표 사진 지정, About/연락처 편집, 상단 저장 상태/이메일 연결 상태 표시

[4. 디졸브 화면 전환 애니메이션 (끊김 없는 GPU 기반 구현)]
- 라우트 전환 시 window.location.hash 직접 대입으로 인한 hashchange 즉시 덮어쓰기를 피하기 위해 window.history.pushState(null, '', targetHash)를 사용하고, Web Animations API(element.animate)로 2단계 디졸브를 구현하세요:
  - Fade-out: opacity 1->0, translate3d(0,0,0)->translate3d(0,-6px,0), 320ms, cubic-bezier(0.4, 0, 0.2, 1), fill: 'forwards'
  - 상태 전환 및 스크롤 최상단 이동 후 requestAnimationFrame에서 Fade-in: opacity 0->1, translate3d(0,10px,0)->translate3d(0,0,0), 580ms, cubic-bezier(0.16, 1, 0.3, 1)
  - 중요: fadeIn 시작 직후 이전 fadeOut.cancel()을 호출해 잔여 opacity:0 잠금을 해제하고 transitionTokenRef로 연타 경합을 방지하세요.
- WORKS 페이지 카테고리 탭 전환도 동일한 Web Animations API 2단계 디졸브(240ms fade-out -> 480ms fade-in + fadeOut.cancel())를 적용하세요.
- Reveal 컴포넌트(IntersectionObserver)와 Lightbox 전환도 부드러운 GPU 컴포지팅 애니메이션을 적용하세요.

[5. 백엔드(server.ts) & 로컬 fallback & 배포 설정]
- Express 서버(포트 3000): dev에서는 Vite middlewareMode, prod에서는 dist 정적 서빙.
- 데이터 영속성: /data/portfolio.json 및 /data/uploads/에 원본 바이너리 이미지 그대로 저장 (최대 50MB).
- 관리자 인증: HMAC-SHA256 서명 24시간 Bearer 토큰 (/api/admin/login, /api/admin/verify).
- 이메일 발송 (/api/contact): process.env.RESEND_API_KEY와 수신자(CONTACT_TO_EMAIL 또는 portfolio.contact.email, 기본 apsddus4181@gmail.com)로 Resend REST API(https://api.resend.com/emails) 호출. 401/403 등 Resend 오류 JSON을 파싱하여 구체적인 한국어 안내 반환.
- 정적 호스팅 호환 (portfolioService.ts): /api/* 응답의 content-type이 application/json이 아니거나 실패하면 자동으로 브라우저 IndexedDB(han_seungyeon_portfolio_db) 로컬 미리보기 모드로 전환.
- Netlify 정적 빌드 호환:
  - package.json: "esbuild": "^0.28.0", "engines": { "node": ">=22.0.0" }
  - .nvmrc: 22
  - netlify.toml: command = "npm run build", publish = "dist", NODE_VERSION = "22", NPM_FLAGS = "--include=dev", /* -> /index.html 200 리다이렉트
  - vite.config.ts: import.meta.url 기반 경로 처리 및 chunkSizeWarningLimit: 1000
```

---

## Part 2. 전체 프로젝트 파일 원본

아래 파일들을 동일한 경로에 생성한 뒤 `npm install` → `npm run build` / `npm run dev`로 실행하면 100% 동일한 사이트가 구동됩니다.

### 1. `/metadata.json`
```json
{
  "name": "HAN SEUNGYEON PHOTOGRAPHY",
  "description": "Classical Romance & Fine Art Photography Portfolio of Han Seungyeon — Conceptual Fine Art, Classical Portrait, and Fashion Photography.",
  "requestFramePermissions": [],
  "majorCapabilities": []
}
```

### 2. `/package.json`
```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "engines": {
    "node": ">=22.0.0"
  },
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build",
    "start": "node server.ts",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.3.3",
    "@vitejs/plugin-react": "^6.1.1",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0",
    "express": "^4.21.2",
    "dotenv": "^17.2.3"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.28.0",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.21.0",
    "typescript": "^7.0.2",
    "@types/express": "^4.17.21"
  }
}
```

### 3. `/.env.example`
```env
# APP_URL: The URL where this applet is hosted.
APP_URL="MY_APP_URL"

# ADMIN_PASSWORD: Optional override for Studio Admin login (defaults to 0731).
ADMIN_PASSWORD="0731"

# EMAIL DELIVERY (Optional - required only to enable live Contact form sending)
# Option 1: Resend API
RESEND_API_KEY=""
CONTACT_FROM_EMAIL=""
CONTACT_TO_EMAIL="apsddus4181@gmail.com"
```

### 4. `/.nvmrc`
```text
22
```

### 5. `/netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"
  NPM_FLAGS = "--include=dev"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 6. `/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "types": ["vite/client"],
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "exclude": ["dist"]
}
```

### 7. `/vite.config.ts`
```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {defineConfig} from 'vite';

const currentDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(currentDir, 'dist');
          const srcAssets = path.resolve(currentDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(currentDir, '.'),
      },
    },
    build: {
      chunkSizeWarningLimit: 1000,
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
```

### 8. `/index.html`
```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>HAN SEUNGYEON PHOTOGRAPHY — Classical Romance & Fine Art Portfolio</title>
    <meta
      name="description"
      content="사진작가 한승연(HAN SEUNGYEON)의 개인 사진 포트폴리오. 고전적 낭만주의와 순수 예술, 클래식 인물 화보 및 패션 사진 작품을 감상하세요."
    />
    <meta property="og:title" content="HAN SEUNGYEON PHOTOGRAPHY — Classical Romance & Fine Art" />
    <meta
      property="og:description"
      content="Beyond the Frame. 고전 회화의 미감과 현대적 시선이 담긴 사진작가 한승연의 아카이브 전시 공간."
    />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="HAN SEUNGYEON PHOTOGRAPHY" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="HAN SEUNGYEON PHOTOGRAPHY" />
    <meta
      name="twitter:description"
      content="Classical Romance & Fine Art Photography Portfolio of Han Seungyeon."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Montserrat:wght@300;400;500&family=Noto+Serif+KR:wght@300;400;500;600&display=swap"
      rel="stylesheet"
    />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Han Seungyeon",
        "alternateName": "한승연",
        "jobTitle": "Photographer & Visual Creator",
        "description": "Classical Romance & Fine Art Photography Portfolio of Han Seungyeon",
        "knowsAbout": [
          "Fine Art Photography",
          "Classical Portrait Photography",
          "Fashion Photography",
          "Creative Direction"
        ]
      }
    </script>
  </head>
  <body class="bg-[#F0EEE9] text-[#302B27] antialiased selection:bg-[#E4DACB] selection:text-[#302B27]">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### 9. `/server.ts`
```ts
import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { INITIAL_PORTFOLIO_DATA } from './src/data/initialPortfolio.ts';
import type { PortfolioData } from './src/types/portfolio.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const SECRET_FILE = path.join(DATA_DIR, '.session_secret');

const ALLOWED_MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
  'image/gif': '.gif',
  'image/tiff': '.tiff',
};

function ensureStorageDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function getSessionSecret(): string {
  ensureStorageDirs();
  if (fs.existsSync(SECRET_FILE)) {
    const existing = fs.readFileSync(SECRET_FILE, 'utf8').trim();
    if (existing.length >= 32) {
      return existing;
    }
  }
  const secret = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(SECRET_FILE, secret, 'utf8');
  return secret;
}

const SESSION_SECRET = getSessionSecret();

function readPortfolio(): PortfolioData {
  ensureStorageDirs();
  if (!fs.existsSync(PORTFOLIO_FILE)) {
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(INITIAL_PORTFOLIO_DATA, null, 2), 'utf8');
    return INITIAL_PORTFOLIO_DATA;
  }
  try {
    const raw = fs.readFileSync(PORTFOLIO_FILE, 'utf8');
    const parsed = JSON.parse(raw) as PortfolioData;
    if (!parsed || !Array.isArray(parsed.projects)) {
      return INITIAL_PORTFOLIO_DATA;
    }
    return parsed;
  } catch {
    return INITIAL_PORTFOLIO_DATA;
  }
}

function writePortfolio(data: PortfolioData): PortfolioData {
  ensureStorageDirs();
  const payload: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  const tempPath = `${PORTFOLIO_FILE}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(payload, null, 2), 'utf8');
  fs.renameSync(tempPath, PORTFOLIO_FILE);
  return payload;
}

function getAdminPassword(): string {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  return configured && configured.length > 0 ? configured : '0731';
}

function safeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function createAuthToken(): string {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24;
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = `${expiresAt}.${nonce}`;
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyAuthToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [expiresStr, nonce, sig] = parts;
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${expiresStr}.${nonce}`)
    .digest('hex');
  return safeCompareStrings(sig, expectedSig);
}

function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
  if (!verifyAuthToken(token)) {
    res.status(401).json({ error: '관리자 인증이 필요합니다.' });
    return;
  }
  next();
}

function getEmailConfigStatus(portfolio: PortfolioData): {
  configured: boolean;
  providerLabel: string;
  recipientEmail: string;
} {
  const apiKey = process.env.RESEND_API_KEY?.trim() || '';
  const targetEmail =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    portfolio.contact.email.trim() ||
    'apsddus4181@gmail.com';
  const configured = Boolean(apiKey && targetEmail);
  return {
    configured,
    providerLabel: configured ? 'Resend Email Service' : '미연결',
    recipientEmail: targetEmail,
  };
}

async function startServer(): Promise<void> {
  ensureStorageDirs();
  const app = express();

  app.use(express.json({ limit: '10mb' }));

  app.get('/api/status', (_req, res) => {
    const portfolio = readPortfolio();
    const emailStatus = getEmailConfigStatus(portfolio);
    res.json({
      storageMode: 'server',
      storageLabel: '서버 저장소 연결됨 (원본 사진 및 변경 사항 저장)',
      emailConfigured: emailStatus.configured,
      emailProviderLabel: emailStatus.providerLabel,
      emailRecipient: emailStatus.recipientEmail,
    });
  });

  app.get('/api/portfolio', (_req, res) => {
    const data = readPortfolio();
    res.json(data);
  });

  app.post('/api/admin/login', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!safeCompareStrings(password, getAdminPassword())) {
      res.status(401).json({ ok: false, error: '비밀번호가 일치하지 않습니다.' });
      return;
    }
    const token = createAuthToken();
    res.json({ ok: true, token });
  });

  app.get('/api/admin/verify', requireAdmin, (_req, res) => {
    res.json({ ok: true });
  });

  app.put('/api/portfolio', requireAdmin, (req, res) => {
    const body = req.body as PortfolioData;
    if (!body || !Array.isArray(body.projects) || !body.about || !body.contact) {
      res.status(400).json({ error: '유효하지 않은 포트폴리오 데이터 형식입니다.' });
      return;
    }
    const saved = writePortfolio(body);
    res.json(saved);
  });

  app.post(
    '/api/upload',
    requireAdmin,
    express.raw({ type: '*/*', limit: '50mb' }),
    (req, res) => {
      const mimeType = String(req.headers['x-file-type'] || req.headers['content-type'] || '')
        .split(';')[0]
        .trim()
        .toLowerCase();
      const ext = ALLOWED_MIME_EXTENSIONS[mimeType];
      if (!ext) {
        res.status(400).json({
          error: '지원되지 않는 이미지 형식입니다. (JPG, PNG, WEBP, AVIF, TIFF, GIF만 가능)',
        });
        return;
      }

      const buffer = req.body;
      if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
        res.status(400).json({ error: '업로드할 파일 데이터가 비어 있습니다.' });
        return;
      }

      const fileId = crypto.randomUUID();
      const filename = `${fileId}${ext}`;
      const destination = path.join(UPLOADS_DIR, filename);
      fs.writeFileSync(destination, buffer);

      res.json({
        url: `/api/uploads/${filename}`,
        filename,
      });
    }
  );

  app.get('/api/uploads/:filename', (req, res) => {
    const safeName = path.basename(req.params.filename);
    const filePath = path.join(UPLOADS_DIR, safeName);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: 'Image not found' });
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(filePath);
  });

  app.delete('/api/uploads/:filename', requireAdmin, (req, res) => {
    const safeName = path.basename(req.params.filename);
    const filePath = path.join(UPLOADS_DIR, safeName);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req, res) => {
    const portfolio = readPortfolio();
    const emailStatus = getEmailConfigStatus(portfolio);
    if (!emailStatus.configured) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          '이메일 발송 서비스가 아직 연결되지 않아 문의를 전송할 수 없습니다. 아래 연락처로 직접 문의해 주세요.',
      });
      return;
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!name || !email || !subject || !message) {
      res.status(400).json({ ok: false, error: '모든 필수 항목을 입력해 주세요.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ ok: false, error: '올바른 이메일 주소를 입력해 주세요.' });
      return;
    }

    try {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Inquiry <onboarding@resend.dev>';
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY?.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [emailStatus.recipientEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${subject}`,
          text: `문의자: ${name}\n이메일: ${email}\n제목: ${subject}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errBody = await resendRes.text();
        console.error('Resend API error:', resendRes.status, errBody);
        let parsedMsg = '';
        try {
          const parsed = JSON.parse(errBody) as { message?: string };
          parsedMsg = parsed.message || '';
        } catch {
          parsedMsg = errBody;
        }

        let userError = '이메일 서비스 전송 중 오류가 발생했습니다.';
        if (resendRes.status === 401 || /api key/i.test(parsedMsg)) {
          userError =
            '등록된 RESEND_API_KEY가 유효하지 않습니다. Secrets 설정에서 키 값을 다시 확인해 주세요.';
        } else if (
          resendRes.status === 403 &&
          /testing emails|own email|verify a domain/i.test(parsedMsg)
        ) {
          userError = `Resend 무료 테스트 발신(onboarding@resend.dev)은 Resend 가입 계정 이메일로만 발송할 수 있습니다. (${emailStatus.recipientEmail}로 받으려면 해당 주소로 Resend 계정을 생성하거나, Resend에서 도메인 인증 후 CONTACT_FROM_EMAIL을 설정해 주세요.)`;
        } else if (parsedMsg) {
          userError = `이메일 전송 오류 (${resendRes.status}): ${parsedMsg}`;
        }

        res.status(502).json({
          ok: false,
          error: userError,
        });
        return;
      }

      res.json({ ok: true, message: '문의 메시지가 정상적으로 전송되었습니다.' });
    } catch (error) {
      console.error('Contact send failed:', error);
      res.status(500).json({
        ok: false,
        error: '네트워크 오류로 인해 문의를 전송하지 못했습니다.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
```

### 10. `/src/main.tsx`
```tsx
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
```

### 11. `/src/index.css`
```css
@import "tailwindcss";

@theme {
  --color-cloud-dancer: #F0EEE9;
  --color-ivory-beige: #E4DACB;
  --color-vintage-gold: #B5A38D;
  --color-warm-taupe: #817568;
  --color-dark-brown: #302B27;

  --font-display: "Cormorant Garamond", "Noto Serif KR", Georgia, serif;
  --font-sans-en: "Montserrat", "Noto Serif KR", sans-serif;
  --font-serif-kr: "Noto Serif KR", "Cormorant Garamond", Georgia, serif;
}

@layer base {
  html {
    scroll-behavior: smooth;
    background-color: #F0EEE9;
    color: #302B27;
  }

  body {
    font-family: "Montserrat", "Noto Serif KR", sans-serif;
    background-color: #F0EEE9;
    color: #302B27;
    overflow-x: hidden;
  }

  :focus-visible {
    outline: 1.5px solid #B5A38D;
    outline-offset: 3px;
  }
}

.font-display {
  font-family: "Cormorant Garamond", "Noto Serif KR", Georgia, serif;
}

.font-sans-en {
  font-family: "Montserrat", "Noto Serif KR", sans-serif;
}

.font-serif-kr {
  font-family: "Noto Serif KR", "Cormorant Garamond", Georgia, serif;
}

@keyframes lightboxDissolve {
  from {
    opacity: 0;
    transform: scale(0.985) translate3d(0, 0, 0);
  }
  to {
    opacity: 1;
    transform: scale(1) translate3d(0, 0, 0);
  }
}

@keyframes overlayFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes tabPanelFade {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.scene-container {
  will-change: opacity, transform;
}

.scene-fading-out {
  opacity: 0;
  transform: translate3d(0, -6px, 0);
  transition: opacity 280ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 280ms cubic-bezier(0.4, 0, 0.2, 1);
}

.scene-pre-enter {
  opacity: 0;
  transform: translate3d(0, 12px, 0);
  transition: none;
}

.scene-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition: opacity 620ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 620ms cubic-bezier(0.16, 1, 0.3, 1);
}

.lightbox-backdrop-enter {
  animation: overlayFadeIn 320ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.lightbox-image-enter {
  animation: lightboxDissolve 480ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  will-change: opacity, transform;
}

.tab-panel-enter {
  animation: tabPanelFade 460ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  will-change: opacity, transform;
}

.reveal-block {
  opacity: 0;
  transform: translate3d(0, 14px, 0);
  transition: opacity 750ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 750ms cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}

.reveal-block.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  .reveal-block {
    transform: none !important;
  }
}
```

### 12. `/src/types/portfolio.ts`
```ts
export interface PhotoItem {
  id: string;
  url: string;
  filename?: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  year?: string;
  selectedForHome?: boolean;
  uploadedAt: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  year: string;
  category: string;
  description: string;
  coverPhotoId: string | null;
  photos: PhotoItem[];
}

export interface ProfileSection {
  id: string;
  titleKo: string;
  titleEn: string;
  items: string[];
}

export interface AboutData {
  portraitPhoto: PhotoItem | null;
  statementParagraphs: string[];
  sections: ProfileSection[];
}

export interface ContactData {
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  phone: string;
  location: string;
}

export interface PortfolioData {
  heroPhoto: PhotoItem | null;
  projects: ProjectItem[];
  about: AboutData;
  contact: ContactData;
  updatedAt: string;
}

export interface StorageStatus {
  storageMode: 'server' | 'local';
  storageLabel: string;
  emailConfigured: boolean;
  emailProviderLabel: string;
  emailRecipient?: string;
}
```

### 13. `/src/data/initialPortfolio.ts`
```ts
import type { PortfolioData } from '../types/portfolio';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  heroPhoto: null,
  projects: [
    {
      id: 'pygmalion',
      number: '01',
      title: 'Pygmalion',
      year: '2026',
      category: 'Conceptual Fine Art Photography',
      description:
        '그리스 로마 신화 속 피그말리온을 모티브로 사랑과 이상, 허상과 현실의 경계를 표현한 사진 작업.',
      coverPhotoId: null,
      photos: [],
    },
    {
      id: 'romantic-reverie',
      number: '02',
      title: 'Romantic Reverie',
      year: '2026',
      category: 'Classical Portrait Photography',
      description:
        '서양식 드레스와 부드러운 빛을 활용하여 고전적이고 낭만적인 인물의 아름다움을 표현한 사진 작업.',
      coverPhotoId: null,
      photos: [],
    },
    {
      id: 'timeless-elegance',
      number: '03',
      title: 'Timeless Elegance',
      year: '2026',
      category: 'Fashion Photography',
      description:
        '의상의 실루엣과 질감, 인물의 우아함을 중심으로 시대를 초월한 아름다움을 표현한 사진 작업.',
      coverPhotoId: null,
      photos: [],
    },
  ],
  about: {
    portraitPhoto: null,
    statementParagraphs: [
      '인물과 의상, 빛이 만들어 내는 아름다움을 기록합니다. 고전적인 미감과 현대적인 시선을 바탕으로 한 장의 사진 속에 하나의 이야기를 담아냅니다.',
      '사진과 영상, 조명, 촬영 기법을 바탕으로 다양한 시각적 표현을 탐구하며, 기획부터 촬영과 후반 작업까지 하나의 완성된 이미지를 만들어갑니다.',
    ],
    sections: [
      {
        id: 'education',
        titleKo: '학력',
        titleEn: 'Education',
        items: [],
      },
      {
        id: 'experience',
        titleKo: '촬영 경험',
        titleEn: 'Photography Experience',
        items: [],
      },
      {
        id: 'exhibitions',
        titleKo: '전시 이력',
        titleEn: 'Exhibitions',
        items: [],
      },
      {
        id: 'camera-lighting',
        titleKo: '카메라 및 조명 활용 능력',
        titleEn: 'Camera & Lighting',
        items: [
          '자연광 및 지속광·스트로브 조명을 활용한 고전 회화풍 명암 연출',
          '인물 화보 및 콘셉트 촬영을 위한 렌즈 화각 선택과 구도 설계',
        ],
      },
      {
        id: 'retouching',
        titleKo: '사진 보정 및 리터칭',
        titleEn: 'Retouching & Color',
        items: [
          '인물의 고유한 질감과 의상 디테일을 보존하는 섬세한 톤·컬러 그레이딩',
          '시리즈 전체의 일관된 분위기 구축을 위한 아카이브 후반 작업',
        ],
      },
      {
        id: 'video',
        titleKo: '영상 촬영 및 편집',
        titleEn: 'Cinematography & Editing',
        items: [
          '정적인 스틸 이미지의 호흡을 확장하는 무드 필름 촬영 및 컷 편집',
        ],
      },
      {
        id: 'graphic-design',
        titleKo: '그래픽 디자인',
        titleEn: 'Graphic Design',
        items: [
          '사진 도록, 전시 아카이브 및 에디토리얼 타이포그래피 레이아웃 디자인',
        ],
      },
      {
        id: 'direction',
        titleKo: '프로젝트 기획 및 연출',
        titleEn: 'Creative Direction',
        items: [
          '스토리텔링 콘셉트 도출부터 의상·소품 스타일링, 로케이션 및 현장 연출 총괄',
        ],
      },
    ],
  },
  contact: {
    email: 'apsddus4181@gmail.com',
    instagramHandle: '',
    instagramUrl: '',
    phone: '',
    location: 'Seoul, South Korea',
  },
  updatedAt: '2026-12-16T00:00:00.000Z',
};
```

### 14. `/src/services/portfolioService.ts`
```ts
import { INITIAL_PORTFOLIO_DATA } from '../data/initialPortfolio';
import type { PhotoItem, PortfolioData, StorageStatus } from '../types/portfolio';

const DB_NAME = 'han_seungyeon_portfolio_db';
const STORE_NAME = 'portfolio_store';
const DATA_KEY = 'portfolio_v1';
const TOKEN_STORAGE_KEY = 'hsy_admin_token';

function openLocalDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readLocalPortfolio(): Promise<PortfolioData> {
  try {
    const db = await openLocalDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(DATA_KEY);
      req.onsuccess = () => {
        if (req.result) {
          resolve(req.result as PortfolioData);
        } else {
          resolve(INITIAL_PORTFOLIO_DATA);
        }
      };
      req.onerror = () => resolve(INITIAL_PORTFOLIO_DATA);
    });
  } catch {
    return INITIAL_PORTFOLIO_DATA;
  }
}

async function writeLocalPortfolio(data: PortfolioData): Promise<PortfolioData> {
  const payload: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  const db = await openLocalDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(payload, DATA_KEY);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
  return payload;
}

export function getSavedAdminToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveAdminToken(token: string | null): void {
  try {
    if (token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage restriction
  }
}

export async function fetchStatus(): Promise<StorageStatus> {
  try {
    const res = await fetch('/api/status');
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Status API unavailable');
    }
    return (await res.json()) as StorageStatus;
  } catch {
    return {
      storageMode: 'local',
      storageLabel: '로컬 미리보기 상태 (서버 미연결 · 브라우저 임시 저장)',
      emailConfigured: false,
      emailProviderLabel: '미연결',
    };
  }
}

export async function fetchPortfolio(): Promise<{
  data: PortfolioData;
  serverConnected: boolean;
}> {
  try {
    const res = await fetch('/api/portfolio');
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Portfolio API unavailable');
    }
    const data = (await res.json()) as PortfolioData;
    return { data, serverConnected: true };
  } catch {
    const localData = await readLocalPortfolio();
    return { data: localData, serverConnected: false };
  }
}

export async function verifyAdminSession(
  token: string | null,
  serverConnected: boolean
): Promise<boolean> {
  if (!token) return false;
  if (!serverConnected) {
    return token === 'local-preview-session';
  }
  try {
    const res = await fetch('/api/admin/verify', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function loginAdmin(
  password: string,
  serverConnected: boolean
): Promise<{ ok: boolean; token?: string; error?: string }> {
  if (!serverConnected) {
    if (password.trim() === '0731') {
      return { ok: true, token: 'local-preview-session' };
    }
    return { ok: false, error: '비밀번호가 일치하지 않습니다.' };
  }

  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const payload = (await res.json()) as { ok?: boolean; token?: string; error?: string };
    if (!res.ok || !payload.ok || !payload.token) {
      return { ok: false, error: payload.error || '비밀번호가 일치하지 않습니다.' };
    }
    return { ok: true, token: payload.token };
  } catch {
    return { ok: false, error: '서버 인증 요청에 실패했습니다.' };
  }
}

export async function savePortfolio(
  data: PortfolioData,
  token: string | null,
  serverConnected: boolean
): Promise<PortfolioData> {
  if (!serverConnected) {
    return writeLocalPortfolio(data);
  }
  const res = await fetch('/api/portfolio', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token ?? ''}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || '변경 사항 저장에 실패했습니다.');
  }
  return (await res.json()) as PortfolioData;
}

function readNaturalDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth || 1200;
      const height = img.naturalHeight || 1600;
      URL.revokeObjectURL(objectUrl);
      resolve({ width, height });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ width: 1200, height: 1600 });
    };
    img.src = objectUrl;
  });
}

function fileToOriginalDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function uploadOriginalPhoto(
  file: File,
  token: string | null,
  serverConnected: boolean
): Promise<PhotoItem> {
  const { width, height } = await readNaturalDimensions(file);
  const cleanBaseName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  if (!serverConnected) {
    const dataUrl = await fileToOriginalDataUrl(file);
    return {
      id,
      url: dataUrl,
      title: cleanBaseName || 'Untitled',
      caption: '',
      alt: cleanBaseName || 'Han Seungyeon photograph',
      width,
      height,
      uploadedAt: new Date().toISOString(),
    };
  }

  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': file.type || 'application/octet-stream',
      'x-file-type': file.type || 'application/octet-stream',
      'x-file-name': encodeURIComponent(file.name),
      Authorization: `Bearer ${token ?? ''}`,
    },
    body: file,
  });

  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || '사진 업로드에 실패했습니다.');
  }

  const uploaded = (await res.json()) as { url: string; filename: string };
  return {
    id,
    url: uploaded.url,
    filename: uploaded.filename,
    title: cleanBaseName || 'Untitled',
    caption: '',
    alt: cleanBaseName || 'Han Seungyeon photograph',
    width,
    height,
    uploadedAt: new Date().toISOString(),
  };
}

export async function deleteUploadedFile(
  filename: string | undefined,
  token: string | null,
  serverConnected: boolean
): Promise<void> {
  if (!filename || !serverConnected || !token) return;
  try {
    await fetch(`/api/uploads/${encodeURIComponent(filename)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // Non-fatal cleanup
  }
}

export async function sendContactInquiry(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      message?: string;
      error?: string;
    };
    return {
      ok: Boolean(res.ok && data.ok),
      message: data.message,
      error: data.error,
    };
  } catch {
    return {
      ok: false,
      error: '네트워크 오류로 인해 서버와 연결하지 못했습니다.',
    };
  }
}
```

### 15. `/src/App.tsx`
```tsx
import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminLoginModal } from './components/AdminLoginModal';
import { Footer } from './components/Footer';
import { Header, type AppRoute } from './components/Header';
import { INITIAL_PORTFOLIO_DATA } from './data/initialPortfolio';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { WorksPage } from './pages/WorksPage';
import {
  fetchPortfolio,
  fetchStatus,
  getSavedAdminToken,
  loginAdmin,
  saveAdminToken,
  verifyAdminSession,
} from './services/portfolioService';
import type { PortfolioData, StorageStatus } from './types/portfolio';

function parseRouteFromHash(): AppRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'home') return { page: 'home' };
  if (hash === 'works') return { page: 'works' };
  if (hash === 'about') return { page: 'about' };
  if (hash === 'contact') return { page: 'contact' };
  if (hash === 'admin') return { page: 'admin' };
  if (hash.startsWith('works/')) {
    const projectId = decodeURIComponent(hash.slice('works/'.length));
    if (projectId) return { page: 'project', projectId };
  }
  return { page: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/home';
    case 'works':
      return '#/works';
    case 'project':
      return `#/works/${encodeURIComponent(route.projectId)}`;
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'admin':
      return '#/admin';
  }
}

function getRouteKey(route: AppRoute): string {
  return route.page === 'project' ? `project:${route.projectId}` : route.page;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromHash());
  const [portfolio, setPortfolio] = useState<PortfolioData>(INITIAL_PORTFOLIO_DATA);
  const [status, setStatus] = useState<StorageStatus>({
    storageMode: 'server',
    storageLabel: '연결 확인 중...',
    emailConfigured: false,
    emailProviderLabel: '미연결',
    emailRecipient: 'apsddus4181@gmail.com',
  });
  const [serverConnected, setServerConnected] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [adminToken, setAdminToken] = useState<string | null>(() => getSavedAdminToken());
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const activeAnimationRef = useRef<Animation | null>(null);
  const transitionTokenRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      activeAnimationRef.current?.cancel();
    };
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      const [portfolioResult, statusResult] = await Promise.all([
        fetchPortfolio(),
        fetchStatus(),
      ]);
      if (!active) return;

      setPortfolio(portfolioResult.data);
      setServerConnected(portfolioResult.serverConnected);
      setStatus(statusResult);

      const savedToken = getSavedAdminToken();
      if (savedToken) {
        const valid = await verifyAdminSession(savedToken, portfolioResult.serverConnected);
        if (!active) return;
        if (valid) {
          setAdminToken(savedToken);
          setIsAdminAuthenticated(true);
        } else {
          saveAdminToken(null);
          setAdminToken(null);
          setIsAdminAuthenticated(false);
        }
      }
      setLoading(false);
    }
    void init();
    return () => {
      active = false;
    };
  }, []);

  const performDissolveTransition = useCallback((nextRoute: AppRoute, updateUrl: boolean) => {
    const token = ++transitionTokenRef.current;
    const el = stageRef.current;

    if (updateUrl) {
      const targetHash = routeToHash(nextRoute);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }

    if (!el || typeof el.animate !== 'function') {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    activeAnimationRef.current?.cancel();

    const fadeOut = el.animate(
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        { opacity: 0, transform: 'translate3d(0, -6px, 0)' },
      ],
      {
        duration: 320,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards',
      }
    );
    activeAnimationRef.current = fadeOut;

    fadeOut.onfinish = () => {
      if (transitionTokenRef.current !== token) return;
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });

      requestAnimationFrame(() => {
        if (transitionTokenRef.current !== token || !stageRef.current) {
          fadeOut.cancel();
          return;
        }
        const fadeIn = stageRef.current.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 10px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          {
            duration: 580,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }
        );
        fadeOut.cancel();
        activeAnimationRef.current = fadeIn;
      });
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteFromHash();
      performDissolveTransition(next, false);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [performDissolveTransition]);

  const navigate = useCallback(
    (nextRoute: AppRoute) => {
      if (getRouteKey(nextRoute) === getRouteKey(route)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      performDissolveTransition(nextRoute, true);
    },
    [route, performDissolveTransition]
  );

  const handleLoginSubmit = async (password: string) => {
    const result = await loginAdmin(password, serverConnected);
    if (result.ok && result.token) {
      saveAdminToken(result.token);
      setAdminToken(result.token);
      setIsAdminAuthenticated(true);
      setLoginModalOpen(false);
      navigate({ page: 'admin' });
      return { ok: true };
    }
    return { ok: false, error: result.error };
  };

  const handleLogout = () => {
    saveAdminToken(null);
    setAdminToken(null);
    setIsAdminAuthenticated(false);
    navigate({ page: 'home' });
  };

  const resolveRoute = (target: AppRoute): AppRoute =>
    target.page === 'admin' && !isAdminAuthenticated ? { page: 'home' } : target;

  const renderScene = (sceneRoute: AppRoute) => {
    switch (sceneRoute.page) {
      case 'home':
        return <HomePage portfolio={portfolio} onNavigate={navigate} />;
      case 'works':
        return <WorksPage projects={portfolio.projects} onNavigate={navigate} />;
      case 'project':
        return (
          <ProjectDetailPage
            projects={portfolio.projects}
            projectId={sceneRoute.projectId}
            onNavigate={navigate}
          />
        );
      case 'about':
        return <AboutPage about={portfolio.about} />;
      case 'contact':
        return <ContactPage contact={portfolio.contact} status={status} />;
      case 'admin':
        return isAdminAuthenticated ? (
          <AdminPage
            portfolio={portfolio}
            status={status}
            adminToken={adminToken}
            serverConnected={serverConnected}
            onPortfolioSaved={(updated) => setPortfolio(updated)}
            onLogout={handleLogout}
            onNavigate={navigate}
          />
        ) : (
          <HomePage portfolio={portfolio} onNavigate={navigate} />
        );
    }
  };

  const effectiveRoute = resolveRoute(route);

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EEE9] text-[#302B27]">
      <Header
        route={effectiveRoute}
        isAdminAuthenticated={isAdminAuthenticated}
        onNavigate={navigate}
        onOpenAdminLogin={() => setLoginModalOpen(true)}
      />

      <main className="flex-1">
        {loading ? (
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 py-32 text-center">
            <p className="font-display italic text-2xl text-[#817568]">
              Preparing Exhibition...
            </p>
          </div>
        ) : (
          <div ref={stageRef} className="scene-container">
            {renderScene(effectiveRoute)}
          </div>
        )}
      </main>

      <Footer contact={portfolio.contact} onNavigate={navigate} />

      <AdminLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSubmitPassword={handleLoginSubmit}
      />
    </div>
  );
}
```

### 16. `/src/components/Header.tsx`
```tsx
import { useState } from 'react';
import { Lock, Menu, X } from 'lucide-react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'works' }
  | { page: 'project'; projectId: string }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'admin' };

interface HeaderProps {
  route: AppRoute;
  isAdminAuthenticated: boolean;
  onNavigate: (route: AppRoute) => void;
  onOpenAdminLogin: () => void;
}

const NAV_ITEMS: Array<{ label: string; page: 'home' | 'works' | 'about' | 'contact' }> = [
  { label: 'HOME', page: 'home' },
  { label: 'WORKS', page: 'works' },
  { label: 'ABOUT', page: 'about' },
  { label: 'CONTACT', page: 'contact' },
];

export function Header({
  route,
  isAdminAuthenticated,
  onNavigate,
  onOpenAdminLogin,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (itemPage: string) => {
    if (itemPage === 'works' && route.page === 'project') return true;
    return route.page === itemPage;
  };

  const handleNavClick = (page: 'home' | 'works' | 'about' | 'contact') => {
    setMobileOpen(false);
    onNavigate({ page });
  };

  const handleAdminClick = () => {
    setMobileOpen(false);
    if (isAdminAuthenticated) {
      onNavigate({ page: 'admin' });
    } else {
      onOpenAdminLogin();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F0EEE9]/92 backdrop-blur-md border-b border-[#B5A38D]/30">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 h-[74px] flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-left group whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="HAN SEUNGYEON PHOTOGRAPHY 홈으로 이동"
        >
          <span className="block font-display text-lg sm:text-[21px] tracking-[0.14em] text-[#302B27] leading-none">
            HAN SEUNGYEON
          </span>
          <span className="block font-sans-en text-[9px] tracking-[0.34em] text-[#817568] mt-1.5 leading-none">
            PHOTOGRAPHY
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.page);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`group relative py-1 font-sans-en text-[11px] tracking-[0.24em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-300 ${
                  active ? 'text-[#302B27]' : 'text-[#817568] hover:text-[#302B27]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#B5A38D] origin-left transition-transform duration-300 ease-out ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAdminClick}
            className={`hidden md:inline-flex items-center gap-2 px-3.5 py-2 font-sans-en text-[10px] tracking-[0.22em] border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              route.page === 'admin'
                ? 'bg-[#302B27] text-[#F0EEE9] border-[#302B27]'
                : 'bg-transparent text-[#817568] border-[#B5A38D]/50 hover:text-[#302B27] hover:border-[#302B27]'
            }`}
            aria-label={isAdminAuthenticated ? '작품 관리 페이지 열기' : '관리자 로그인'}
          >
            <Lock className="w-3 h-3" strokeWidth={1.5} />
            <span>{isAdminAuthenticated ? 'STUDIO' : 'ADMIN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 text-[#302B27] hover:text-[#817568] transition-colors cursor-pointer"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.4} /> : <Menu className="w-5 h-5" strokeWidth={1.4} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#B5A38D]/30 bg-[#F0EEE9] px-6 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.page);
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNavClick(item.page)}
                  className={`text-left py-1.5 font-sans-en text-xs tracking-[0.25em] border-b border-[#B5A38D]/20 cursor-pointer ${
                    active ? 'text-[#302B27] font-medium' : 'text-[#817568]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleAdminClick}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 font-sans-en text-[11px] tracking-[0.22em] border border-[#B5A38D]/60 text-[#302B27] cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{isAdminAuthenticated ? 'STUDIO ADMIN' : 'ADMIN LOGIN'}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
```

### 17. `/src/components/Footer.tsx`
```tsx
import type { ContactData } from '../types/portfolio';
import type { AppRoute } from './Header';

interface FooterProps {
  contact: ContactData;
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ contact, onNavigate }: FooterProps) {
  const emailHref = contact.email.trim() ? `mailto:${contact.email.trim()}` : null;
  const instagramHref = contact.instagramUrl.trim()
    ? contact.instagramUrl.trim()
    : contact.instagramHandle.trim()
    ? `https://instagram.com/${contact.instagramHandle.replace(/^@/, '').trim()}`
    : null;

  return (
    <footer className="mt-28 border-t border-[#B5A38D]/35 bg-[#F0EEE9]">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="font-sans-en text-[11px] tracking-[0.28em] text-[#302B27]">
              HAN SEUNGYEON PHOTOGRAPHY
            </p>
            <p className="mt-3 font-sans-en text-[11px] tracking-[0.12em] text-[#817568]">
              © 2026 HAN SEUNGYEON. All Rights Reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-sans-en text-[11px] tracking-[0.2em] uppercase text-[#817568]">
            {emailHref ? (
              <a
                href={emailHref}
                className="hover:text-[#302B27] transition-colors border-b border-transparent hover:border-[#B5A38D] pb-0.5"
              >
                Email
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="hover:text-[#302B27] transition-colors border-b border-transparent hover:border-[#B5A38D] pb-0.5 cursor-pointer"
              >
                Email
              </button>
            )}

            <span aria-hidden="true" className="text-[#B5A38D]">
              ·
            </span>

            {instagramHref ? (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#302B27] transition-colors border-b border-transparent hover:border-[#B5A38D] pb-0.5"
              >
                Instagram
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="hover:text-[#302B27] transition-colors border-b border-transparent hover:border-[#B5A38D] pb-0.5 cursor-pointer"
              >
                Instagram
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
```

### 18. `/src/components/ArtworkFrame.tsx`
```tsx
import { useState } from 'react';
import type { PhotoItem } from '../types/portfolio';

interface ArtworkFrameProps {
  photo?: PhotoItem | null;
  placeholderLabel: string;
  placeholderAspect?: 'portrait' | 'landscape' | 'editorial';
  priority?: boolean;
  hoverZoom?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ArtworkFrame({
  photo,
  placeholderLabel,
  placeholderAspect = 'portrait',
  priority = false,
  hoverZoom = true,
  onClick,
  className = '',
}: ArtworkFrameProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  const aspectClass =
    placeholderAspect === 'landscape'
      ? 'aspect-[3/2]'
      : placeholderAspect === 'editorial'
      ? 'aspect-[4/5]'
      : 'aspect-[3/4]';

  if (!photo || loadFailed) {
    const content = (
      <div
        className={`relative w-full ${aspectClass} bg-[#E4DACB]/65 border border-[#B5A38D]/45 flex flex-col items-center justify-center px-8 py-12 text-center select-none overflow-hidden transition-colors duration-500 ${
          onClick ? 'group-hover:border-[#B5A38D]' : ''
        }`}
      >
        <div className="w-px h-10 bg-[#B5A38D]/55 mb-5" aria-hidden="true" />
        <p className="font-display italic text-lg sm:text-xl text-[#302B27]/85 tracking-wide">
          {placeholderLabel}
        </p>
        <p className="mt-2 font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
          Archival Plate
        </p>
        <div className="w-px h-10 bg-[#B5A38D]/55 mt-5" aria-hidden="true" />
      </div>
    );

    if (onClick) {
      return (
        <button
          type="button"
          onClick={onClick}
          className={`group block w-full text-left cursor-pointer ${className}`}
          aria-label={placeholderLabel}
        >
          {content}
        </button>
      );
    }
    return <div className={className}>{content}</div>;
  }

  const imageNode = (
    <div className="relative w-full overflow-hidden bg-[#E4DACB]/35">
      <img
        src={photo.url}
        alt={photo.alt || photo.title || placeholderLabel}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setLoadFailed(true)}
        className={`block w-full h-auto transition-transform duration-700 ease-out ${
          hoverZoom ? 'group-hover:scale-[1.02]' : ''
        }`}
      />
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group block w-full text-left cursor-pointer ${className}`}
        aria-label={photo.alt || photo.title || placeholderLabel}
      >
        {imageNode}
      </button>
    );
  }

  return <div className={`group ${className}`}>{imageNode}</div>;
}
```

### 19. `/src/components/Reveal.tsx`
```tsx
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: '80px 0px -16px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
```

### 20. `/src/components/AdminLoginModal.tsx`
```tsx
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitPassword: (password: string) => Promise<{ ok: boolean; error?: string }>;
}

export function AdminLoginModal({
  isOpen,
  onClose,
  onSubmitPassword,
}: AdminLoginModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setError('');
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('비밀번호를 입력해 주세요.');
      return;
    }
    setSubmitting(true);
    setError('');
    const result = await onSubmitPassword(password);
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || '비밀번호가 일치하지 않습니다.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#302B27]/55 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F0EEE9] border border-[#B5A38D]/60 p-8 sm:p-10 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-sans-en text-[10px] tracking-[0.28em] uppercase text-[#817568]">
              Studio Archive Access
            </p>
            <h2
              id="admin-login-title"
              className="mt-2 font-display text-3xl text-[#302B27] tracking-wide"
            >
              Admin Sign In
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#817568] hover:text-[#302B27] transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        <p className="mt-4 font-serif-kr text-sm text-[#817568] leading-relaxed">
          사진 업로드, 작품 순서 변경, 프로젝트 및 프로필 편집을 위해 관리자 비밀번호를 입력해 주세요.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-password-input"
              className="block font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568] mb-2"
            >
              Password
            </label>
            <input
              ref={inputRef}
              id="admin-password-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••"
              autoComplete="current-password"
              className="w-full bg-transparent border-b border-[#B5A38D] py-2.5 text-[#302B27] font-sans-en tracking-[0.25em] placeholder:text-[#817568]/45 focus:outline-none focus:border-[#302B27] transition-colors"
            />
          </div>

          {error && (
            <p className="font-serif-kr text-xs text-[#7B3B32]" role="alert">
              {error}
            </p>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 font-sans-en text-[11px] tracking-[0.2em] uppercase text-[#817568] hover:text-[#302B27] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 bg-[#302B27] text-[#F0EEE9] font-sans-en text-[11px] tracking-[0.22em] uppercase hover:bg-[#302B27]/90 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? 'Verifying...' : 'Enter Studio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
```

### 21. `/src/components/LightboxModal.tsx`
```tsx
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { PhotoItem } from '../types/portfolio';

interface LightboxModalProps {
  photos: PhotoItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });

  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex!] : null;

  useEffect(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
  }, [currentIndex]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        onChangeIndex((currentIndex + 1) % photos.length);
      } else if (e.key === '+' || e.key === '=') {
        setZoomed(true);
      } else if (e.key === '-') {
        setZoomed(false);
        setPan({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || !activePhoto || currentIndex === null) return null;

  const goPrev = () => {
    onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    onChangeIndex((currentIndex + 1) % photos.length);
  };

  const toggleZoom = () => {
    if (zoomed) {
      setZoomed(false);
      setPan({ x: 0, y: 0 });
    } else {
      setZoomed(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B1815]/96 flex flex-col justify-between select-none lightbox-backdrop-enter"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title || '작품 전체 화면 보기'}
    >
      <div className="flex items-center justify-between px-6 sm:px-10 py-5 text-[#F0EEE9]">
        <div className="font-sans-en text-[11px] tracking-[0.24em] text-[#B5A38D] tabular-nums">
          {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleZoom}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[#E4DACB] hover:text-[#F0EEE9] border border-[#B5A38D]/35 hover:border-[#B5A38D] transition-colors font-sans-en text-[10px] tracking-[0.2em] uppercase cursor-pointer"
            aria-label={zoomed ? '축소' : '확대'}
          >
            {zoomed ? (
              <>
                <ZoomOut className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Reset</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Zoom</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 text-[#E4DACB] hover:text-[#F0EEE9] transition-colors cursor-pointer"
            aria-label="전체 화면 닫기"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center overflow-hidden px-4 sm:px-16"
        onClick={(e) => {
          if (e.target === e.currentTarget && !zoomed) {
            onClose();
          }
        }}
      >
        {photos.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 sm:left-8 z-20 p-3 text-[#E4DACB]/80 hover:text-[#F0EEE9] transition-colors cursor-pointer"
            aria-label="이전 사진"
          >
            <ChevronLeft className="w-7 h-7" strokeWidth={1.2} />
          </button>
        )}

        <div
          key={activePhoto.id}
          className={`lightbox-image-enter max-h-[76vh] max-w-[88vw] flex items-center justify-center ${
            zoomed ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
          }`}
          onMouseDown={(e) => {
            if (!zoomed) return;
            setDragging(true);
            setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
          }}
          onMouseMove={(e) => {
            if (!zoomed || !dragging) return;
            setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
          }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onClick={() => {
            if (!dragging) toggleZoom();
          }}
        >
          <img
            src={activePhoto.url}
            alt={activePhoto.alt || activePhoto.title}
            referrerPolicy="no-referrer"
            draggable={false}
            style={{
              transform: zoomed
                ? `translate(${pan.x}px, ${pan.y}px) scale(1.85)`
                : 'translate(0px, 0px) scale(1)',
            }}
            className="max-h-[76vh] max-w-[88vw] w-auto h-auto object-contain transition-transform duration-300 ease-out"
          />
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 sm:right-8 z-20 p-3 text-[#E4DACB]/80 hover:text-[#F0EEE9] transition-colors cursor-pointer"
            aria-label="다음 사진"
          >
            <ChevronRight className="w-7 h-7" strokeWidth={1.2} />
          </button>
        )}
      </div>

      <div className="px-6 sm:px-10 py-5 text-center border-t border-[#B5A38D]/20">
        {activePhoto.title && (
          <h3 className="font-display text-xl sm:text-2xl text-[#F0EEE9] tracking-wide">
            {activePhoto.title}
          </h3>
        )}
        {activePhoto.caption && (
          <p className="mt-1.5 font-serif-kr text-xs sm:text-sm text-[#E4DACB]/80 max-w-2xl mx-auto">
            {activePhoto.caption}
          </p>
        )}
      </div>
    </div>
  );
}
```

### 22. `/src/pages/HomePage.tsx`
```tsx
import { ArrowRight } from 'lucide-react';
import { ArtworkFrame } from '../components/ArtworkFrame';
import { Reveal } from '../components/Reveal';
import type { AppRoute } from '../components/Header';
import type { PhotoItem, PortfolioData, ProjectItem } from '../types/portfolio';

interface HomePageProps {
  portfolio: PortfolioData;
  onNavigate: (route: AppRoute) => void;
}

function getProjectCover(project: ProjectItem): PhotoItem | null {
  if (project.photos.length === 0) return null;
  if (project.coverPhotoId) {
    const found = project.photos.find((p) => p.id === project.coverPhotoId);
    if (found) return found;
  }
  return project.photos[0];
}

export function HomePage({ portfolio, onNavigate }: HomePageProps) {
  const heroPhoto = portfolio.heroPhoto;
  const featuredProjects = portfolio.projects;

  return (
    <div>
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 pb-20 lg:pt-14 lg:pb-28 min-h-[calc(100vh-74px)] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 xl:col-span-5 space-y-8 order-2 lg:order-1">
            <div className="space-y-5">
              <p className="font-sans-en text-[11px] tracking-[0.34em] uppercase text-[#817568]">
                THE ART OF SEEING
              </p>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[68px] text-[#302B27] leading-[1.04] tracking-[-0.01em] text-balance">
                Beyond <br className="hidden sm:inline" />
                <span className="italic font-normal">the Frame.</span>
              </h1>
            </div>

            <div className="w-12 h-px bg-[#B5A38D]" aria-hidden="true" />

            <p className="font-display italic text-xl sm:text-2xl text-[#817568] leading-[1.6] max-w-md">
              A collection of quiet moments,
              <br />
              timeless beauty and untold stories.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'works' })}
                className="group inline-flex items-center gap-3 px-6 py-3.5 border border-[#302B27]/80 text-[#302B27] hover:bg-[#302B27] hover:text-[#F0EEE9] transition-colors duration-300 font-sans-en text-[11px] tracking-[0.26em] uppercase whitespace-nowrap cursor-pointer"
              >
                <span>VIEW MY WORKS</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.4}
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2 flex justify-end">
            <div className="w-full max-w-[600px] lg:ml-auto">
              <ArtworkFrame
                photo={heroPhoto}
                placeholderLabel="Featured Portrait · Classical Dress Study"
                placeholderAspect="editorial"
                priority
                hoverZoom={false}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="border-t border-[#B5A38D]/35" />
      </div>

      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 pb-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 lg:mb-24">
            <div>
              <p className="font-sans-en text-[10px] tracking-[0.3em] uppercase text-[#817568]">
                Curated Monograph
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#302B27] tracking-tight">
                Selected Works
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'works' })}
              className="self-start sm:self-auto inline-flex items-center gap-2 font-sans-en text-[11px] tracking-[0.22em] uppercase text-[#817568] hover:text-[#302B27] border-b border-[#B5A38D]/60 pb-1 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore All Series</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.3} />
            </button>
          </div>
        </Reveal>

        <div className="space-y-24 lg:space-y-32">
          {featuredProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
              {featuredProjects[0] && (
                <Reveal className="md:col-span-7">
                  <article className="group">
                    <ArtworkFrame
                      photo={getProjectCover(featuredProjects[0])}
                      placeholderLabel={`${featuredProjects[0].number}. ${featuredProjects[0].title}`}
                      placeholderAspect="editorial"
                      onClick={() =>
                        onNavigate({ page: 'project', projectId: featuredProjects[0].id })
                      }
                    />
                    <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div>
                        <p className="font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568]">
                          {featuredProjects[0].number} · {featuredProjects[0].category}
                        </p>
                        <h3 className="mt-1.5 font-display text-3xl text-[#302B27]">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({ page: 'project', projectId: featuredProjects[0].id })
                            }
                            className="hover:text-[#817568] transition-colors cursor-pointer text-left"
                          >
                            {featuredProjects[0].title}
                          </button>
                        </h3>
                      </div>
                      <span className="font-sans-en text-[11px] tracking-[0.18em] text-[#817568] tabular-nums">
                        {featuredProjects[0].year}
                      </span>
                    </div>
                    <p className="mt-2.5 font-serif-kr text-sm text-[#817568] leading-relaxed max-w-xl">
                      {featuredProjects[0].description}
                    </p>
                  </article>
                </Reveal>
              )}

              {featuredProjects[1] && (
                <Reveal className="md:col-span-5 md:mt-28" delayMs={120}>
                  <article className="group">
                    <ArtworkFrame
                      photo={getProjectCover(featuredProjects[1])}
                      placeholderLabel={`${featuredProjects[1].number}. ${featuredProjects[1].title}`}
                      placeholderAspect="portrait"
                      onClick={() =>
                        onNavigate({ page: 'project', projectId: featuredProjects[1].id })
                      }
                    />
                    <div className="mt-5">
                      <p className="font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568]">
                        {featuredProjects[1].number} · {featuredProjects[1].category}
                      </p>
                      <h3 className="mt-1.5 font-display text-3xl text-[#302B27]">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ page: 'project', projectId: featuredProjects[1].id })
                          }
                          className="hover:text-[#817568] transition-colors cursor-pointer text-left"
                        >
                          {featuredProjects[1].title}
                        </button>
                      </h3>
                      <p className="mt-2.5 font-serif-kr text-sm text-[#817568] leading-relaxed">
                        {featuredProjects[1].description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              )}
            </div>
          )}

          {featuredProjects.slice(2).map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <Reveal key={project.id}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
                  <div
                    className={
                      isEven
                        ? 'md:col-span-7 md:col-start-2'
                        : 'md:col-span-6 md:col-start-6'
                    }
                  >
                    <ArtworkFrame
                      photo={getProjectCover(project)}
                      placeholderLabel={`${project.number}. ${project.title}`}
                      placeholderAspect={isEven ? 'landscape' : 'editorial'}
                      onClick={() => onNavigate({ page: 'project', projectId: project.id })}
                    />
                  </div>
                  <div
                    className={
                      isEven
                        ? 'md:col-span-4 md:col-start-9'
                        : 'md:col-span-4 md:col-start-1 md:row-start-1'
                    }
                  >
                    <p className="font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568]">
                      {project.number} · {project.category}
                    </p>
                    <h3 className="mt-2 font-display text-3xl sm:text-4xl text-[#302B27]">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'project', projectId: project.id })}
                        className="hover:text-[#817568] transition-colors cursor-pointer text-left"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <div className="w-8 h-px bg-[#B5A38D] my-5" aria-hidden="true" />
                    <p className="font-serif-kr text-sm text-[#817568] leading-[1.85]">
                      {project.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'project', projectId: project.id })}
                      className="mt-6 inline-flex items-center gap-2 font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#302B27] border-b border-[#B5A38D] pb-1 hover:text-[#817568] transition-colors cursor-pointer"
                    >
                      <span>View Exhibition</span>
                      <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
```

### 23. `/src/pages/WorksPage.tsx`
```tsx
import { useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArtworkFrame } from '../components/ArtworkFrame';
import { Reveal } from '../components/Reveal';
import type { AppRoute } from '../components/Header';
import type { PhotoItem, ProjectItem } from '../types/portfolio';

interface WorksPageProps {
  projects: ProjectItem[];
  onNavigate: (route: AppRoute) => void;
}

function getCoverPhoto(project: ProjectItem): PhotoItem | null {
  if (project.photos.length === 0) return null;
  if (project.coverPhotoId) {
    const match = project.photos.find((p) => p.id === project.coverPhotoId);
    if (match) return match;
  }
  return project.photos[0];
}

export function WorksPage({ projects, onNavigate }: WorksPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const listRef = useRef<HTMLDivElement | null>(null);
  const categoryAnimRef = useRef<Animation | null>(null);
  const categoryTokenRef = useRef<number>(0);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      if (p.category.trim()) set.add(p.category.trim());
    }
    return ['ALL', ...Array.from(set)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return projects;
    return projects.filter((p) => p.category.trim() === activeCategory);
  }, [projects, activeCategory]);

  const handleCategoryChange = (cat: string) => {
    if (cat === activeCategory) return;
    const token = ++categoryTokenRef.current;
    const el = listRef.current;
    if (!el || typeof el.animate !== 'function') {
      setActiveCategory(cat);
      return;
    }

    categoryAnimRef.current?.cancel();
    const fadeOut = el.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 240,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'forwards',
    });
    categoryAnimRef.current = fadeOut;

    fadeOut.onfinish = () => {
      if (categoryTokenRef.current !== token) return;
      setActiveCategory(cat);
      requestAnimationFrame(() => {
        if (categoryTokenRef.current !== token || !listRef.current) {
          fadeOut.cancel();
          return;
        }
        const fadeIn = listRef.current.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 8px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          {
            duration: 480,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }
        );
        fadeOut.cancel();
        categoryAnimRef.current = fadeIn;
      });
    };
  };

  return (
    <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-16">
      <header className="max-w-3xl pb-12 border-b border-[#B5A38D]/35">
        <p className="font-sans-en text-[10px] tracking-[0.3em] uppercase text-[#817568]">
          Exhibitions & Series
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl text-[#302B27] tracking-tight">
          The Gallery
        </h1>
        <p className="mt-4 font-display italic text-xl sm:text-2xl text-[#817568] leading-relaxed">
          A collection of stories told through light, form and emotion.
        </p>
      </header>

      {categories.length > 2 && (
        <div
          className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"
          role="tablist"
          aria-label="작품 분류 필터"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className={`pb-1 font-sans-en text-[11px] tracking-[0.2em] uppercase transition-colors border-b whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-[#302B27] border-[#B5A38D]'
                    : 'text-[#817568] border-transparent hover:text-[#302B27]'
                }`}
              >
                {cat === 'ALL' ? 'All Works' : cat}
              </button>
            );
          })}
        </div>
      )}

      <div
        ref={listRef}
        className="mt-16 lg:mt-20 space-y-24 lg:space-y-32"
      >
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center border border-[#B5A38D]/35 bg-[#E4DACB]/25">
            <p className="font-display italic text-2xl text-[#817568]">
              선택한 분류에 해당하는 전시 프로젝트가 없습니다.
            </p>
          </div>
        ) : (
          filteredProjects.map((project, index) => {
            const cover = getCoverPhoto(project);
            const reverseLayout = index % 2 === 1;
            const articleContent = (
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <div
                  className={`lg:col-span-7 ${
                    reverseLayout ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ArtworkFrame
                    photo={cover}
                    placeholderLabel={`${project.number}. ${project.title}`}
                    placeholderAspect={index === 2 ? 'landscape' : 'editorial'}
                    onClick={() => onNavigate({ page: 'project', projectId: project.id })}
                  />
                </div>

                <div
                  className={`lg:col-span-5 space-y-5 ${
                    reverseLayout ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568]">
                    <span className="tabular-nums">{project.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h2 className="font-display text-4xl sm:text-5xl text-[#302B27] leading-tight">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'project', projectId: project.id })
                      }
                      className="text-left hover:text-[#817568] transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h2>

                  <div className="w-10 h-px bg-[#B5A38D]" aria-hidden="true" />

                  <p className="font-serif-kr text-[15px] text-[#302B27]/85 leading-[1.9]">
                    {project.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#B5A38D]/25">
                    <span className="font-sans-en text-[11px] tracking-[0.16em] text-[#817568] tabular-nums">
                      {project.photos.length > 0
                        ? `${project.photos.length} Photographs`
                        : 'Archive Plates'}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'project', projectId: project.id })
                      }
                      className="group inline-flex items-center gap-2 py-2 font-sans-en text-[11px] tracking-[0.22em] uppercase text-[#302B27] hover:text-[#817568] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Open Exhibition</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.4}
                      />
                    </button>
                  </div>
                </div>
              </article>
            );

            return index === 0 ? (
              <div key={project.id}>{articleContent}</div>
            ) : (
              <Reveal key={project.id}>{articleContent}</Reveal>
            );
          })
        )}
      </div>
    </div>
  );
}
```

### 24. `/src/pages/ProjectDetailPage.tsx`
```tsx
import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArtworkFrame } from '../components/ArtworkFrame';
import { LightboxModal } from '../components/LightboxModal';
import { Reveal } from '../components/Reveal';
import type { AppRoute } from '../components/Header';
import type { PhotoItem, ProjectItem } from '../types/portfolio';

interface ProjectDetailPageProps {
  projects: ProjectItem[];
  projectId: string;
  onNavigate: (route: AppRoute) => void;
}

export function ProjectDetailPage({
  projects,
  projectId,
  onNavigate,
}: ProjectDetailPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const projectIndex = projects.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? projects[projectIndex] : projects[0];

  const prevProject =
    projects.length > 1
      ? projects[(projectIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projects.length > 1 ? projects[(projectIndex + 1) % projects.length] : null;

  const { leadPhoto, leadIndex, remainingPhotos } = useMemo(() => {
    if (!project || project.photos.length === 0) {
      return {
        leadPhoto: null as PhotoItem | null,
        leadIndex: 0,
        remainingPhotos: [] as Array<{ photo: PhotoItem; index: number }>,
      };
    }
    let coverIdx = 0;
    if (project.coverPhotoId) {
      const idx = project.photos.findIndex((p) => p.id === project.coverPhotoId);
      if (idx >= 0) coverIdx = idx;
    }
    const lead = project.photos[coverIdx];
    const rest = project.photos
      .map((photo, index) => ({ photo, index }))
      .filter((entry) => entry.index !== coverIdx);

    return {
      leadPhoto: lead,
      leadIndex: coverIdx,
      remainingPhotos: rest,
    };
  }, [project]);

  if (!project) {
    return (
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 py-24 text-center">
        <p className="font-display text-3xl text-[#302B27]">전시를 찾을 수 없습니다.</p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'works' })}
          className="mt-6 px-6 py-3 border border-[#302B27] font-sans-en text-[11px] tracking-[0.22em] uppercase cursor-pointer"
        >
          Back to The Gallery
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 pb-16">
      <div className="mb-12">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'works' })}
          className="inline-flex items-center gap-2 font-sans-en text-[11px] tracking-[0.22em] uppercase text-[#817568] hover:text-[#302B27] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.4} />
          <span>Back to The Gallery</span>
        </button>
      </div>

      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#B5A38D]/35">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5 font-sans-en text-[10px] tracking-[0.25em] uppercase text-[#817568]">
            <span className="tabular-nums">Exhibition {project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl xl:text-[64px] text-[#302B27] leading-[1.06] text-balance">
            {project.title}
          </h1>
        </div>

        <div className="lg:col-span-6 lg:pl-8 flex flex-col justify-end">
          <p className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568] mb-3">
            Curatorial Note
          </p>
          <p className="font-serif-kr text-[15px] sm:text-base text-[#302B27]/90 leading-[1.95] max-w-xl">
            {project.description}
          </p>
        </div>
      </header>

      <section className="mt-16 lg:mt-20">
        <Reveal>
          <div className="max-w-4xl mx-auto">
            <ArtworkFrame
              photo={leadPhoto}
              placeholderLabel={`${project.title} — Plate I`}
              placeholderAspect="editorial"
              priority
              onClick={leadPhoto ? () => setLightboxIndex(leadIndex) : undefined}
            />
            {leadPhoto && (
              <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl text-[#302B27]">
                    {leadPhoto.title || `${project.title} I`}
                  </h2>
                  {leadPhoto.caption && (
                    <p className="mt-1 font-serif-kr text-sm text-[#817568]">
                      {leadPhoto.caption}
                    </p>
                  )}
                </div>
                <span className="font-sans-en text-[10px] tracking-[0.22em] uppercase text-[#817568] tabular-nums">
                  Plate 01
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      <section className="mt-20 lg:mt-28">
        {project.photos.length === 0 ? (
          <div className="space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              <div className="md:col-span-5 md:col-start-2">
                <ArtworkFrame
                  placeholderLabel={`${project.title} — Plate II`}
                  placeholderAspect="portrait"
                />
              </div>
              <div className="md:col-span-5 md:mt-20">
                <ArtworkFrame
                  placeholderLabel={`${project.title} — Plate III`}
                  placeholderAspect="landscape"
                />
              </div>
            </div>
            <p className="text-center font-serif-kr text-xs text-[#817568]">
              오른쪽 상단 Admin 메뉴에서 고해상도 원본 사진을 업로드하여 전시를 구성할 수 있습니다.
            </p>
          </div>
        ) : (
          <div className="space-y-20 lg:space-y-28">
            {remainingPhotos.map((entry, idx) => {
              const { photo, index } = entry;
              const isLandscape = photo.width >= photo.height;
              const alignRight = idx % 2 === 1;
              const plateNumber = String(idx + 2).padStart(2, '0');

              const columnClass = isLandscape
                ? alignRight
                  ? 'md:col-span-9 md:col-start-4'
                  : 'md:col-span-9 md:col-start-1'
                : alignRight
                ? 'md:col-span-6 md:col-start-6'
                : 'md:col-span-6 md:col-start-2';

              return (
                <Reveal key={photo.id}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                    <figure className={columnClass}>
                      <ArtworkFrame
                        photo={photo}
                        placeholderLabel={photo.title}
                        onClick={() => setLightboxIndex(index)}
                      />
                      <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-[#B5A38D]/25 pt-3">
                        <div>
                          {photo.title && (
                            <h3 className="font-display text-2xl text-[#302B27]">
                              {photo.title}
                            </h3>
                          )}
                          {photo.caption && (
                            <p className="mt-1 font-serif-kr text-sm text-[#817568] leading-relaxed">
                              {photo.caption}
                            </p>
                          )}
                        </div>
                        <span className="font-sans-en text-[10px] tracking-[0.22em] uppercase text-[#817568] tabular-nums shrink-0">
                          Plate {plateNumber}
                        </span>
                      </figcaption>
                    </figure>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      <nav
        aria-label="Exhibition Navigation"
        className="mt-28 pt-12 border-t border-[#B5A38D]/40 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center"
      >
        <div className="text-left">
          {prevProject && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'project', projectId: prevProject.id })}
              className="group inline-flex flex-col items-start text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 font-sans-en text-[10px] tracking-[0.22em] uppercase text-[#817568] group-hover:text-[#302B27] transition-colors">
                <ArrowLeft className="w-3 h-3" strokeWidth={1.5} />
                <span>Previous Project</span>
              </span>
              <span className="mt-1.5 font-display text-xl sm:text-2xl text-[#302B27] group-hover:text-[#817568] transition-colors">
                {prevProject.number}. {prevProject.title}
              </span>
            </button>
          )}
        </div>

        <div className="sm:text-center">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'works' })}
            className="px-5 py-2.5 border border-[#B5A38D]/60 hover:border-[#302B27] font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#302B27] transition-colors cursor-pointer whitespace-nowrap"
          >
            All Works
          </button>
        </div>

        <div className="sm:text-right flex sm:justify-end">
          {nextProject && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'project', projectId: nextProject.id })}
              className="group inline-flex flex-col sm:items-end text-left sm:text-right cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 font-sans-en text-[10px] tracking-[0.22em] uppercase text-[#817568] group-hover:text-[#302B27] transition-colors">
                <span>Next Project</span>
                <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
              </span>
              <span className="mt-1.5 font-display text-xl sm:text-2xl text-[#302B27] group-hover:text-[#817568] transition-colors">
                {nextProject.number}. {nextProject.title}
              </span>
            </button>
          )}
        </div>
      </nav>

      <LightboxModal
        photos={project.photos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
```

### 25. `/src/pages/AboutPage.tsx`
```tsx
import { ArtworkFrame } from '../components/ArtworkFrame';
import { Reveal } from '../components/Reveal';
import type { AboutData } from '../types/portfolio';

interface AboutPageProps {
  about: AboutData;
}

export function AboutPage({ about }: AboutPageProps) {
  return (
    <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-16">
      <header className="pb-12 border-b border-[#B5A38D]/35">
        <p className="font-sans-en text-[10px] tracking-[0.3em] uppercase text-[#817568]">
          Artist Profile & Interview
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl xl:text-[64px] text-[#302B27] leading-[1.05] text-balance">
          Behind <span className="italic font-normal">the Lens.</span>
        </h1>
      </header>

      <section className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <ArtworkFrame
            photo={about.portraitPhoto}
            placeholderLabel="Artist Portrait · Han Seungyeon"
            placeholderAspect="portrait"
            priority
            hoverZoom={false}
          />
          <div className="mt-4 flex items-center justify-between text-[#817568] font-sans-en text-[10px] tracking-[0.22em] uppercase">
            <span>Han Seungyeon</span>
            <span>Seoul</span>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8 space-y-8">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl text-[#302B27] tracking-wide">
              HAN SEUNGYEON
            </h2>
            <p className="mt-2 font-sans-en text-[11px] tracking-[0.26em] uppercase text-[#817568]">
              Photographer & Visual Creator
            </p>
          </div>

          <div className="w-12 h-px bg-[#B5A38D]" aria-hidden="true" />

          <div className="space-y-6 max-w-2xl">
            {about.statementParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="font-serif-kr text-base sm:text-[17px] text-[#302B27]/90 leading-[2.05]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24 lg:mt-32 pt-16 border-t border-[#B5A38D]/35">
        <Reveal>
          <div className="mb-14">
            <p className="font-sans-en text-[10px] tracking-[0.3em] uppercase text-[#817568]">
              Background & Craft
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#302B27]">
              Curriculum & Capabilities
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
          {about.sections.map((section, idx) => (
            <Reveal key={section.id} delayMs={(idx % 2) * 80}>
              <div className="pt-6 border-t border-[#B5A38D]/35">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif-kr text-lg font-medium text-[#302B27]">
                    {section.titleKo}
                  </h3>
                  <span className="font-sans-en text-[10px] tracking-[0.22em] uppercase text-[#817568]">
                    {section.titleEn}
                  </span>
                </div>

                {section.items.length > 0 ? (
                  <ul className="mt-5 space-y-3">
                    {section.items.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="font-serif-kr text-sm text-[#302B27]/85 leading-[1.85]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 font-serif-kr text-sm text-[#817568]/80 italic">
                    등록된 이력이 아직 없습니다. 관리자 페이지에서 자유롭게 작성할 수 있습니다.
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
```

### 26. `/src/pages/ContactPage.tsx`
```tsx
import { useState, type FormEvent } from 'react';
import { sendContactInquiry } from '../services/portfolioService';
import type { ContactData, StorageStatus } from '../types/portfolio';

interface ContactPageProps {
  contact: ContactData;
  status: StorageStatus;
}

export function ContactPage({ contact, status }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const emailConfigured = status.emailConfigured;

  const instagramHref = contact.instagramUrl.trim()
    ? contact.instagramUrl.trim()
    : contact.instagramHandle.trim()
    ? `https://instagram.com/${contact.instagramHandle.replace(/^@/, '').trim()}`
    : '';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!emailConfigured) {
      setFeedback({
        type: 'error',
        text: '이메일 발송 서비스가 연결되어 있지 않아 온라인 문의를 전송할 수 없습니다.',
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    const result = await sendContactInquiry({ name, email, subject, message });
    setSubmitting(false);

    if (result.ok) {
      setFeedback({
        type: 'success',
        text: result.message || '문의 메시지가 정상적으로 전송되었습니다.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } else {
      setFeedback({
        type: 'error',
        text: result.error || '문의 전송에 실패했습니다.',
      });
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-16">
      <header className="max-w-3xl pb-12 border-b border-[#B5A38D]/35">
        <p className="font-sans-en text-[10px] tracking-[0.3em] uppercase text-[#817568]">
          Photography & Creative Collaboration
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl text-[#302B27] leading-[1.06] text-balance">
          Let&apos;s Create <br className="hidden sm:inline" />
          <span className="italic font-normal">Something Beautiful.</span>
        </h1>
      </header>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
        <div className="lg:col-span-5 space-y-10">
          <p className="font-serif-kr text-[15px] text-[#302B27]/85 leading-[1.95]">
            화보 촬영, 브랜드 캠페인, 예술 협업 및 전시 관련 문의를 환영합니다. 아래 연락처 또는 문의 양식을 통해 편히 말씀 남겨주세요.
          </p>

          <dl className="space-y-8 pt-4 border-t border-[#B5A38D]/35">
            <div>
              <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                Email
              </dt>
              <dd className="mt-2 font-serif-kr text-base text-[#302B27]">
                {contact.email.trim() ? (
                  <a
                    href={`mailto:${contact.email.trim()}`}
                    className="hover:text-[#817568] border-b border-transparent hover:border-[#B5A38D] transition-colors pb-0.5"
                  >
                    {contact.email.trim()}
                  </a>
                ) : (
                  <span className="text-[#817568] text-sm">
                    이메일 미등록 (관리자 페이지에서 설정 가능)
                  </span>
                )}
              </dd>
            </div>

            <div>
              <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                Instagram
              </dt>
              <dd className="mt-2 font-serif-kr text-base text-[#302B27]">
                {instagramHref ? (
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#817568] border-b border-transparent hover:border-[#B5A38D] transition-colors pb-0.5"
                  >
                    {contact.instagramHandle.trim() || instagramHref}
                  </a>
                ) : (
                  <span className="text-[#817568] text-sm">
                    인스타그램 미등록 (관리자 페이지에서 설정 가능)
                  </span>
                )}
              </dd>
            </div>

            <div>
              <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                Contact
              </dt>
              <dd className="mt-2 font-serif-kr text-base text-[#302B27]">
                {contact.phone.trim() ? (
                  <span>{contact.phone.trim()}</span>
                ) : (
                  <span className="text-[#817568] text-sm">
                    연락처 미등록 (관리자 페이지에서 설정 가능)
                  </span>
                )}
              </dd>
            </div>

            {contact.location.trim() && (
              <div>
                <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                  Studio Base
                </dt>
                <dd className="mt-2 font-sans-en text-sm tracking-[0.06em] text-[#302B27]">
                  {contact.location.trim()}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          {!emailConfigured && (
            <div className="mb-8 p-5 bg-[#E4DACB]/55 border border-[#B5A38D]/60">
              <p className="font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568]">
                Email Dispatch Configuration
              </p>
              <p className="mt-2 font-serif-kr text-sm text-[#302B27]/90 leading-relaxed">
                수신 이메일 주소({contact.email.trim() || status.emailRecipient || 'apsddus4181@gmail.com'})가 연결되어 있습니다. 현재 이메일 발송 서비스 API 키(`RESEND_API_KEY`)가 서버에 등록되어 있지 않아 온라인 폼 전송은 비활성화되어 있으며, 왼쪽 이메일 주소를 클릭하여 바로 메일을 보내실 수 있습니다.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568] mb-2"
                >
                  문의자 이름 · Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!emailConfigured}
                  required
                  placeholder="성함을 입력해 주세요"
                  className="w-full bg-transparent border-b border-[#B5A38D]/70 py-3 font-serif-kr text-sm text-[#302B27] placeholder:text-[#817568]/50 focus:outline-none focus:border-[#302B27] disabled:opacity-50 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568] mb-2"
                >
                  문의자 이메일 · Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!emailConfigured}
                  required
                  placeholder="reply@example.com"
                  className="w-full bg-transparent border-b border-[#B5A38D]/70 py-3 font-sans-en text-sm text-[#302B27] placeholder:text-[#817568]/50 focus:outline-none focus:border-[#302B27] disabled:opacity-50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568] mb-2"
              >
                문의 제목 · Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                disabled={!emailConfigured}
                required
                placeholder="촬영 또는 협업 프로젝트의 주제를 입력해 주세요"
                className="w-full bg-transparent border-b border-[#B5A38D]/70 py-3 font-serif-kr text-sm text-[#302B27] placeholder:text-[#817568]/50 focus:outline-none focus:border-[#302B27] disabled:opacity-50 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-sans-en text-[10px] tracking-[0.24em] uppercase text-[#817568] mb-2"
              >
                문의 내용 · Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={!emailConfigured}
                required
                placeholder="촬영 일정, 콘셉트, 레퍼런스 등 자세한 내용을 남겨주세요"
                className="w-full bg-transparent border-b border-[#B5A38D]/70 py-3 font-serif-kr text-sm text-[#302B27] placeholder:text-[#817568]/50 focus:outline-none focus:border-[#302B27] disabled:opacity-50 transition-colors resize-y"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`p-4 border font-serif-kr text-sm ${
                  feedback.type === 'success'
                    ? 'bg-[#E4DACB]/60 border-[#B5A38D] text-[#302B27]'
                    : 'bg-[#F0EEE9] border-[#7B3B32]/50 text-[#7B3B32]'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={!emailConfigured || submitting}
                className="px-8 py-3.5 bg-[#302B27] text-[#F0EEE9] font-sans-en text-[11px] tracking-[0.24em] uppercase hover:bg-[#302B27]/90 disabled:bg-[#817568]/35 disabled:text-[#302B27]/50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {submitting
                  ? 'Sending...'
                  : emailConfigured
                  ? 'Send Message'
                  : 'Send Message (Email Service Required)'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
```

### 27. `/src/pages/AdminPage.tsx`
```tsx
import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  GripVertical,
  ImagePlus,
  LogOut,
  Plus,
  Save,
  Star,
  Trash2,
} from 'lucide-react';
import {
  deleteUploadedFile,
  savePortfolio,
  uploadOriginalPhoto,
} from '../services/portfolioService';
import type {
  PhotoItem,
  PortfolioData,
  ProjectItem,
  StorageStatus,
} from '../types/portfolio';
import type { AppRoute } from '../components/Header';

interface AdminPageProps {
  portfolio: PortfolioData;
  status: StorageStatus;
  adminToken: string | null;
  serverConnected: boolean;
  onPortfolioSaved: (updated: PortfolioData) => void;
  onLogout: () => void;
  onNavigate: (route: AppRoute) => void;
}

type AdminTab = 'projects' | 'hero' | 'about' | 'contact';

export function AdminPage({
  portfolio,
  status,
  adminToken,
  serverConnected,
  onPortfolioSaved,
  onLogout,
  onNavigate,
}: AdminPageProps) {
  const [draft, setDraft] = useState<PortfolioData>(() =>
    JSON.parse(JSON.stringify(portfolio)) as PortfolioData
  );
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    () => portfolio.projects[0]?.id ?? ''
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [draggedPhotoId, setDraggedPhotoId] = useState<string | null>(null);
  const [confirmDeleteProjectId, setConfirmDeleteProjectId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const heroInputRef = useRef<HTMLInputElement | null>(null);
  const portraitInputRef = useRef<HTMLInputElement | null>(null);

  const activeProject =
    draft.projects.find((p) => p.id === selectedProjectId) ?? draft.projects[0] ?? null;

  const updateDraft = (updater: (prev: PortfolioData) => PortfolioData) => {
    setDraft((prev) => updater(prev));
    setDirty(true);
    setNotice(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const saved = await savePortfolio(draft, adminToken, serverConnected);
      setDraft(JSON.parse(JSON.stringify(saved)) as PortfolioData);
      onPortfolioSaved(saved);
      setDirty(false);
      setNotice({
        type: 'success',
        text: serverConnected
          ? '모든 변경 사항이 서버에 저장되었습니다.'
          : '로컬 미리보기 저장소에 변경 사항이 반영되었습니다.',
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : '저장 중 오류가 발생했습니다.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCreateProject = () => {
    const nextNum = String(draft.projects.length + 1).padStart(2, '0');
    const newId = `series-${Date.now()}`;
    const newProject: ProjectItem = {
      id: newId,
      number: nextNum,
      title: 'Untitled Series',
      year: String(new Date().getFullYear()),
      category: 'Fine Art Photography',
      description: '',
      coverPhotoId: null,
      photos: [],
    };
    updateDraft((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
    setSelectedProjectId(newId);
  };

  const handleDeleteProject = async (projectId: string) => {
    const target = draft.projects.find((p) => p.id === projectId);
    if (target) {
      for (const photo of target.photos) {
        await deleteUploadedFile(photo.filename, adminToken, serverConnected);
      }
    }
    const remaining = draft.projects.filter((p) => p.id !== projectId);
    updateDraft((prev) => ({
      ...prev,
      projects: remaining,
    }));
    setConfirmDeleteProjectId(null);
    if (selectedProjectId === projectId) {
      setSelectedProjectId(remaining[0]?.id ?? '');
    }
  };

  const updateActiveProject = (patch: Partial<ProjectItem>) => {
    if (!activeProject) return;
    updateDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === activeProject.id ? { ...p, ...patch } : p
      ),
    }));
  };

  const handleUploadProjectPhotos = async (files: FileList | File[]) => {
    if (!activeProject) return;
    const fileList = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (fileList.length === 0) return;

    setUploading(true);
    setNotice(null);
    try {
      const uploaded: PhotoItem[] = [];
      for (const file of fileList) {
        const item = await uploadOriginalPhoto(file, adminToken, serverConnected);
        uploaded.push(item);
      }
      updateDraft((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => {
          if (p.id !== activeProject.id) return p;
          const merged = [...p.photos, ...uploaded];
          return {
            ...p,
            coverPhotoId: p.coverPhotoId ?? uploaded[0]?.id ?? null,
            photos: merged,
          };
        }),
      }));
      setNotice({
        type: 'success',
        text: `${uploaded.length}장의 원본 사진이 업로드되었습니다. 상단 "변경 사항 저장" 버튼을 눌러 확정하세요.`,
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : '사진 업로드 중 오류가 발생했습니다.',
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handlePhotoDropOnZone = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await handleUploadProjectPhotos(e.dataTransfer.files);
    }
  };

  const reorderProjectPhotos = (sourceId: string, targetId: string) => {
    if (!activeProject || sourceId === targetId) return;
    const list = [...activeProject.photos];
    const fromIdx = list.findIndex((p) => p.id === sourceId);
    const toIdx = list.findIndex((p) => p.id === targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    updateActiveProject({ photos: list });
  };

  const movePhotoStep = (index: number, delta: -1 | 1) => {
    if (!activeProject) return;
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= activeProject.photos.length) return;
    const list = [...activeProject.photos];
    const [moved] = list.splice(index, 1);
    list.splice(nextIdx, 0, moved);
    updateActiveProject({ photos: list });
  };

  const updatePhotoMeta = (photoId: string, patch: Partial<PhotoItem>) => {
    if (!activeProject) return;
    updateActiveProject({
      photos: activeProject.photos.map((photo) =>
        photo.id === photoId ? { ...photo, ...patch } : photo
      ),
    });
  };

  const deletePhoto = async (photo: PhotoItem) => {
    if (!activeProject) return;
    await deleteUploadedFile(photo.filename, adminToken, serverConnected);
    const nextPhotos = activeProject.photos.filter((p) => p.id !== photo.id);
    const nextCover =
      activeProject.coverPhotoId === photo.id
        ? nextPhotos[0]?.id ?? null
        : activeProject.coverPhotoId;
    updateActiveProject({
      photos: nextPhotos,
      coverPhotoId: nextCover,
    });
  };

  const handleUploadHero = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadOriginalPhoto(file, adminToken, serverConnected);
      updateDraft((prev) => ({ ...prev, heroPhoto: uploaded }));
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : '대표 사진 업로드에 실패했습니다.',
      });
    } finally {
      setUploading(false);
      if (heroInputRef.current) heroInputRef.current.value = '';
    }
  };

  const handleUploadPortrait = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadOriginalPhoto(file, adminToken, serverConnected);
      updateDraft((prev) => ({
        ...prev,
        about: { ...prev.about, portraitPhoto: uploaded },
      }));
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : '프로필 사진 업로드에 실패했습니다.',
      });
    } finally {
      setUploading(false);
      if (portraitInputRef.current) portraitInputRef.current.value = '';
    }
  };

  const allUploadedPhotos = draft.projects.flatMap((p) =>
    p.photos.map((photo) => ({ projectTitle: `${p.number}. ${p.title}`, photo }))
  );

  return (
    <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-24">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#B5A38D]/40">
        <div>
          <p className="font-sans-en text-[10px] tracking-[0.28em] uppercase text-[#817568]">
            Studio Management
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl text-[#302B27]">
            Archive Curation
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-serif-kr text-xs text-[#817568]">
            <span>저장 상태: {status.storageLabel}</span>
            <span aria-hidden="true">·</span>
            <span>
              이메일 문의:{' '}
              {status.emailConfigured
                ? `연결됨 (${status.emailProviderLabel})`
                : '미연결 (Contact 온라인 전송 비활성)'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="px-4 py-2.5 border border-[#B5A38D]/60 text-[#302B27] hover:border-[#302B27] font-sans-en text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer"
          >
            View Site
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving || uploading}
            className={`inline-flex items-center gap-2 px-5 py-2.5 font-sans-en text-[10px] tracking-[0.22em] uppercase transition-colors cursor-pointer ${
              dirty
                ? 'bg-[#302B27] text-[#F0EEE9] hover:bg-[#302B27]/90'
                : 'bg-[#E4DACB] text-[#302B27] hover:bg-[#E4DACB]/80'
            }`}
          >
            <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{saving ? 'Saving...' : dirty ? '변경 사항 저장' : '저장됨'}</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[#817568] hover:text-[#302B27] font-sans-en text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      {notice && (
        <div
          role="status"
          className={`mt-6 p-4 border font-serif-kr text-sm ${
            notice.type === 'success'
              ? 'bg-[#E4DACB]/60 border-[#B5A38D] text-[#302B27]'
              : 'bg-[#F0EEE9] border-[#7B3B32] text-[#7B3B32]'
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-6 border-b border-[#B5A38D]/30">
        {(
          [
            { id: 'projects', label: '작품 및 프로젝트' },
            { id: 'hero', label: '메인 대표 사진' },
            { id: 'about', label: '작가 소개 및 이력' },
            { id: 'contact', label: '연락처 설정' },
          ] as Array<{ id: AdminTab; label: string }>
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 font-serif-kr text-sm border-b-2 transition-colors cursor-pointer ${
                active
                  ? 'border-[#302B27] text-[#302B27] font-medium'
                  : 'border-transparent text-[#817568] hover:text-[#302B27]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'projects' && (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-sans-en text-[11px] tracking-[0.22em] uppercase text-[#817568]">
                Projects ({draft.projects.length})
              </h2>
              <button
                type="button"
                onClick={handleCreateProject}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#302B27] text-[#302B27] hover:bg-[#302B27] hover:text-[#F0EEE9] font-serif-kr text-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>새 프로젝트</span>
              </button>
            </div>

            <div className="space-y-2">
              {draft.projects.map((proj) => {
                const isSelected = proj.id === activeProject?.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedProjectId(proj.id)}
                    className={`w-full text-left p-4 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#E4DACB]/70 border-[#302B27]'
                        : 'bg-transparent border-[#B5A38D]/35 hover:border-[#B5A38D]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xl text-[#302B27]">
                        {proj.number}. {proj.title}
                      </span>
                      <span className="font-sans-en text-[10px] tracking-[0.16em] text-[#817568] tabular-nums">
                        {proj.photos.length}장
                      </span>
                    </div>
                    <p className="mt-1 font-sans-en text-[10px] tracking-[0.16em] uppercase text-[#817568] truncate">
                      {proj.category}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-10">
            {activeProject ? (
              <>
                <section className="p-6 sm:p-8 border border-[#B5A38D]/40 bg-[#E4DACB]/25 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#B5A38D]/30">
                    <h2 className="font-display text-2xl text-[#302B27]">
                      프로젝트 정보 수정
                    </h2>
                    {draft.projects.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteProjectId(activeProject.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-serif-kr text-[#7B3B32] hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>프로젝트 삭제</span>
                      </button>
                    )}
                  </div>

                  {confirmDeleteProjectId === activeProject.id && (
                    <div className="p-4 border border-[#7B3B32]/50 bg-[#F0EEE9] flex flex-wrap items-center justify-between gap-3">
                      <p className="font-serif-kr text-xs text-[#302B27]">
                        &ldquo;{activeProject.title}&rdquo; 프로젝트와 포함된 사진들을 삭제하시겠습니까?
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteProjectId(null)}
                          className="px-3 py-1.5 text-xs font-serif-kr text-[#817568] cursor-pointer"
                        >
                          취소
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(activeProject.id)}
                          className="px-3 py-1.5 text-xs font-serif-kr bg-[#7B3B32] text-[#F0EEE9] cursor-pointer"
                        >
                          삭제 확인
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-6 gap-5">
                    <div className="sm:col-span-1">
                      <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                        번호
                      </label>
                      <input
                        type="text"
                        value={activeProject.number}
                        onChange={(e) => updateActiveProject({ number: e.target.value })}
                        className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2 text-sm text-[#302B27]"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                        프로젝트 제목
                      </label>
                      <input
                        type="text"
                        value={activeProject.title}
                        onChange={(e) => updateActiveProject({ title: e.target.value })}
                        className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2 text-sm text-[#302B27]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                        제작 연도
                      </label>
                      <input
                        type="text"
                        value={activeProject.year}
                        onChange={(e) => updateActiveProject({ year: e.target.value })}
                        className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2 text-sm text-[#302B27]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                      분류 (Category)
                    </label>
                    <input
                      type="text"
                      value={activeProject.category}
                      onChange={(e) => updateActiveProject({ category: e.target.value })}
                      className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2 text-sm text-[#302B27]"
                    />
                  </div>

                  <div>
                    <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                      작품 기획 의도 및 설명문
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.description}
                      onChange={(e) => updateActiveProject({ description: e.target.value })}
                      className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2 font-serif-kr text-sm text-[#302B27]"
                    />
                  </div>
                </section>

                <section>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handlePhotoDropOnZone}
                    className="border border-dashed border-[#B5A38D] bg-[#E4DACB]/20 p-8 text-center"
                  >
                    <ImagePlus
                      className="w-7 h-7 mx-auto text-[#817568]"
                      strokeWidth={1.3}
                    />
                    <p className="mt-3 font-serif-kr text-sm text-[#302B27]">
                      여러 장의 원본 사진을 이곳에 드래그하거나 선택하여 업로드하세요
                    </p>
                    <p className="mt-1 font-serif-kr text-xs text-[#817568]">
                      AI 보정·필터·임의 크롭 없이 업로드한 원본 비율과 화질 그대로 전시됩니다.
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        if (e.target.files) {
                          void handleUploadProjectPhotos(e.target.files);
                        }
                      }}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-5 px-6 py-2.5 bg-[#302B27] text-[#F0EEE9] font-serif-kr text-xs tracking-wider hover:bg-[#302B27]/90 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      {uploading ? '원본 사진 업로드 중...' : '사진 파일 선택 (다중 선택 가능)'}
                    </button>
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif-kr text-sm font-medium text-[#302B27]">
                      등록된 사진 목록 ({activeProject.photos.length}장)
                    </h3>
                    <span className="font-serif-kr text-xs text-[#817568]">
                      카드를 드래그하거나 화살표로 순서를 변경할 수 있습니다
                    </span>
                  </div>

                  {activeProject.photos.length === 0 ? (
                    <div className="p-10 border border-[#B5A38D]/30 text-center font-serif-kr text-sm text-[#817568]">
                      아직 업로드된 사진이 없습니다. 위 영역에서 사진을 추가해 주세요.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {activeProject.photos.map((photo, index) => {
                        const isCover = activeProject.coverPhotoId === photo.id;
                        const isHero = draft.heroPhoto?.id === photo.id;

                        return (
                          <div
                            key={photo.id}
                            draggable
                            onDragStart={() => setDraggedPhotoId(photo.id)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => {
                              if (draggedPhotoId) {
                                reorderProjectPhotos(draggedPhotoId, photo.id);
                                setDraggedPhotoId(null);
                              }
                            }}
                            className="p-4 border border-[#B5A38D]/45 bg-[#F0EEE9] grid grid-cols-1 sm:grid-cols-12 gap-5 items-start"
                          >
                            <div className="sm:col-span-4 bg-[#E4DACB]/40 p-2 flex items-center justify-center">
                              <img
                                src={photo.url}
                                alt={photo.alt || photo.title}
                                referrerPolicy="no-referrer"
                                className="max-h-56 w-auto h-auto object-contain block"
                              />
                            </div>

                            <div className="sm:col-span-8 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#B5A38D]/25">
                                <div className="flex items-center gap-2 text-xs text-[#817568]">
                                  <GripVertical
                                    className="w-4 h-4 cursor-grab"
                                    strokeWidth={1.5}
                                  />
                                  <span className="font-sans-en tabular-nums">
                                    #{String(index + 1).padStart(2, '0')} · {photo.width}×
                                    {photo.height}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={index === 0}
                                    onClick={() => movePhotoStep(index, -1)}
                                    className="p-1.5 border border-[#B5A38D]/40 text-[#302B27] disabled:opacity-30 cursor-pointer"
                                    aria-label="위로 이동"
                                  >
                                    <ArrowUp className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={index === activeProject.photos.length - 1}
                                    onClick={() => movePhotoStep(index, 1)}
                                    className="p-1.5 border border-[#B5A38D]/40 text-[#302B27] disabled:opacity-30 cursor-pointer"
                                    aria-label="아래로 이동"
                                  >
                                    <ArrowDown className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block font-serif-kr text-[11px] text-[#817568] mb-1">
                                    사진 제목
                                  </label>
                                  <input
                                    type="text"
                                    value={photo.title}
                                    onChange={(e) =>
                                      updatePhotoMeta(photo.id, { title: e.target.value })
                                    }
                                    className="w-full bg-transparent border border-[#B5A38D]/50 px-2.5 py-1.5 text-sm text-[#302B27]"
                                  />
                                </div>
                                <div>
                                  <label className="block font-serif-kr text-[11px] text-[#817568] mb-1">
                                    대체 텍스트 (Alt)
                                  </label>
                                  <input
                                    type="text"
                                    value={photo.alt}
                                    onChange={(e) =>
                                      updatePhotoMeta(photo.id, { alt: e.target.value })
                                    }
                                    className="w-full bg-transparent border border-[#B5A38D]/50 px-2.5 py-1.5 text-sm text-[#302B27]"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block font-serif-kr text-[11px] text-[#817568] mb-1">
                                  사진 설명문 (캡션)
                                </label>
                                <input
                                  type="text"
                                  value={photo.caption}
                                  onChange={(e) =>
                                    updatePhotoMeta(photo.id, { caption: e.target.value })
                                  }
                                  placeholder="작품에 대한 간단한 메모나 설명"
                                  className="w-full bg-transparent border border-[#B5A38D]/50 px-2.5 py-1.5 font-serif-kr text-sm text-[#302B27]"
                                />
                              </div>

                              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateActiveProject({ coverPhotoId: photo.id })
                                    }
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-serif-kr border transition-colors cursor-pointer ${
                                      isCover
                                        ? 'bg-[#302B27] text-[#F0EEE9] border-[#302B27]'
                                        : 'border-[#B5A38D]/60 text-[#302B27] hover:border-[#302B27]'
                                    }`}
                                  >
                                    {isCover ? (
                                      <Check className="w-3 h-3" />
                                    ) : (
                                      <Star className="w-3 h-3" />
                                    )}
                                    <span>
                                      {isCover ? '프로젝트 대표 사진' : '대표 사진으로 지정'}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateDraft((prev) => ({
                                        ...prev,
                                        heroPhoto: photo,
                                      }))
                                    }
                                    className={`px-3 py-1.5 text-xs font-serif-kr border transition-colors cursor-pointer ${
                                      isHero
                                        ? 'bg-[#B5A38D] text-[#302B27] border-[#B5A38D]'
                                        : 'border-[#B5A38D]/60 text-[#817568] hover:text-[#302B27]'
                                    }`}
                                  >
                                    {isHero ? '메인 홈 대표 사진' : '홈 대표로 지정'}
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => void deletePhoto(photo)}
                                  className="inline-flex items-center gap-1 text-xs font-serif-kr text-[#7B3B32] hover:underline cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>삭제</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </>
            ) : (
              <p className="font-serif-kr text-sm text-[#817568]">
                왼쪽에서 프로젝트를 선택하거나 새 프로젝트를 생성해 주세요.
              </p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'hero' && (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl text-[#302B27]">
              메인 홈페이지 대표 사진
            </h2>
            <p className="font-serif-kr text-sm text-[#817568] leading-relaxed">
              첫 화면 오른쪽에 크게 전시되는 대표 사진입니다. 원본 비율 그대로 표시되며 사진 위에 어떠한 글자나 필터도 덧입히지 않습니다.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={heroInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadHero}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => heroInputRef.current?.click()}
                className="px-5 py-2.5 bg-[#302B27] text-[#F0EEE9] font-serif-kr text-xs cursor-pointer"
              >
                {uploading ? '업로드 중...' : '새 대표 사진 업로드'}
              </button>
              {draft.heroPhoto && (
                <button
                  type="button"
                  onClick={() => updateDraft((prev) => ({ ...prev, heroPhoto: null }))}
                  className="px-4 py-2.5 border border-[#B5A38D] text-[#7B3B32] font-serif-kr text-xs cursor-pointer"
                >
                  대표 사진 비우기
                </button>
              )}
            </div>

            {allUploadedPhotos.length > 0 && (
              <div className="pt-6 border-t border-[#B5A38D]/30">
                <p className="font-serif-kr text-xs text-[#817568] mb-3">
                  또는 갤러리에 업로드된 작품 중 선택:
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {allUploadedPhotos.map(({ projectTitle, photo }) => {
                    const selected = draft.heroPhoto?.id === photo.id;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => updateDraft((prev) => ({ ...prev, heroPhoto: photo }))}
                        className={`p-1 border text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#302B27] bg-[#E4DACB]/70'
                            : 'border-[#B5A38D]/40 hover:border-[#302B27]'
                        }`}
                        title={`${projectTitle} - ${photo.title}`}
                      >
                        <img
                          src={photo.url}
                          alt={photo.alt || photo.title}
                          className="w-full h-24 object-contain bg-[#F0EEE9]"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            {draft.heroPhoto ? (
              <div className="p-4 border border-[#B5A38D]/40 bg-[#E4DACB]/25">
                <img
                  src={draft.heroPhoto.url}
                  alt={draft.heroPhoto.alt || 'Hero Preview'}
                  className="w-full h-auto block"
                />
              </div>
            ) : (
              <div className="aspect-[4/5] border border-[#B5A38D]/40 bg-[#E4DACB]/40 flex items-center justify-center font-serif-kr text-sm text-[#817568]">
                현재 임시 이미지 영역이 표시되고 있습니다.
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'about' && (
        <div className="mt-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="font-serif-kr text-base font-medium text-[#302B27]">
                작가 프로필 사진
              </h2>
              {draft.about.portraitPhoto ? (
                <img
                  src={draft.about.portraitPhoto.url}
                  alt="작가 프로필"
                  className="w-full h-auto border border-[#B5A38D]/40"
                />
              ) : (
                <div className="aspect-[3/4] border border-[#B5A38D]/40 bg-[#E4DACB]/40 flex items-center justify-center font-serif-kr text-xs text-[#817568]">
                  프로필 사진 미등록
                </div>
              )}
              <div className="flex gap-2">
                <input
                  ref={portraitInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadPortrait}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => portraitInputRef.current?.click()}
                  className="px-4 py-2 bg-[#302B27] text-[#F0EEE9] font-serif-kr text-xs cursor-pointer"
                >
                  프로필 사진 업로드
                </button>
                {draft.about.portraitPhoto && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        about: { ...prev.about, portraitPhoto: null },
                      }))
                    }
                    className="px-3 py-2 border border-[#B5A38D] text-[#7B3B32] font-serif-kr text-xs cursor-pointer"
                  >
                    제거
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-serif-kr text-base font-medium text-[#302B27]">
                작가 소개 문구 (줄바꿈으로 문단 구분)
              </h2>
              <textarea
                rows={6}
                value={draft.about.statementParagraphs.join('\n\n')}
                onChange={(e) => {
                  const paragraphs = e.target.value
                    .split(/\n{2,}/)
                    .map((s) => s.trim())
                    .filter(Boolean);
                  updateDraft((prev) => ({
                    ...prev,
                    about: { ...prev.about, statementParagraphs: paragraphs },
                  }));
                }}
                className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 p-4 font-serif-kr text-sm text-[#302B27] leading-relaxed"
              />
            </div>
          </div>

          <div className="pt-8 border-t border-[#B5A38D]/35 grid grid-cols-1 md:grid-cols-2 gap-8">
            {draft.about.sections.map((section, sIdx) => (
              <div key={section.id} className="p-5 border border-[#B5A38D]/40 space-y-3">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif-kr text-sm font-medium text-[#302B27]">
                    {section.titleKo}
                  </h3>
                  <span className="font-sans-en text-[10px] tracking-[0.2em] uppercase text-[#817568]">
                    {section.titleEn}
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={section.items.join('\n')}
                  placeholder="한 줄에 하나의 이력 또는 역량을 입력하세요"
                  onChange={(e) => {
                    const nextItems = e.target.value
                      .split('\n')
                      .map((line) => line.trim())
                      .filter(Boolean);
                    updateDraft((prev) => ({
                      ...prev,
                      about: {
                        ...prev.about,
                        sections: prev.about.sections.map((sec, idx) =>
                          idx === sIdx ? { ...sec, items: nextItems } : sec
                        ),
                      },
                    }));
                  }}
                  className="w-full bg-[#F0EEE9] border border-[#B5A38D]/45 p-3 font-serif-kr text-xs text-[#302B27] leading-relaxed"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'contact' && (
        <div className="mt-10 max-w-2xl space-y-6">
          <h2 className="font-display text-3xl text-[#302B27]">연락처 정보 관리</h2>
          <p className="font-serif-kr text-sm text-[#817568]">
            CONTACT 페이지 및 모든 페이지 하단 푸터에 노출되는 실제 연락처입니다. 입력하지 않은 항목은 비워진 상태로 표시됩니다.
          </p>

          <div className="space-y-5 pt-2">
            <div>
              <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                이메일 주소
              </label>
              <input
                type="email"
                value={draft.contact.email}
                placeholder="photographer@example.com"
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, email: e.target.value },
                  }))
                }
                className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2.5 text-sm text-[#302B27]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                  인스타그램 아이디
                </label>
                <input
                  type="text"
                  value={draft.contact.instagramHandle}
                  placeholder="@handle"
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, instagramHandle: e.target.value },
                    }))
                  }
                  className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2.5 text-sm text-[#302B27]"
                />
              </div>
              <div>
                <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                  인스타그램 링크 URL
                </label>
                <input
                  type="url"
                  value={draft.contact.instagramUrl}
                  placeholder="https://instagram.com/..."
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, instagramUrl: e.target.value },
                    }))
                  }
                  className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2.5 text-sm text-[#302B27]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                  연락처
                </label>
                <input
                  type="text"
                  value={draft.contact.phone}
                  placeholder="연락처를 입력하세요"
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, phone: e.target.value },
                    }))
                  }
                  className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2.5 text-sm text-[#302B27]"
                />
              </div>
              <div>
                <label className="block font-serif-kr text-xs text-[#817568] mb-1.5">
                  활동 지역 (Location)
                </label>
                <input
                  type="text"
                  value={draft.contact.location}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, location: e.target.value },
                    }))
                  }
                  className="w-full bg-[#F0EEE9] border border-[#B5A38D]/50 px-3 py-2.5 text-sm text-[#302B27]"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```
