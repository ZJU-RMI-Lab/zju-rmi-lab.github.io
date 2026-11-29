# 论文页本地预览与换图

## 1. 在自己的电脑上打开论文页

如果预览已经启动，直接在 Edge 或 Chrome 的地址栏打开 [Publications 论文页](http://127.0.0.1:4321/publications/)。本地预览无需登录 GitHub。

如果浏览器提示无法访问，请按以下步骤启动预览：

1. 按 Windows 键，搜索并打开 **PowerShell**。
2. 复制下面这行到 PowerShell，按回车，进入项目目录。

   ```powershell
   cd "E:\317webpage\zju-rmi-lab.github.io"
   ```

3. 输入 `node -v` 检查 Node.js。项目使用 Node.js 24。如果提示找不到 `node`，请先安装 Node.js 24，然后重新打开 PowerShell，并重复上一步。
4. 如果这是首次运行，或项目目录没有 `node_modules` 文件夹，执行下方命令安装依赖。安装结束后再继续。

   ```powershell
   npm.cmd ci
   ```

5. 执行下面的命令启动网站。看到终端出现本地网址后，保持窗口开着。

   ```powershell
   npm.cmd run dev -- --port 4321
   ```

6. 将 [论文页地址](http://127.0.0.1:4321/publications/) 复制到浏览器地址栏。也可查看 [Research 研究页](http://127.0.0.1:4321/research/)。如果终端显示了其他端口，以终端地址为准，在末尾加上 `/publications/`。
7. 检查结束后，回到 PowerShell 按 **Ctrl+C** 停止预览。下次查看时重新执行启动命令即可。

## 2. 现有论文配图从哪里来

论文卡片使用论文中的方法图。图片保存在 [public/images/publications/](public/images/publications/)，当前使用的 PNG 文件名对应论文数据中的 id。

论文配图同时用于 Publications 和 Research 的论文卡片。首页、站点分享封面和 Media 页各自读取原目录下的素材。

## 3. 替换图片或给论文加图

**换成同名、同格式、同尺寸的图片，直接覆盖文件就可以。** 以 START 为例，把新的 PNG 文件命名为 `yu2025start.png`，放进 `public/images/publications/`。Windows 提示已有同名文件时，选择替换。回浏览器按 **Ctrl+F5** 强制刷新。

如果新图的像素尺寸变了，在 Windows 中右键图片，打开 **属性 → 详细信息** 查看宽度和高度。然后打开 [src/data/publications.ts](src/data/publications.ts)，搜索论文标题，把该条目的 `imageWidth` 和 `imageHeight` 改为实际像素值。

如果要改文件名、换格式，或给原先没有图的论文加图，先把新图放到上述文件夹，再在对应论文条目下填写这三项。下面以目前的 START 图片为例：

```ts
image: '/images/publications/yu2025start.png',
imageWidth: 1104,
imageHeight: 390,
```

`image` 写的是网页路径，开头用 `/images/`。JPEG 文件用 `.jpg` 或 `.jpeg`，PNG 文件用 `.png`，文件名和扩展名要与目录里的文件一致。

## 4. 推送前检查

- 对照 Excel 检查论文标题、作者顺序、年份和一句话简介。
- 点开论文提供的 PDF、Video 和 Project page 链接，并点 **Cite** 检查 BibTeX 能否展开和复制。
- 检查换过的图片是否正常显示。归入研究方向的论文也可以到 Research 页核对。
- 在项目目录另开一个 PowerShell 窗口，依次运行下面三条命令。前一条执行完毕再运行下一条。

  ```powershell
  npm.cmd run check
  npm.cmd run build
  npm.cmd test
  ```

检查完成后，在 GitHub Desktop 确认当前分支为 `paper`。如果 **Changes** 里还有待提交的改动，先核对后点 **Commit to paper**。等你准备交给师兄时，再点 **Push origin** 上传本地提交。
