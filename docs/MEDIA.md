# Media 视频维护

Media 从 `src/data/publications.ts` 读取论文标题、年份、期刊／会议、Paper、PDF、Project page 和排序。`src/data/media.ts` 只保存论文 ID 与对应的视频、封面路径，避免两处信息不一致。

## 添加或更换视频

1. 将 MP4 放在 `public/videos/papers/`。使用 H.264 视频、AAC 音频和 `faststart`，优先 720p，单个文件保持在 GitHub 的 100 MB 文件限制以内；当前九篇均小于 50 MiB。
2. 从视频中选择清晰的真实实验画面作为 WebP 封面，放在 `public/images/media/`。
3. 在 `src/data/media.ts` 的 `videos` 中添加或更新对应论文 ID。ID 必须与 Publications 一致。
4. 在 `MEDIA_ASSETS.json` 记录来源、分辨率、时长、文件大小、SHA-256 和封面时间点。换文件时同步更新记录。
5. 运行 `npm run check`、`npm run build`、`npm test`，并在浏览器检查播放、拖动进度和论文标题定位。

播放器首次只加载封面，点击后加载本地视频；播放新视频会自动暂停其他视频。页面不提供下载链接，并隐藏支持该设置的浏览器下载菜单与视频右键菜单。这是界面控制，静态网页无法阻止有技术能力的访问者保存已传输的视频。

## 本次来源记录（2026-11-29）

- SSR、CReF、LF2WB、START、MOVE、PIE：采用本机“实验室论文视频”目录中已有的 720p 版本，逐一核对片头和实验画面。已保留原文件；网页副本按需压缩或无损重封装。
- GUIDE、PUMA：从论文官方项目页的公开视频直链下载。
- Toward Understanding Key Estimation in Learning Robust Humanoid Locomotion：采用作者项目页 https://wang-zhicheng.github.io/proj/ 明确链接的 slope/stairs 实验视频。公开无需登录的版本为 480p，保留原分辨率。
- CReF 官方项目页另有 135 秒无音轨版本；本页采用已有的 180 秒、带音轨版本。
- PIE 曾下载 Bilibili 镜像作对照，最终页面采用已有的 720p 论文视频。

详细文件级信息见 [MEDIA_ASSETS.json](MEDIA_ASSETS.json)。视频原始来源和网页文件的来源记录分开保留；参考链接不代表该文件必定在本次从该平台重新下载。
