#!/bin/bash
# ═══════════════════════════════════════════════════════════════
# ImageTools — 一键发布到 Vercel 生产环境
# ═══════════════════════════════════════════════════════════════
# 用法:
#   ./scripts/deploy.sh          # 完整流程: 检查→构建→部署
#   ./scripts/deploy.sh --skip-build  # 跳过本地构建，直接部署
#   ./scripts/deploy.sh --dry-run     # 只做检查和构建，不实际部署
#   ./scripts/deploy.sh --force       # 跳过所有确认提示
# ═══════════════════════════════════════════════════════════════

set -euo pipefail

# ── 颜色输出 ──
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

info()  { echo -e "${BLUE}ℹ${NC}  $1"; }
ok()    { echo -e "${GREEN}✅${NC} $1"; }
warn()  { echo -e "${YELLOW}⚠${NC}  $1"; }
fail()  { echo -e "${RED}❌${NC} $1"; exit 1; }
step()  { echo -e "\n${CYAN}${BOLD}──▶ $1 ──${NC}"; }

# ── 解析参数 ──
SKIP_BUILD=false
DRY_RUN=false
FORCE=false

for arg in "$@"; do
  case "$arg" in
    --skip-build) SKIP_BUILD=true ;;
    --dry-run)    DRY_RUN=true ;;
    --force)      FORCE=true ;;
    -h|--help)
      echo "Usage: ./scripts/deploy.sh [--skip-build] [--dry-run] [--force]"
      echo ""
      echo "  --skip-build   Skip local build, deploy directly"
      echo "  --dry-run      Build only, don't deploy"
      echo "  --force        Skip confirmation prompts"
      exit 0
      ;;
    *) warn "Unknown argument: $arg" ;;
  esac
done

cd "$(dirname "$0")/.."
PROJECT_DIR="$(pwd)"

echo ""
echo -e "${BOLD}╔══════════════════════════════════════════╗${NC}"
echo -e "${BOLD}║   🚀 ImageTools — Vercel 一键部署        ║${NC}"
echo -e "${BOLD}╚══════════════════════════════════════════╝${NC}"
echo ""

# ─────────────────────────────────────────────
# Step 1: 前置检查
# ─────────────────────────────────────────────
step "1/5 前置检查"

# 检查 Node.js
if ! command -v node &>/dev/null; then
  fail "Node.js 未安装"
fi
info "Node.js: $(node -v)"

# 检查 npm 依赖
if [ ! -d "node_modules" ]; then
  step "1b 安装依赖"
  npm install
  ok "依赖安装完成"
fi

# 检查 Vercel CLI
if ! command -v vercel &>/dev/null; then
  warn "Vercel CLI 未安装，正在安装..."
  npm install -g vercel
fi
info "Vercel CLI: $(vercel --version 2>/dev/null | head -1)"

# 检查 Vercel 登录状态
if ! vercel whoami &>/dev/null; then
  fail "未登录 Vercel，请先运行: vercel login"
fi
info "Vercel 账号: $(vercel whoami 2>/dev/null)"

# 检查 git 状态
if command -v git &>/dev/null && [ -d ".git" ]; then
  if [ -n "$(git status --porcelain 2>/dev/null)" ]; then
    CHANGED=$(git status --porcelain | wc -l | tr -d ' ')
    warn "有 ${CHANGED} 个未提交的文件变更"
    if [ "$FORCE" = false ] && [ -t 0 ]; then
      read -p "   继续部署？(y/N) " -n 1 -r
      echo
      [[ ! $REPLY =~ ^[Yy]$ ]] && { info "已取消"; exit 0; }
    else
      info "非交互模式或 --force，自动继续"
    fi
  else
    ok "Git 工作区干净"
  fi
fi

# ─────────────────────────────────────────────
# Step 2: TypeScript 类型检查
# ─────────────────────────────────────────────
step "2/5 TypeScript 类型检查"

if npx tsc --noEmit 2>&1; then
  ok "TypeScript 类型检查通过"
else
  TSC_EXIT=$?
  fail "TypeScript 类型检查失败 (exit: ${TSC_EXIT})，请修复后再部署"
fi

# ─────────────────────────────────────────────
# Step 3: 本地构建验证
# ─────────────────────────────────────────────
if [ "$SKIP_BUILD" = false ]; then
  step "3/5 本地构建验证"

  # 清理旧构建
  info "清理旧构建产物..."
  npm run clean 2>/dev/null || rm -rf .next out public/og-image*.png public/og-image*.svg

  # 构建 (prebuild 会自动生成 OG 图片)
  info "开始构建 (含 OG 图片生成)..."
  START_TIME=$(date +%s)

  if npm run build 2>&1; then
    END_TIME=$(date +%s)
    BUILD_TIME=$((END_TIME - START_TIME))
    ok "构建成功 (耗时 ${BUILD_TIME}s)"
  else
    fail "构建失败，请检查错误日志"
  fi

  # 统计页面数
  PAGE_COUNT=$(find out -name "*.html" 2>/dev/null | wc -l | tr -d ' ')
  if [ "$PAGE_COUNT" -gt 0 ]; then
    ok "生成 ${PAGE_COUNT} 个静态页面"
  else
    warn "未找到 HTML 文件，构建可能异常"
  fi

  # 检查关键文件
  CRITICAL_FILES=(
    "out/index.html"
    "out/robots.txt"
    "out/sitemap.xml"
    "out/en/index.html"
  )
  for f in "${CRITICAL_FILES[@]}"; do
    if [ -f "$f" ]; then
      ok "  ✓ $f"
    else
      warn "  ✗ $f 缺失"
    fi
  done
else
  step "3/5 跳过本地构建 (--skip-build)"
fi

# ─────────────────────────────────────────────
# Step 4: 确认部署
# ─────────────────────────────────────────────
step "4/5 部署确认"

if [ "$DRY_RUN" = true ]; then
  ok "--dry-run 模式，跳过部署"
  echo ""
  echo -e "${GREEN}${BOLD}✅ 干跑完成！构建验证通过，可以正式部署。${NC}"
  echo -e "   运行 ${CYAN}./scripts/deploy.sh${NC} 正式部署"
  exit 0
fi

if [ "$FORCE" = false ] && [ -t 0 ]; then
  echo ""
  echo -e "${YELLOW}即将部署到 Vercel 生产环境:${NC}"
  echo -e "  项目: ${BOLD}image-tools${NC}"
  echo -e "  域名: ${BOLD}image.toolconv.com${NC}"
  echo -e "  页面: ${BOLD}${PAGE_COUNT:-N/A}${NC} 个静态页面"
  echo ""
  read -p "确认部署到生产环境？(y/N) " -n 1 -r
  echo
  [[ ! $REPLY =~ ^[Yy]$ ]] && { info "已取消部署"; exit 0; }
fi

# ─────────────────────────────────────────────
# Step 5: 部署到 Vercel
# ─────────────────────────────────────────────
step "5/5 部署到 Vercel"

DEPLOY_START=$(date +%s)

# --prod: 部署到生产环境
# --yes:  自动确认（不交互）
# --archive=tgz: 用 tar 打包上传（避免大项目 OOM/超上传限额）
info "执行: vercel --prod --yes --archive=tgz"

if vercel --prod --yes --archive=tgz 2>&1; then
  DEPLOY_END=$(date +%s)
  DEPLOY_TIME=$((DEPLOY_END - DEPLOY_START))
  ok "部署成功 (耗时 ${DEPLOY_TIME}s)"
else
  fail "部署失败，请检查 Vercel 日志"
fi

# ─────────────────────────────────────────────
# 完成
# ─────────────────────────────────────────────
echo ""
echo -e "${GREEN}${BOLD}╔══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}${BOLD}║     🎉 部署完成！                        ║${NC}"
echo -e "${GREEN}${BOLD}╚══════════════════════════════════════════╝${NC}"
echo ""
echo -e "  🌐 生产地址:  ${CYAN}https://image.toolconv.com${NC}"
echo -e "  📊 页面数量:  ${PAGE_COUNT:-N/A}"
echo -e "  ⏱  构建耗时:  ${BUILD_TIME:-N/A}s"
echo -e "  🚀 部署耗时:  ${DEPLOY_TIME}s"
echo ""
echo -e "  ${BOLD}后续检查:${NC}"
echo -e "    1. 访问 https://image.toolconv.com 确认首页正常"
echo -e "    2. 测试工具页: https://image.toolconv.com/en/tools/compress"
echo -e "    3. 测试转换页: https://image.toolconv.com/en/convert/png-to-webp"
echo -e "    4. 检查 sitemap: https://image.toolconv.com/sitemap.xml"
echo -e "    5. 检查 robots: https://image.toolconv.com/robots.txt"
echo ""
