// 把仓库当前的 commit 写进 docs/index.json，供 DSH 以 git 源安装。
//
// 三种取值方式（按顺序尝试）：
//   1) 命令行参数：node update-commit.mjs <40位commit>
//      适合用 GitHub 网页上传、从提交历史里复制 SHA 的情况。
//   2) git rev-parse HEAD（本机装了 git 且在 PATH 里时）。
//   3) 直接读 .git 目录里的引用（不依赖 git 命令）。
//
// 只改 docs/index.json 里的 commit 字段，其余内容原样保留。

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const indexPath = resolve(here, 'docs', 'index.json');
const SHA_RE = /^[0-9a-f]{40}$/;

function fromArg() {
  const arg = (process.argv[2] || '').trim().toLowerCase();
  return SHA_RE.test(arg) ? arg : null;
}

// 常见的 git 安装位置（Windows 上经常不在 PATH 里）
const GIT_CANDIDATES = [
  'git',
  'C:\\Program Files\\Git\\cmd\\git.exe',
  'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
  join(process.env.LOCALAPPDATA || '', 'Programs', 'Git', 'cmd', 'git.exe'),
];

function fromGit() {
  for (const exe of GIT_CANDIDATES) {
    try {
      const r = spawnSync(exe, ['rev-parse', 'HEAD'], { cwd: here, encoding: 'utf8' });
      if (r.status === 0) {
        const sha = (r.stdout || '').trim().toLowerCase();
        if (SHA_RE.test(sha)) return { sha, via: exe };
      }
    } catch {
      // 这个候选不可用，试下一个
    }
  }
  return null;
}

// 不依赖 git 命令：解析 .git/HEAD -> refs/... 或 packed-refs
function fromGitDir() {
  const gitDir = join(here, '.git');
  const headPath = join(gitDir, 'HEAD');
  if (!existsSync(headPath)) return null;

  const head = readFileSync(headPath, 'utf8').trim();
  if (SHA_RE.test(head.toLowerCase())) return { sha: head.toLowerCase(), via: '.git/HEAD' };

  const m = /^ref:\s*(.+)$/.exec(head);
  if (!m) return null;
  const ref = m[1].trim();

  const looseRef = join(gitDir, ...ref.split('/'));
  if (existsSync(looseRef)) {
    const sha = readFileSync(looseRef, 'utf8').trim().toLowerCase();
    if (SHA_RE.test(sha)) return { sha, via: looseRef };
  }

  const packedPath = join(gitDir, 'packed-refs');
  if (existsSync(packedPath)) {
    for (const line of readFileSync(packedPath, 'utf8').split(/\r?\n/)) {
      const parts = line.trim().split(/\s+/);
      if (parts.length === 2 && parts[1] === ref && SHA_RE.test(parts[0].toLowerCase())) {
        return { sha: parts[0].toLowerCase(), via: packedPath };
      }
    }
  }
  return null;
}

const found = fromArg()
  ? { sha: fromArg(), via: '命令行参数' }
  : (fromGit() ?? fromGitDir());

if (!found) {
  console.error('找不到 commit。请二选一：');
  console.error('  a) 在仓库目录里先 git commit，再运行本脚本；');
  console.error('  b) 从 GitHub 提交页面复制 40 位 SHA，执行：');
  console.error('     node update-commit.mjs <sha>');
  console.error('     （也可以把这个 SHA 拖到「3-填commit.cmd」图标上）');
  process.exit(1);
}

const commit = found.sha;
const raw = readFileSync(indexPath, 'utf8');
const index = JSON.parse(raw);

let updated = 0;
for (const plugin of index.plugins ?? []) {
  for (const version of plugin.versions ?? []) {
    if (version.source?.type === 'git') {
      version.source.commit = commit;
      updated += 1;
    }
  }
}
if (updated === 0) {
  console.error('index.json 里没有 source.type = "git" 的版本，未做修改。');
  process.exit(1);
}

// 保持两空格缩进的 JSON 排版，方便在 GitHub 上审阅差异
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n', 'utf8');

const repoUrl = index.plugins?.[0]?.versions?.[0]?.source?.url ?? '(未填写仓库地址)';
const version = index.plugins?.[0]?.versions?.[0]?.version ?? '?';
console.log(`已把 commit ${commit.slice(0, 7)} 写入 docs/index.json（来源：${found.via}）`);
console.log('');
console.log('DSH 安装 spec：');
console.log(`  git+${repoUrl}.git#${commit}`);
console.log(`  版本：${version}`);
console.log('');
console.log('下一步：把 docs/index.json 一起提交/推送，然后等 GitHub Pages 生效。');
