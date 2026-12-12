# 发布到 DSH 插件市场（GitHub 直发）

DSH 没有官方投稿入口：所谓「上市场」，就是你把插件放到一个可公开访问的地址，
再让用户把自己的 DSH 指向这个地址。本仓库用的是**最省事、零成本**的做法：

- 代码放在本 GitHub 仓库（`main` 分支根目录）
- 索引 `docs/index.json` 用 GitHub Pages 发布
- 别人在 DSH 里添加这个索引地址，就能搜索、安装、升级

一次配好后，**以后更新插件只需要提交代码 + 改一下 `commit`**，不需要 npm、不需要服务器。

---

## 目录结构（本仓库）

```
dsh-mail-sticky-notes/
├── package.json          ← 插件包定义（name 必须与 client.js 的 id 一致）
├── cordis.patch.yml      ← 插件装配声明
├── index.js              ← 服务端（宿主）代码，已打包
├── client.js             ← 浏览器端代码，已打包
├── icon.svg / locale/    ← 图标与中英文元数据
├── update-commit.mjs     ← 把当前 commit 写进 docs/index.json
├── 3-填commit.cmd        ← 上面脚本的双击入口（自动用 DSH 自带的 node）
└── docs/                 ← GitHub Pages 从这里发布
    ├── index.json        ← 市场索引（别人添加的就是它）
    ├── icons/            ← 索引里引用的图标
    ├── DETAIL.md / DETAIL.zh.md / preview.svg  ← 插件详情的长图
```

---

## 第一次发布：5 步

### 第 1 步：新建仓库

1. 打开 <https://github.com/new>
2. Repository name 填 **`dsh-mail-sticky-notes`**（与 `package.json` 里的仓库地址保持一致）
3. 选 **Public**（私有仓库 DSH 装不了）
4. **不要**勾选「Add a README file」，直接 Create

### 第 2 步：把本目录的内容传上去

任选一种：

- **网页上传**：在仓库页点 **Add file → Upload files**，把本目录里**所有文件和文件夹**拖进去
  （注意：`.gitignore` 是隐藏文件，网页拖拽可能漏掉，可以不管它；但 `docs/` 目录**必须**传）
- **GitHub Desktop**：Add existing repository → 选本目录 → Publish
- **命令行**：`git remote add origin https://github.com/nk6tnyvw2z-pixel/dsh-mail-sticky-notes.git && git push -u origin master`

### 第 3 步：把真实 commit 填进索引（通常自动完成）

`docs/index.json` 里的 `commit` 必须指向一个真实存在的提交，否则 DSH 装不上。

**自动方式（默认已配置）**：仓库里带了 GitHub Actions 工作流
`.github/workflows/fill-market-commit.yml`。你把文件传上去后，它会自动把本次提交的
SHA 写进 `docs/index.json` 并提交一次。你不需要做任何事，等 1 分钟看 Actions 标签页变绿即可。

> 前提：仓库的 Actions 是开启的（新建仓库默认开启）。如果 Actions 被禁用，用下面的手动方式。

**手动方式（Actions 不可用时）**：

1. 在仓库页点 **Commits**，复制最新一次提交的 40 位 SHA
2. 双击本目录的 **`3-填commit.cmd`**，把 SHA 粘贴进去回车
   （也可以直接把 SHA 拖到该文件图标上；或手动打开 `docs/index.json`，把 `"commit": "000…0"` 改成真实 SHA）
3. 把这个改动提交到 GitHub（网页上直接编辑 `docs/index.json` 保存也行）

### 第 4 步：开启 GitHub Pages

1. 仓库 → **Settings** → 左侧 **Pages**
2. **Source** 选 `Deploy from a branch`
3. Branch 选 **`main`**（或 `master`），目录选 **`/docs`**，点 **Save**
4. 等 1～2 分钟，打开下面的地址确认能拿到 JSON：

   ```
   https://nk6tnyvw2z-pixel.github.io/dsh-mail-sticky-notes/index.json
   ```

   看到 `"format": 1` 就说明索引上线了。

### 第 5 步：在 DSH 里添加索引

1. DSH → **插件** → 实验性插件里开启 **自定义插件索引**
2. 切到 **发现** → **添加索引源** → 粘贴第 4 步的地址
3. 列表里会出现 **邮件便签墙**，点安装，然后在插件列表里启用，刷新页面

---

## 以后更新插件（2 步）

1. 改代码 → `npm run build` → 提交并推送
2. **把 `package.json` 的 `version` 加一**（例如 `1.1.0` → `1.1.1`），否则 DSH 认为没有新版本

推送后 Actions 会自动把新的 commit 写进索引（见第 3 步）。
如果 Actions 没生效，再双击 `3-填commit.cmd` 手动填一次。

用户下次打开插件市场点「更新」即可。

---

## 常见问题

| 现象 | 原因与处理 |
| --- | --- |
| DSH 提示找不到 commit / 安装失败 | `docs/index.json` 里的 `commit` 还是 40 个 0，或填的 commit 还没推送。重新执行第 3 步 |
| 索引添加后列表是空的 | Pages 还没生效（等 1～2 分钟）；或 Pages 目录没选 `/docs` |
| 安装成功但侧栏没有入口 | 插件没启用：DSH → 插件 → 找到「邮件便签」打开开关，然后刷新页面 |
| 网络访问 github.io 很慢 | 可以让用户改用 jsDelivr 镜像：`https://cdn.jsdelivr.net/gh/nk6tnyvw2z-pixel/dsh-mail-sticky-notes@main/docs/index.json` |
| 想回滚到旧版本 | 在 Commits 里找到旧 commit，把索引的 `commit` 改成它，用户重新安装即可 |

---

## 为什么不用 npm？

两条路 DSH 都支持，区别是：

| | GitHub 直发（本仓库） | npm |
| --- | --- | --- |
| 需要账号 | 只需 GitHub | 需要 npm 账号 + Token |
| 需要命令行 | 不需要 | 需要 |
| 安装依赖 | 从 GitHub 克隆，本机要有 git | 走 registry，不需要 git |
| 出问题排查 | 看提交记录 | 看 registry |

如果你的用户里有人没装 git，或者 GitHub 访问不稳定，可以两条路一起发：
本仓库的 `package.json` 也已满足 npm 发布要求（见上级目录的 `PUBLISH.md`）。
